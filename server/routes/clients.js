const express = require('express');
const router = express.Router();
const path = require('path');
const { getDb } = require(path.join(__dirname, '..', 'db', 'database'));
const db = getDb();

// GET /api/clients - List with filters
router.get('/', (req, res) => {
  const { search, client_type, country, price_level, page = 1, limit = 20 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  const conditions = ['c.is_active = 1'];
  const params = [];

  if (search) {
    conditions.push('(c.company_name LIKE ? OR c.contact_name LIKE ? OR c.email LIKE ?)');
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (client_type) {
    conditions.push('c.client_type = ?');
    params.push(client_type);
  }
  if (country) {
    conditions.push('c.country = ?');
    params.push(country);
  }
  if (price_level) {
    conditions.push('c.price_level = ?');
    params.push(price_level);
  }

  const whereClause = `WHERE ${conditions.join(' AND ')}`;

  const countRow = db.prepare(`SELECT COUNT(*) as total FROM clients c ${whereClause}`).get(...params);

  const rows = db.prepare(`
    SELECT c.*,
      (SELECT COUNT(*) FROM quotes q WHERE q.client_id = c.id) as quote_count,
      (SELECT COALESCE(SUM(q.total), 0) FROM quotes q WHERE q.client_id = c.id AND q.status NOT IN ('Cancelada', 'Borrador')) as total_purchased,
      (SELECT MAX(q.created_at) FROM quotes q WHERE q.client_id = c.id) as last_activity
    FROM clients c
    ${whereClause}
    ORDER BY c.company_name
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

// GET /api/clients/:id - Detail with quote history
router.get('/:id', (req, res) => {
  const client = db.prepare(`
    SELECT c.*,
      (SELECT COUNT(*) FROM quotes q WHERE q.client_id = c.id) as quote_count,
      (SELECT COALESCE(SUM(q.total), 0) FROM quotes q WHERE q.client_id = c.id AND q.status NOT IN ('Cancelada', 'Borrador')) as total_purchased
    FROM clients c WHERE c.id = ?
  `).get(req.params.id);

  if (!client) return res.status(404).json({ error: 'Client not found' });

  const quotes = db.prepare(`
    SELECT * FROM quotes WHERE client_id = ? ORDER BY created_at DESC
  `).all(req.params.id);

  res.json({ ...client, quotes });
});

// POST /api/clients - Create
router.post('/', (req, res) => {
  const { company_name, contact_name, client_type, email, phone, whatsapp, country, city, address, tax_id, price_level, notes } = req.body;

  const result = db.prepare(`
    INSERT INTO clients (company_name, contact_name, client_type, email, phone, whatsapp, country, city, address, tax_id, price_level, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(company_name, contact_name || null, client_type || 'Distribuidor', email || null, phone || null, whatsapp || null, country, city || null, address || null, tax_id || null, price_level || 'Standard', notes || null);

  const client = db.prepare('SELECT * FROM clients WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(client);
});

// PUT /api/clients/:id - Update
router.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM clients WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Client not found' });

  const { company_name, contact_name, client_type, email, phone, whatsapp, country, city, address, tax_id, price_level, notes } = req.body;

  db.prepare(`
    UPDATE clients SET company_name = ?, contact_name = ?, client_type = ?, email = ?, phone = ?,
    whatsapp = ?, country = ?, city = ?, address = ?, tax_id = ?, price_level = ?, notes = ?,
    updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `).run(
    company_name || existing.company_name, contact_name !== undefined ? contact_name : existing.contact_name,
    client_type || existing.client_type, email !== undefined ? email : existing.email,
    phone !== undefined ? phone : existing.phone, whatsapp !== undefined ? whatsapp : existing.whatsapp,
    country || existing.country, city !== undefined ? city : existing.city,
    address !== undefined ? address : existing.address, tax_id !== undefined ? tax_id : existing.tax_id,
    price_level || existing.price_level, notes !== undefined ? notes : existing.notes, req.params.id
  );

  const client = db.prepare('SELECT * FROM clients WHERE id = ?').get(req.params.id);
  res.json(client);
});

// DELETE /api/clients/:id - Soft delete
router.delete('/:id', (req, res) => {
  const result = db.prepare('UPDATE clients SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Client not found' });
  res.json({ message: 'Client deactivated' });
});

module.exports = router;
