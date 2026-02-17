# GJ Parts - Inventory Management System

Internal inventory management and quotation system for **GJ Parts and More, Inc.**, an aftermarket automotive parts wholesaler based in Hialeah, FL serving distributors across Latin America and the Caribbean.

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS 3, React Router, Axios, Lucide Icons
- **Backend:** Node.js, Express
- **Database:** SQLite (via sql.js)

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
# Install root dependencies (concurrently)
npm install

# Install server dependencies
cd server && npm install && cd ..

# Install client dependencies
cd client && npm install && cd ..
```

### Running in Development

```bash
npm run dev
```

This starts both the API server (port 3001) and the Vite dev server (port 5173) concurrently.

The database is automatically created and seeded with sample data on first run.

### Building for Production

```bash
npm run build
npm run server
```

## Project Structure

```
gjparts-app/
  client/           # React frontend (Vite)
    src/
      components/   # Reusable UI components
      pages/        # Route pages
      hooks/        # Custom React hooks
      utils/        # Helpers, API client, constants
  server/           # Express backend
    db/             # Database schema, seed, connection
    routes/         # API route handlers
    middleware/     # Express middleware
```

## Features

- Product catalog with search, filters, and vehicle application lookup
- Client management with contact details and purchase history
- Quote builder with real-time calculations, discounts, and weight totals
- Dashboard with stats, recent activity, and top products
- Supplier directory
- Responsive design optimized for desktop and mobile
