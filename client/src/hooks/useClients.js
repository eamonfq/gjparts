import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

export default function useClients(filters = {}) {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0 });

  const fetchClients = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await api.get('/clients', { params: { ...filters, ...params } });
      setClients(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error('Error fetching clients:', err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  return { clients, loading, pagination, refetch: fetchClients };
}
