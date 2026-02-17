const express = require('express');
const router = express.Router();
const path = require('path');
const { getDb } = require(path.join(__dirname, '..', 'db', 'database'));
const db = getDb();

// GET /api/suppliers
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM suppliers WHERE is_active = 1 ORDER BY company_name').all();
  res.json(rows);
});

// POST /api/suppliers
router.post('/', (req, res) => {
  const { company_name, contact_name, email, phone, country, specialty, notes } = req.body;
  const result = db.prepare(`
    INSERT INTO suppliers (company_name, contact_name, email, phone, country, specialty, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(company_name, contact_name || null, email || null, phone || null, country || null, specialty || null, notes || null);

  const supplier = db.prepare('SELECT * FROM suppliers WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(supplier);
});

// PUT /api/suppliers/:id
router.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM suppliers WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Supplier not found' });

  const { company_name, contact_name, email, phone, country, specialty, notes } = req.body;
  db.prepare(`
    UPDATE suppliers SET company_name = ?, contact_name = ?, email = ?, phone = ?,
    country = ?, specialty = ?, notes = ? WHERE id = ?
  `).run(
    company_name || existing.company_name, contact_name !== undefined ? contact_name : existing.contact_name,
    email !== undefined ? email : existing.email, phone !== undefined ? phone : existing.phone,
    country !== undefined ? country : existing.country, specialty !== undefined ? specialty : existing.specialty,
    notes !== undefined ? notes : existing.notes, req.params.id
  );

  const supplier = db.prepare('SELECT * FROM suppliers WHERE id = ?').get(req.params.id);
  res.json(supplier);
});

module.exports = router;
