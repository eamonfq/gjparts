import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Copy, MessageCircle, Mail, ChevronRight } from 'lucide-react';
import api from '../../utils/api';
import { formatCurrency, formatDate, formatWeight } from '../../utils/formatters';
import { STATUS_COLORS, QUOTE_STATUSES } from '../../utils/constants';

const STATUS_FLOW = ['Borrador', 'Enviada', 'Confirmada', 'En preparación', 'Despachada', 'Entregada'];

export default function QuoteDetail({ quote, onRefresh }) {
  const navigate = useNavigate();
  const [updating, setUpdating] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setUpdating(true);
    try {
      await api.put(`/quotes/${quote.id}/status`, { status: newStatus });
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDuplicate = async () => {
    try {
      const res = await api.post(`/quotes/${quote.id}/duplicate`);
      navigate(`/quotes/${res.data.id}`);
    } catch (err) {
      console.error(err);
    }
  };

  const currentIndex = STATUS_FLOW.indexOf(quote.status);

  const whatsappText = `*Quote ${quote.quote_number}*%0A` +
    `Client: ${quote.client_name}%0A` +
    `Total: ${formatCurrency(quote.total)}%0A` +
    `Items: ${quote.total_items} | Weight: ${formatWeight(quote.total_weight_kg)}%0A` +
    `Status: ${quote.status}`;

  return (
    <div>
      <button onClick={() => navigate('/quotes')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft size={16} /> Back to Quotes
      </button>

      {/* Header */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="font-mono text-2xl font-bold">{quote.quote_number}</h1>
              <span className={`badge text-sm ${STATUS_COLORS[quote.status] || ''}`}>{quote.status}</span>
            </div>
            <div className="text-gray-600">{quote.client_name}</div>
            <div className="text-sm text-gray-400">{quote.client_country} | {quote.client_type} | {quote.price_level}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            {quote.status !== 'Cancelada' && quote.status !== 'Entregada' && (
              <>
                {currentIndex >= 0 && currentIndex < STATUS_FLOW.length - 1 && (
                  <button
                    onClick={() => handleStatusChange(STATUS_FLOW[currentIndex + 1])}
                    disabled={updating}
                    className="btn-primary flex items-center gap-1"
                  >
                    {STATUS_FLOW[currentIndex + 1]} <ChevronRight size={16} />
                  </button>
                )}
                <button
                  onClick={() => handleStatusChange('Cancelada')}
                  disabled={updating}
                  className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg border border-red-200"
                >
                  Cancel
                </button>
              </>
            )}
            <button onClick={handleDuplicate} className="btn-secondary flex items-center gap-1">
              <Copy size={16} /> Duplicate
            </button>
            {quote.client_whatsapp && (
              <a
                href={`https://wa.me/${quote.client_whatsapp.replace(/[^0-9+]/g, '')}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-1 text-green-600 border-green-200 hover:bg-green-50"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            )}
            {quote.client_email && (
              <a
                href={`mailto:${quote.client_email}?subject=Quote ${quote.quote_number}&body=Please find attached quote ${quote.quote_number} for ${formatCurrency(quote.total)}`}
                className="btn-secondary flex items-center gap-1"
              >
                <Mail size={16} /> Email
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Status timeline */}
      {quote.status !== 'Cancelada' && (
        <div className="card p-4 mb-6 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[500px]">
            {STATUS_FLOW.map((status, i) => {
              const isActive = i <= currentIndex;
              const isCurrent = status === quote.status;
              return (
                <div key={status} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      isCurrent ? 'bg-brand-red text-white' : isActive ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isActive && !isCurrent ? '✓' : i + 1}
                    </div>
                    <span className={`text-xs mt-1 whitespace-nowrap ${isCurrent ? 'font-semibold text-brand-red' : isActive ? 'text-green-600' : 'text-gray-400'}`}>
                      {status}
                    </span>
                  </div>
                  {i < STATUS_FLOW.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${isActive ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items table */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Items ({quote.items?.length || 0})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Part #</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Price</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Qty</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Disc%</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Weight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {(quote.items || []).map(item => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono font-medium">{item.part_number}</td>
                      <td className="px-4 py-3 text-gray-600">{item.description}</td>
                      <td className="px-4 py-3 text-right">{formatCurrency(item.unit_price)}</td>
                      <td className="px-4 py-3 text-right font-medium">{item.quantity}</td>
                      <td className="px-4 py-3 text-right text-gray-500">{item.discount_percent > 0 ? `${item.discount_percent}%` : '-'}</td>
                      <td className="px-4 py-3 text-right font-medium">{formatCurrency(item.line_total)}</td>
                      <td className="px-4 py-3 text-right text-gray-500">{formatWeight(item.weight_subtotal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatCurrency(quote.subtotal)}</span>
              </div>
              {quote.discount_percent > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({quote.discount_percent}%)</span>
                  <span>-{formatCurrency(quote.discount_amount)}</span>
                </div>
              )}
              <hr />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-brand-red">{formatCurrency(quote.total)}</span>
              </div>
              <hr />
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Items</span>
                <span>{quote.total_items}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Weight</span>
                <span>{formatWeight(quote.total_weight_kg)}</span>
              </div>
              {quote.valid_until && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Valid Until</span>
                  <span>{formatDate(quote.valid_until)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Created</span>
                <span>{formatDate(quote.created_at)}</span>
              </div>
            </div>
          </div>

          {quote.notes && (
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Internal Notes</h3>
              <p className="text-sm text-gray-600">{quote.notes}</p>
            </div>
          )}

          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Client Info</h3>
            <div className="space-y-2 text-sm">
              <div className="font-medium">{quote.client_name}</div>
              <div className="text-gray-500">{quote.contact_name}</div>
              {quote.client_email && <div className="text-gray-500">{quote.client_email}</div>}
              {quote.client_phone && <div className="text-gray-500">{quote.client_phone}</div>}
              <div className="text-gray-500">{quote.client_city}, {quote.client_country}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
