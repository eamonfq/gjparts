import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import QuoteDetail from '../components/quotes/QuoteDetail';

export default function QuoteDetailPage() {
  const { id } = useParams();
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchQuote = useCallback(() => {
    setLoading(true);
    api.get(`/quotes/${id}`)
      .then(res => setQuote(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-32 bg-gray-200 rounded"></div>
        <div className="card p-6">
          <div className="h-8 w-48 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 w-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!quote) {
    return (
      <div className="card p-12 text-center">
        <h2 className="text-lg font-medium text-gray-900 mb-1">Quote not found</h2>
        <p className="text-sm text-gray-500">The quote you're looking for doesn't exist.</p>
      </div>
    );
  }

  return <QuoteDetail quote={quote} onRefresh={fetchQuote} />;
}
