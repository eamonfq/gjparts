import { useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const stockStatus = product.stock_quantity === 0
    ? { label: 'Out of Stock', color: 'bg-red-100 text-red-700' }
    : product.stock_quantity < 10
      ? { label: 'Low Stock', color: 'bg-yellow-100 text-yellow-700' }
      : { label: 'In Stock', color: 'bg-green-100 text-green-700' };

  return (
    <button
      onClick={() => navigate(`/inventory/${product.id}`)}
      className="card p-4 text-left hover:shadow-md transition-shadow w-full"
    >
      <div className="flex items-center justify-center h-24 bg-gray-50 rounded-lg mb-3">
        <Package className="text-gray-300" size={36} />
      </div>
      <div className="font-mono font-bold text-sm text-gray-900">{product.part_number}</div>
      <div className="text-sm text-gray-700 mt-0.5 line-clamp-1">{product.description}</div>
      {product.applications_summary && (
        <div className="text-xs text-gray-400 mt-1 line-clamp-1">{product.applications_summary}</div>
      )}
      <div className="flex items-center justify-between mt-3">
        <span className="text-lg font-bold text-brand-red">{formatCurrency(product.wholesale_price)}</span>
        <span className={`badge ${stockStatus.color}`}>{stockStatus.label}</span>
      </div>
      <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
        <span>{product.unit_of_sale}</span>
        <span>{product.category}</span>
      </div>
    </button>
  );
}
