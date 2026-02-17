import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function TopProducts({ products, loading }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="h-5 w-32 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="p-5 space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
              <div className="h-2 w-full bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const maxRevenue = products.length > 0 ? Math.max(...products.map(p => p.total_revenue)) : 1;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 animate-fade-up stagger-6">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-5 bg-blue-500 rounded-full"></div>
          Top Products
        </h3>
        <button
          onClick={() => navigate('/inventory')}
          className="text-xs text-brand-red font-medium hover:underline"
        >
          View all
        </button>
      </div>
      <div className="divide-y divide-gray-50">
        {products.length === 0 && (
          <div className="py-8 text-center text-gray-400 text-sm">No data yet</div>
        )}
        {products.map((p, i) => (
          <button
            key={p.id}
            onClick={() => navigate(`/inventory/${p.id}`)}
            className="w-full px-5 py-3 hover:bg-gray-50 active:bg-gray-100 text-left transition-colors group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xs font-bold text-gray-300 w-5">{i + 1}</span>
                <span className="font-mono text-sm font-semibold text-gray-900">{p.part_number}</span>
                <span className="text-sm text-gray-500 truncate hidden sm:inline">{p.description}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-900">{formatCurrency(p.total_revenue)}</span>
                <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
              </div>
            </div>
            <div className="ml-7 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-red to-red-400 rounded-full transition-all duration-700"
                style={{ width: `${(p.total_revenue / maxRevenue) * 100}%` }}
              ></div>
            </div>
            <div className="ml-7 text-xs text-gray-400 mt-1">{p.total_quantity} units quoted</div>
          </button>
        ))}
      </div>
    </div>
  );
}
