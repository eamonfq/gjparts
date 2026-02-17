import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { formatCurrency, formatRelativeDate } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';

export default function RecentActivity({ quotes, loading }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="h-5 w-36 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="divide-y divide-gray-50">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="px-5 py-3.5 animate-pulse">
              <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 w-48 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 animate-fade-up stagger-5">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-5 bg-brand-red rounded-full"></div>
          Recent Activity
        </h3>
        <button
          onClick={() => navigate('/quotes')}
          className="text-xs text-brand-red font-medium hover:underline"
        >
          View all
        </button>
      </div>
      <div className="divide-y divide-gray-50">
        {quotes.length === 0 && (
          <div className="px-5 py-8 text-center text-gray-400 text-sm">No recent activity</div>
        )}
        {quotes.map(q => (
          <button
            key={q.id}
            onClick={() => navigate(`/quotes/${q.id}`)}
            className="w-full px-5 py-3.5 flex items-center gap-3 hover:bg-gray-50 active:bg-gray-100 text-left transition-colors group"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="font-mono text-sm font-semibold">{q.quote_number}</span>
                <span className={`badge ${STATUS_COLORS[q.status] || ''}`}>{q.status}</span>
              </div>
              <div className="text-sm text-gray-500 truncate">{q.client_name}</div>
            </div>
            <div className="text-right mr-1">
              <div className="text-sm font-bold">{formatCurrency(q.total)}</div>
              <div className="text-xs text-gray-400">{formatRelativeDate(q.created_at)}</div>
            </div>
            <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
