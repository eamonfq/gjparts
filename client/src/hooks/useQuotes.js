import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

export default function useQuotes(filters = {}) {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0 });

  const fetchQuotes = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await api.get('/quotes', { params: { ...filters, ...params } });
      setQuotes(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error('Error fetching quotes:', err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  return { quotes, loading, pagination, refetch: fetchQuotes };
}
