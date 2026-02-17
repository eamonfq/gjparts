import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import ProductDetail from '../components/inventory/ProductDetail';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-32 bg-gray-200 rounded"></div>
        <div className="card p-6">
          <div className="h-8 w-48 bg-gray-200 rounded mb-4"></div>
          <div className="h-48 bg-gray-200 rounded mb-6"></div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <div key={i} className="h-12 bg-gray-200 rounded"></div>)}
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="card p-12 text-center">
        <h2 className="text-lg font-medium text-gray-900 mb-1">Product not found</h2>
        <p className="text-sm text-gray-500">The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  return <ProductDetail product={product} />;
}
