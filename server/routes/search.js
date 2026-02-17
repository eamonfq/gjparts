const express = require('express');
const router = express.Router();
const path = require('path');
const { getDb } = require(path.join(__dirname, '..', 'db', 'database'));
const db = getDb();

// GET /api/search?q=Toyota+Corolla+2015
// Universal search: products by part number, description, application; clients; quotes
router.get('/', (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length === 0) {
    return res.json({ products: [], clients: [], quotes: [] });
  }

  const query = q.trim();
  const tokens = query.split(/\s+/);

  // Extract potential year from tokens
  let yearToken = null;
  const textTokens = [];
  for (const token of tokens) {
    if (/^\d{4}$/.test(token) && parseInt(token) >= 1990 && parseInt(token) <= 2030) {
      yearToken = parseInt(token);
    } else {
      textTokens.push(token);
    }
  }

  // Build product search: part_number, description, and application match
  let productQuery;
  let productParams;

  if (textTokens.length >= 2 || yearToken) {
    // Application-style search (make + model + optional year)
    const conditions = ['p.is_active = 1'];
    const appConditions = [];
    productParams = [];

    // Part number / description match
    conditions.push(`(p.part_number LIKE ? OR p.description LIKE ?)`);
    productParams.push(`%${query}%`, `%${query}%`);

    // Also try application match
    for (const token of textTokens) {
      appConditions.push(`(a.vehicle_make LIKE ? OR a.vehicle_model LIKE ?)`);
      productParams.push(`%${token}%`, `%${token}%`);
    }

    let yearCondition = '';
    if (yearToken) {
      yearCondition = ' AND a.year_from <= ? AND a.year_to >= ?';
      productParams.push(yearToken, yearToken);
    }

    const appMatch = appConditions.length > 0
      ? `(${appConditions.join(' AND ')}${yearCondition})`
      : yearToken ? `(a.year_from <= ? AND a.year_to >= ?)` : null;

    let fullWhere;
    if (appMatch) {
      fullWhere = `WHERE (${conditions[0]} AND ${conditions[1]}) OR (${conditions[0]} AND ${appMatch})`;
    } else {
      fullWhere = `WHERE ${conditions.join(' AND ')}`;
    }

    productQuery = `
      SELECT DISTINCT p.*,
        GROUP_CONCAT(DISTINCT a.vehicle_make || ' ' || a.vehicle_model || ' ' || a.year_from || '-' || a.year_to) as applications_summary
      FROM products p
      LEFT JOIN applications a ON p.id = a.product_id
      ${fullWhere}
      GROUP BY p.id
      ORDER BY CASE WHEN p.part_number LIKE ? THEN 1 ELSE 2 END, p.part_number
      LIMIT 15
    `;
    productParams.push(`%${query}%`);
  } else {
    // Simple search
    productQuery = `
      SELECT DISTINCT p.*,
        GROUP_CONCAT(DISTINCT a.vehicle_make || ' ' || a.vehicle_model || ' ' || a.year_from || '-' || a.year_to) as applications_summary
      FROM products p
      LEFT JOIN applications a ON p.id = a.product_id
      WHERE p.is_active = 1 AND (
        p.part_number LIKE ? OR p.description LIKE ?
        OR a.vehicle_make LIKE ? OR a.vehicle_model LIKE ?
      )
      GROUP BY p.id
      ORDER BY CASE WHEN p.part_number LIKE ? THEN 1 ELSE 2 END, p.part_number
      LIMIT 15
    `;
    productParams = [`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`];
  }

  const products = db.prepare(productQuery).all(...productParams);

  // Client search
  const clients = db.prepare(`
    SELECT * FROM clients
    WHERE is_active = 1 AND (company_name LIKE ? OR contact_name LIKE ? OR country LIKE ?)
    ORDER BY company_name LIMIT 5
  `).all(`%${query}%`, `%${query}%`, `%${query}%`);

  // Quote search
  const quotes = db.prepare(`
    SELECT q.*, c.company_name as client_name
    FROM quotes q
    LEFT JOIN clients c ON q.client_id = c.id
    WHERE q.quote_number LIKE ? OR c.company_name LIKE ?
    ORDER BY q.created_at DESC LIMIT 5
  `).all(`%${query}%`, `%${query}%`);

  res.json({ products, clients, quotes });
});

module.exports = router;
