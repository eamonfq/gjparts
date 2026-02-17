import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import ProductDetailPage from './pages/ProductDetailPage';
import Quotes from './pages/Quotes';
import QuoteDetailPage from './pages/QuoteDetailPage';
import NewQuote from './pages/NewQuote';
import Clients from './pages/Clients';
import ClientDetailPage from './pages/ClientDetailPage';
import Suppliers from './pages/Suppliers';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/inventory/:id" element={<ProductDetailPage />} />
        <Route path="/quotes" element={<Quotes />} />
        <Route path="/quotes/new" element={<NewQuote />} />
        <Route path="/quotes/:id" element={<QuoteDetailPage />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:id" element={<ClientDetailPage />} />
        <Route path="/suppliers" element={<Suppliers />} />
      </Route>
    </Routes>
  );
}
