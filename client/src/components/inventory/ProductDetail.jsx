import { useNavigate } from 'react-router-dom';
import { Package, MapPin, Scale, Tag, ArrowLeft, Edit } from 'lucide-react';
import { formatCurrency, formatWeight } from '../../utils/formatters';

export default function ProductDetail({ product }) {
  const navigate = useNavigate();

  const stockStatus = product.stock_quantity === 0
    ? { label: 'Out of Stock', color: 'bg-red-100 text-red-700' }
    : product.stock_quantity < 10
      ? { label: 'Low Stock', color: 'bg-yellow-100 text-yellow-700' }
      : { label: 'In Stock', color: 'bg-green-100 text-green-700' };

  return (
    <div>
      <button onClick={() => navigate('/inventory')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft size={16} /> Back to Inventory
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="font-mono text-2xl font-bold text-gray-900">{product.part_number}</div>
                <div className="text-lg text-gray-600 mt-1">{product.description}</div>
              </div>
              <span className={`badge ${stockStatus.color}`}>{stockStatus.label}</span>
            </div>

            <div className="flex items-center justify-center h-48 bg-gray-50 rounded-lg mb-6">
              <Package className="text-gray-300" size={64} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-gray-400 uppercase">Category</div>
                <div className="text-sm font-medium mt-0.5">{product.category}</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase">Brand</div>
                <div className="text-sm font-medium mt-0.5">{product.brand || '-'}</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase">Unit of Sale</div>
                <div className="text-sm font-medium mt-0.5">{product.unit_of_sale}</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase">Weight</div>
                <div className="text-sm font-medium mt-0.5 flex items-center gap-1">
                  <Scale size={14} className="text-gray-400" />
                  {formatWeight(product.weight_kg)}
                </div>
              </div>
            </div>
          </div>

          {/* Applications table */}
          {product.applications && product.applications.length > 0 && (
            <div className="card">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">Vehicle Applications</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Make</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Model</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Years</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Engine</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {product.applications.map(app => (
                      <tr key={app.id} className="hover:bg-gray-50">
                        <td className="px-6 py-3 font-medium">{app.vehicle_make}</td>
                        <td className="px-6 py-3">{app.vehicle_model}</td>
                        <td className="px-6 py-3">{app.year_from}-{app.year_to}</td>
                        <td className="px-6 py-3 text-gray-500">{app.engine || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right column - pricing and stock */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Pricing & Stock</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Wholesale Price</span>
                <span className="text-2xl font-bold text-brand-red">{formatCurrency(product.wholesale_price)}</span>
              </div>
              {product.retail_price && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Retail Price</span>
                  <span className="text-lg font-medium text-gray-700">{formatCurrency(product.retail_price)}</span>
                </div>
              )}
              <hr />
              <div className="flex items-center justify-between">
                <span className="text-gray-500">In Stock</span>
                <span className="text-lg font-bold">{product.stock_quantity}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 flex items-center gap-1"><MapPin size={14} /> Location</span>
                <span className="text-sm font-medium">{product.warehouse_location || '-'}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate(`/quotes/new?product=${product.id}`)}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Tag size={18} />
            Add to Quote
          </button>
        </div>
      </div>
    </div>
  );
}
