const express = require('express');
const router = express.Router();
const path = require('path');
const { getDb } = require(path.join(__dirname, '..', 'db', 'database'));
const db = getDb();

// GET /api/quotes - List with filters
router.get('/', (req, res) => {
  const { status, client_id, page = 1, limit = 20 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  const conditions = [];
  const params = [];

  if (status) {
    conditions.push('q.status = ?');
    params.push(status);
  }
  if (client_id) {
    conditions.push('q.client_id = ?');
    params.push(parseInt(client_id));
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const countRow = db.prepare(`SELECT COUNT(*) as total FROM quotes q ${whereClause}`).get(...params);

  const rows = db.prepare(`
    SELECT q.*, c.company_name as client_name, c.contact_name, c.country as client_country
    FROM quotes q
    LEFT JOIN clients c ON q.client_id = c.id
    ${whereClause}
    ORDER BY q.created_at DESC
    LIMIT ? OFFSET ?
  `).all(...params, parseInt(limit), offset);

  res.json({
    data: rows,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total: countRow.total,
      totalPages: Math.ceil(countRow.total / parseInt(limit)),
    },
  });
});

// GET /api/quotes/:id - Detail with items
router.get('/:id', (req, res) => {
  const quote = db.prepare(`
    SELECT q.*, c.company_name as client_name, c.contact_name, c.email as client_email,
           c.phone as client_phone, c.whatsapp as client_whatsapp, c.country as client_country,
           c.city as client_city, c.client_type, c.price_level
    FROM quotes q
    LEFT JOIN clients c ON q.client_id = c.id
    WHERE q.id = ?
  `).get(req.params.id);

  if (!quote) return res.status(404).json({ error: 'Quote not found' });

  const items = db.prepare(`
    SELECT qi.*, p.part_number, p.description, p.category, p.brand, p.unit_of_sale, p.weight_kg, p.stock_quantity
    FROM quote_items qi
    LEFT JOIN products p ON qi.product_id = p.id
    WHERE qi.quote_id = ?
    ORDER BY qi.id
  `).all(req.params.id);

  res.json({ ...quote, items });
});

// POST /api/quotes - Create quote
router.post('/', (req, res) => {
  const { client_id, items, notes, client_notes, valid_until, discount_percent = 0 } = req.body;

  // Generate next quote number
  const lastQuote = db.prepare(`SELECT quote_number FROM quotes ORDER BY id DESC LIMIT 1`).get();
  let nextNum = 1;
  if (lastQuote) {
    const parts = lastQuote.quote_number.split('-');
    nextNum = parseInt(parts[2]) + 1;
  }
  const year = new Date().getFullYear();
  const quoteNumber = `GJ-${year}-${String(nextNum).padStart(4, '0')}`;

  // Calculate totals
  let subtotal = 0;
  let totalWeight = 0;
  let totalItems = 0;

  const calculatedItems = (items || []).map(item => {
    const lineGross = item.quantity * item.unit_price;
    const lineDiscAmount = lineGross * ((item.discount_percent || 0) / 100);
    const lineTotal = Math.round((lineGross - lineDiscAmount) * 100) / 100;
    const product = db.prepare('SELECT weight_kg FROM products WHERE id = ?').get(item.product_id);
    const weightSub = Math.round(((product ? product.weight_kg : 0) || 0) * item.quantity * 100) / 100;
    subtotal += lineTotal;
    totalWeight += weightSub;
    totalItems += item.quantity;
    return { ...item, line_total: lineTotal, weight_subtotal: weightSub };
  });

  subtotal = Math.round(subtotal * 100) / 100;
  const discountAmount = Math.round(subtotal * (discount_percent / 100) * 100) / 100;
  const total = Math.round((subtotal - discountAmount) * 100) / 100;
  totalWeight = Math.round(totalWeight * 100) / 100;

  const result = db.prepare(`
    INSERT INTO quotes (quote_number, client_id, status, subtotal, discount_percent, discount_amount, total, total_weight_kg, total_items, notes, client_notes, valid_until)
    VALUES (?, ?, 'Borrador', ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(quoteNumber, client_id, subtotal, discount_percent, discountAmount, total, totalWeight, totalItems, notes || null, client_notes || null, valid_until || null);

  const quoteId = result.lastInsertRowid;

  const insertItem = db.prepare(`
    INSERT INTO quote_items (quote_id, product_id, quantity, unit_price, discount_percent, line_total, weight_subtotal, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const item of calculatedItems) {
    insertItem.run(quoteId, item.product_id, item.quantity, item.unit_price, item.discount_percent || 0, item.line_total, item.weight_subtotal, item.notes || null);
  }

  const quote = db.prepare('SELECT * FROM quotes WHERE id = ?').get(quoteId);
  res.status(201).json(quote);
});

// PUT /api/quotes/:id - Update quote
router.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM quotes WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Quote not found' });

  const { client_id, items, notes, client_notes, valid_until, discount_percent } = req.body;
  const discPct = discount_percent !== undefined ? discount_percent : existing.discount_percent;

  if (items) {
    // Recalculate totals
    db.prepare('DELETE FROM quote_items WHERE quote_id = ?').run(req.params.id);

    let subtotal = 0;
    let totalWeight = 0;
    let totalItems = 0;

    const insertItem = db.prepare(`
      INSERT INTO quote_items (quote_id, product_id, quantity, unit_price, discount_percent, line_total, weight_subtotal, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      const lineGross = item.quantity * item.unit_price;
      const lineDiscAmount = lineGross * ((item.discount_percent || 0) / 100);
      const lineTotal = Math.round((lineGross - lineDiscAmount) * 100) / 100;
      const product = db.prepare('SELECT weight_kg FROM products WHERE id = ?').get(item.product_id);
      const weightSub = Math.round(((product ? product.weight_kg : 0) || 0) * item.quantity * 100) / 100;
      subtotal += lineTotal;
      totalWeight += weightSub;
      totalItems += item.quantity;
      insertItem.run(req.params.id, item.product_id, item.quantity, item.unit_price, item.discount_percent || 0, lineTotal, weightSub, item.notes || null);
    }

    subtotal = Math.round(subtotal * 100) / 100;
    const discountAmount = Math.round(subtotal * (discPct / 100) * 100) / 100;
    const total = Math.round((subtotal - discountAmount) * 100) / 100;
    totalWeight = Math.round(totalWeight * 100) / 100;

    db.prepare(`
      UPDATE quotes SET client_id = ?, subtotal = ?, discount_percent = ?, discount_amount = ?, total = ?,
      total_weight_kg = ?, total_items = ?, notes = ?, client_notes = ?, valid_until = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      client_id || existing.client_id, subtotal, discPct, discountAmount, total,
      totalWeight, totalItems, notes !== undefined ? notes : existing.notes,
      client_notes !== undefined ? client_notes : existing.client_notes,
      valid_until || existing.valid_until, req.params.id
    );
  } else {
    // Update metadata only
    const subtotal = existing.subtotal;
    const discountAmount = Math.round(subtotal * (discPct / 100) * 100) / 100;
    const total = Math.round((subtotal - discountAmount) * 100) / 100;

    db.prepare(`
      UPDATE quotes SET client_id = ?, discount_percent = ?, discount_amount = ?, total = ?,
      notes = ?, client_notes = ?, valid_until = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
    `).run(
      client_id || existing.client_id, discPct, discountAmount, total,
      notes !== undefined ? notes : existing.notes,
      client_notes !== undefined ? client_notes : existing.client_notes,
      valid_until || existing.valid_until, req.params.id
    );
  }

  const quote = db.prepare('SELECT * FROM quotes WHERE id = ?').get(req.params.id);
  const quoteItems = db.prepare(`
    SELECT qi.*, p.part_number, p.description, p.category, p.brand, p.unit_of_sale, p.weight_kg
    FROM quote_items qi LEFT JOIN products p ON qi.product_id = p.id WHERE qi.quote_id = ?
  `).all(req.params.id);
  res.json({ ...quote, items: quoteItems });
});

// PUT /api/quotes/:id/status - Change status
router.put('/:id/status', (req, res) => {
  const { status } = req.body;
  const validStatuses = ['Borrador', 'Enviada', 'Confirmada', 'En preparación', 'Despachada', 'Entregada', 'Cancelada'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Invalid status. Valid: ${validStatuses.join(', ')}` });
  }

  const result = db.prepare('UPDATE quotes SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Quote not found' });

  const quote = db.prepare('SELECT * FROM quotes WHERE id = ?').get(req.params.id);
  res.json(quote);
});

// POST /api/quotes/:id/duplicate - Duplicate quote
router.post('/:id/duplicate', (req, res) => {
  const original = db.prepare('SELECT * FROM quotes WHERE id = ?').get(req.params.id);
  if (!original) return res.status(404).json({ error: 'Quote not found' });

  const lastQuote = db.prepare('SELECT quote_number FROM quotes ORDER BY id DESC LIMIT 1').get();
  let nextNum = 1;
  if (lastQuote) {
    const parts = lastQuote.quote_number.split('-');
    nextNum = parseInt(parts[2]) + 1;
  }
  const year = new Date().getFullYear();
  const quoteNumber = `GJ-${year}-${String(nextNum).padStart(4, '0')}`;

  const result = db.prepare(`
    INSERT INTO quotes (quote_number, client_id, status, subtotal, discount_percent, discount_amount, total, total_weight_kg, total_items, notes, client_notes, valid_until)
    VALUES (?, ?, 'Borrador', ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(quoteNumber, original.client_id, original.subtotal, original.discount_percent, original.discount_amount, original.total, original.total_weight_kg, original.total_items, original.notes, original.client_notes, original.valid_until);

  const newId = result.lastInsertRowid;
  const items = db.prepare('SELECT * FROM quote_items WHERE quote_id = ?').all(req.params.id);
  const insertItem = db.prepare(`
    INSERT INTO quote_items (quote_id, product_id, quantity, unit_price, discount_percent, line_total, weight_subtotal, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const item of items) {
    insertItem.run(newId, item.product_id, item.quantity, item.unit_price, item.discount_percent, item.line_total, item.weight_subtotal, item.notes);
  }

  const quote = db.prepare('SELECT * FROM quotes WHERE id = ?').get(newId);
  res.status(201).json(quote);
});

// DELETE /api/quotes/:id
router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM quotes WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Quote not found' });
  res.json({ message: 'Quote deleted' });
});

module.exports = router;
