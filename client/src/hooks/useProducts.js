import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

export default function useProducts(filters = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0 });

  const fetchProducts = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await api.get('/products', { params: { ...filters, ...params } });
      setProducts(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, pagination, refetch: fetchProducts };
}
