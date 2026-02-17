const express = require('express');
const router = express.Router();
const path = require('path');
const { getDb } = require(path.join(__dirname, '..', 'db', 'database'));
const db = getDb();

// GET /api/products - List with pagination and filters
router.get('/', (req, res) => {
  const { page = 1, limit = 50, category, brand, search, in_stock, min_price, max_price, sort } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  const params = [];
  const conditions = ['p.is_active = 1'];

  if (category) {
    conditions.push('p.category = ?');
    params.push(category);
  }
  if (brand) {
    conditions.push('p.brand = ?');
    params.push(brand);
  }
  if (search) {
    conditions.push('(p.part_number LIKE ? OR p.description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }
  if (in_stock === 'true') {
    conditions.push('p.stock_quantity > 0');
  } else if (in_stock === 'false') {
    conditions.push('p.stock_quantity = 0');
  }
  if (min_price) {
    conditions.push('p.wholesale_price >= ?');
    params.push(parseFloat(min_price));
  }
  if (max_price) {
    conditions.push('p.wholesale_price <= ?');
    params.push(parseFloat(max_price));
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  let orderClause = 'ORDER BY p.part_number ASC';
  if (sort === 'price_asc') orderClause = 'ORDER BY p.wholesale_price ASC';
  else if (sort === 'price_desc') orderClause = 'ORDER BY p.wholesale_price DESC';
  else if (sort === 'stock_desc') orderClause = 'ORDER BY p.stock_quantity DESC';
  else if (sort === 'newest') orderClause = 'ORDER BY p.created_at DESC';

  const countRow = db.prepare(`SELECT COUNT(DISTINCT p.id) as total FROM products p ${whereClause}`).get(...params);

  const rows = db.prepare(`
    SELECT p.*,
      GROUP_CONCAT(DISTINCT a.vehicle_make || ' ' || a.vehicle_model || ' ' || a.year_from || '-' || a.year_to) as applications_summary
    FROM products p
    LEFT JOIN applications a ON p.id = a.product_id
    ${whereClause}
    GROUP BY p.id
    ${orderClause}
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

// GET /api/products/categories - List categories with count
router.get('/categories', (req, res) => {
  const rows = db.prepare(`
    SELECT category, COUNT(*) as count
    FROM products WHERE is_active = 1
    GROUP BY category ORDER BY category
  `).all();
  res.json(rows);
});

// GET /api/products/makes - List vehicle makes
router.get('/makes', (req, res) => {
  const rows = db.prepare(`
    SELECT DISTINCT vehicle_make FROM applications ORDER BY vehicle_make
  `).all();
  res.json(rows.map(r => r.vehicle_make));
});

// GET /api/products/models - Models by make
router.get('/models', (req, res) => {
  const { make } = req.query;
  if (!make) return res.json([]);
  const rows = db.prepare(`
    SELECT DISTINCT vehicle_model FROM applications WHERE vehicle_make = ? ORDER BY vehicle_model
  `).all(make);
  res.json(rows.map(r => r.vehicle_model));
});

// GET /api/products/years - Years by make+model
router.get('/years', (req, res) => {
  const { make, model } = req.query;
  if (!make || !model) return res.json([]);
  const row = db.prepare(`
    SELECT MIN(year_from) as min_year, MAX(year_to) as max_year
    FROM applications WHERE vehicle_make = ? AND vehicle_model = ?
  `).get(make, model);
  if (!row || !row.min_year) return res.json([]);
  const years = [];
  for (let y = row.max_year; y >= row.min_year; y--) {
    years.push(y);
  }
  res.json(years);
});

// GET /api/products/search - Search by part number or description
router.get('/search', (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  const rows = db.prepare(`
    SELECT p.*,
      GROUP_CONCAT(DISTINCT a.vehicle_make || ' ' || a.vehicle_model || ' ' || a.year_from || '-' || a.year_to) as applications_summary
    FROM products p
    LEFT JOIN applications a ON p.id = a.product_id
    WHERE p.is_active = 1 AND (p.part_number LIKE ? OR p.description LIKE ?)
    GROUP BY p.id
    ORDER BY CASE WHEN p.part_number LIKE ? THEN 1 ELSE 2 END, p.part_number
    LIMIT 20
  `).all(`%${q}%`, `%${q}%`, `%${q}%`);
  res.json(rows);
});

// GET /api/products/by-application - Search by application
router.get('/by-application', (req, res) => {
  const { make, model, year } = req.query;
  const conditions = [];
  const params = [];

  if (make) {
    conditions.push('a.vehicle_make = ?');
    params.push(make);
  }
  if (model) {
    conditions.push('a.vehicle_model = ?');
    params.push(model);
  }
  if (year) {
    conditions.push('a.year_from <= ? AND a.year_to >= ?');
    params.push(parseInt(year), parseInt(year));
  }

  if (conditions.length === 0) return res.json([]);

  const rows = db.prepare(`
    SELECT DISTINCT p.*,
      GROUP_CONCAT(DISTINCT a.vehicle_make || ' ' || a.vehicle_model || ' ' || a.year_from || '-' || a.year_to) as applications_summary
    FROM products p
    INNER JOIN applications a ON p.id = a.product_id
    WHERE p.is_active = 1 AND ${conditions.join(' AND ')}
    GROUP BY p.id
    ORDER BY p.category, p.part_number
  `).all(...params);
  res.json(rows);
});

// GET /api/products/:id - Product detail with applications
router.get('/:id', (req, res) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const applications = db.prepare('SELECT * FROM applications WHERE product_id = ? ORDER BY vehicle_make, vehicle_model').all(req.params.id);
  res.json({ ...product, applications });
});

// POST /api/products - Create product
router.post('/', (req, res) => {
  const { part_number, description, category, brand, wholesale_price, retail_price, stock_quantity, unit_of_sale, weight_kg, warehouse_location, notes, applications } = req.body;

  const result = db.prepare(`
    INSERT INTO products (part_number, description, category, brand, wholesale_price, retail_price, stock_quantity, unit_of_sale, weight_kg, warehouse_location, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(part_number, description, category, brand, wholesale_price, retail_price || null, stock_quantity || 0, unit_of_sale || 'Unidad', weight_kg || null, warehouse_location || null, notes || null);

  if (applications && applications.length > 0) {
    const insertApp = db.prepare(`
      INSERT INTO applications (product_id, vehicle_make, vehicle_model, year_from, year_to, engine)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const app of applications) {
      insertApp.run(result.lastInsertRowid, app.vehicle_make, app.vehicle_model, app.year_from, app.year_to, app.engine || null);
    }
  }

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(product);
});

// PUT /api/products/:id - Update product
router.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Product not found' });

  const { part_number, description, category, brand, wholesale_price, retail_price, stock_quantity, unit_of_sale, weight_kg, warehouse_location, notes, applications } = req.body;

  db.prepare(`
    UPDATE products SET part_number = ?, description = ?, category = ?, brand = ?, wholesale_price = ?,
    retail_price = ?, stock_quantity = ?, unit_of_sale = ?, weight_kg = ?, warehouse_location = ?, notes = ?,
    updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `).run(
    part_number || existing.part_number, description || existing.description, category || existing.category,
    brand !== undefined ? brand : existing.brand, wholesale_price !== undefined ? wholesale_price : existing.wholesale_price,
    retail_price !== undefined ? retail_price : existing.retail_price, stock_quantity !== undefined ? stock_quantity : existing.stock_quantity,
    unit_of_sale || existing.unit_of_sale, weight_kg !== undefined ? weight_kg : existing.weight_kg,
    warehouse_location !== undefined ? warehouse_location : existing.warehouse_location,
    notes !== undefined ? notes : existing.notes, req.params.id
  );

  if (applications) {
    db.prepare('DELETE FROM applications WHERE product_id = ?').run(req.params.id);
    const insertApp = db.prepare(`
      INSERT INTO applications (product_id, vehicle_make, vehicle_model, year_from, year_to, engine)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const app of applications) {
      insertApp.run(req.params.id, app.vehicle_make, app.vehicle_model, app.year_from, app.year_to, app.engine || null);
    }
  }

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  const apps = db.prepare('SELECT * FROM applications WHERE product_id = ?').all(req.params.id);
  res.json({ ...product, applications: apps });
});

// DELETE /api/products/:id - Soft delete
router.delete('/:id', (req, res) => {
  const result = db.prepare('UPDATE products SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Product not found' });
  res.json({ message: 'Product deactivated' });
});

module.exports = router;
