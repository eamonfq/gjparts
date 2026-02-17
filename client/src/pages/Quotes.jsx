import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import useQuotes from '../hooks/useQuotes';
import QuoteList from '../components/quotes/QuoteList';
import { QUOTE_STATUSES, STATUS_COLORS } from '../utils/constants';

export default function Quotes() {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('');
  const { quotes, loading, pagination, refetch } = useQuotes(statusFilter ? { status: statusFilter } : {});

  const handleStatusFilter = (status) => {
    setStatusFilter(status === statusFilter ? '' : status);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quotes</h1>
          <p className="text-sm text-gray-500 mt-1">{pagination.total || 0} total</p>
        </div>
        <button onClick={() => navigate('/quotes/new')} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> New Quote
        </button>
      </div>

      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setStatusFilter('')}
          className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
            !statusFilter ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          All
        </button>
        {QUOTE_STATUSES.map(status => (
          <button
            key={status}
            onClick={() => handleStatusFilter(status)}
            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
              statusFilter === status
                ? `${STATUS_COLORS[status]} ring-2 ring-offset-1 ring-gray-300`
                : `${STATUS_COLORS[status]} opacity-60 hover:opacity-100`
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <QuoteList quotes={quotes} loading={loading} />
    </div>
  );
}
