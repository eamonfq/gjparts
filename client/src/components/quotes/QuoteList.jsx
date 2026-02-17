import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatDate, formatWeight } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';

export default function QuoteList({ quotes, loading }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-4 animate-pulse">
            <div className="h-5 w-32 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 w-48 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (quotes.length === 0) {
    return (
      <div className="card p-12 text-center">
        <div className="text-gray-300 mb-3">
          <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No quotes found</h3>
        <p className="text-sm text-gray-500">Create your first quote to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {quotes.map(q => (
        <button
          key={q.id}
          onClick={() => navigate(`/quotes/${q.id}`)}
          className="card w-full p-4 text-left hover:shadow-md transition-shadow"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono font-bold text-sm">{q.quote_number}</span>
                <span className={`badge ${STATUS_COLORS[q.status] || ''}`}>{q.status}</span>
              </div>
              <div className="text-sm text-gray-600">{q.client_name}</div>
              {q.client_country && <div className="text-xs text-gray-400">{q.client_country}</div>}
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="text-right">
                <div className="font-bold text-brand-red">{formatCurrency(q.total)}</div>
                <div className="text-xs text-gray-400">{q.total_items} items | {formatWeight(q.total_weight_kg)}</div>
              </div>
              <div className="text-xs text-gray-400 hidden sm:block">{formatDate(q.created_at)}</div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
