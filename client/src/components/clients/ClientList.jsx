import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatRelativeDate } from '../../utils/formatters';
import { PRICE_LEVEL_COLORS } from '../../utils/constants';

export default function ClientList({ clients, loading }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-4 animate-pulse">
            <div className="h-5 w-48 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 w-32 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (clients.length === 0) {
    return (
      <div className="card p-12 text-center">
        <div className="text-gray-300 mb-3">
          <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No clients found</h3>
        <p className="text-sm text-gray-500">Add your first client to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {clients.map(c => (
        <button
          key={c.id}
          onClick={() => navigate(`/clients/${c.id}`)}
          className="card w-full p-4 text-left hover:shadow-md transition-shadow"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm">{c.company_name}</span>
                <span className={`badge ${PRICE_LEVEL_COLORS[c.price_level] || ''}`}>{c.price_level}</span>
              </div>
              <div className="text-sm text-gray-500">{c.contact_name}</div>
              <div className="text-xs text-gray-400">{c.client_type} | {c.country}</div>
            </div>
            <div className="text-right text-sm">
              <div className="font-medium">{c.quote_count} quotes</div>
              <div className="text-brand-red font-bold">{formatCurrency(c.total_purchased)}</div>
              {c.last_activity && (
                <div className="text-xs text-gray-400">Last: {formatRelativeDate(c.last_activity)}</div>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
