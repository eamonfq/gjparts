const express = require('express');
const router = express.Router();
const path = require('path');
const { getDb } = require(path.join(__dirname, '..', 'db', 'database'));
const db = getDb();

// GET /api/dashboard/stats
router.get('/stats', (req, res) => {
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthStr = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;

  const quotesThisMonth = db.prepare(`
    SELECT COUNT(*) as count FROM quotes WHERE strftime('%Y-%m', created_at) = ?
  `).get(thisMonth);

  const quotesLastMonth = db.prepare(`
    SELECT COUNT(*) as count FROM quotes WHERE strftime('%Y-%m', created_at) = ?
  `).get(lastMonthStr);

  const pendingOrders = db.prepare(`
    SELECT COUNT(*) as count FROM quotes WHERE status IN ('Confirmada', 'En preparación')
  `).get();

  const activeProducts = db.prepare(`
    SELECT COUNT(*) as count FROM products WHERE is_active = 1
  `).get();

  const activeClients = db.prepare(`
    SELECT COUNT(DISTINCT client_id) as count FROM quotes WHERE created_at >= date('now', '-90 days')
  `).get();

  const totalRevenue = db.prepare(`
    SELECT COALESCE(SUM(total), 0) as total FROM quotes WHERE status NOT IN ('Cancelada', 'Borrador')
  `).get();

  res.json({
    quotesThisMonth: quotesThisMonth.count,
    quotesLastMonth: quotesLastMonth.count,
    pendingOrders: pendingOrders.count,
    activeProducts: activeProducts.count,
    activeClients: activeClients.count,
    totalRevenue: totalRevenue.total,
  });
});

// GET /api/dashboard/recent-activity
router.get('/recent-activity', (req, res) => {
  const rows = db.prepare(`
    SELECT q.*, c.company_name as client_name
    FROM quotes q
    LEFT JOIN clients c ON q.client_id = c.id
    ORDER BY q.created_at DESC
    LIMIT 10
  `).all();
  res.json(rows);
});

// GET /api/dashboard/top-products
router.get('/top-products', (req, res) => {
  const rows = db.prepare(`
    SELECT p.id, p.part_number, p.description, p.category,
      COUNT(qi.id) as times_quoted,
      SUM(qi.quantity) as total_quantity,
      SUM(qi.line_total) as total_revenue
    FROM quote_items qi
    INNER JOIN products p ON qi.product_id = p.id
    INNER JOIN quotes q ON qi.quote_id = q.id
    WHERE q.status NOT IN ('Cancelada')
    GROUP BY p.id
    ORDER BY total_revenue DESC
    LIMIT 8
  `).all();
  res.json(rows);
});

module.exports = router;
