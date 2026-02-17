const express = require('express');
const cors = require('cors');
const path = require('path');
const errorHandler = require(path.join(__dirname, 'middleware', 'errorHandler'));
const { initDatabase } = require(path.join(__dirname, 'db', 'database'));

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

async function start() {
  // Initialize database (auto-creates and seeds if needed)
  await initDatabase();

  // API Routes
  app.use('/api/products', require(path.join(__dirname, 'routes', 'products')));
  app.use('/api/quotes', require(path.join(__dirname, 'routes', 'quotes')));
  app.use('/api/clients', require(path.join(__dirname, 'routes', 'clients')));
  app.use('/api/suppliers', require(path.join(__dirname, 'routes', 'suppliers')));
  app.use('/api/dashboard', require(path.join(__dirname, 'routes', 'dashboard')));
  app.use('/api/search', require(path.join(__dirname, 'routes', 'search')));

  // Serve static files in production
  const clientDist = path.join(__dirname, '..', 'client', 'dist');
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });

  // Error handler
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`GJ Parts API server running on http://localhost:${PORT}`);
  });
}

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
