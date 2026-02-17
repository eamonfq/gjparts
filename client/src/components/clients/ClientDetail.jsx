import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { STATUS_COLORS, PRICE_LEVEL_COLORS } from '../../utils/constants';

export default function ClientDetail({ client }) {
  const navigate = useNavigate();

  const avgOrder = client.quote_count > 0
    ? client.total_purchased / client.quote_count
    : 0;

  return (
    <div>
      <button onClick={() => navigate('/clients')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft size={16} /> Back to Clients
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Client info */}
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center text-white font-bold text-lg">
                {client.company_name.charAt(0)}
              </div>
              <div>
                <h1 className="font-bold text-lg">{client.company_name}</h1>
                <span className={`badge ${PRICE_LEVEL_COLORS[client.price_level] || ''}`}>{client.price_level}</span>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              {client.contact_name && (
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="font-medium">{client.contact_name}</span>
                </div>
              )}
              <div className="text-xs text-gray-400 uppercase font-medium">{client.client_type}</div>
              {client.email && (
                <a href={`mailto:${client.email}`} className="flex items-center gap-2 text-gray-600 hover:text-brand-red">
                  <Mail size={16} /> {client.email}
                </a>
              )}
              {client.phone && (
                <a href={`tel:${client.phone}`} className="flex items-center gap-2 text-gray-600 hover:text-brand-red">
                  <Phone size={16} /> {client.phone}
                </a>
              )}
              {client.whatsapp && (
                <a href={`https://wa.me/${client.whatsapp.replace(/[^0-9+]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-600 hover:text-green-600">
                  <MessageCircle size={16} /> {client.whatsapp}
                </a>
              )}
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={16} /> {client.city}, {client.country}
              </div>
              {client.tax_id && (
                <div className="text-gray-500">Tax ID: {client.tax_id}</div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Total Purchased</span>
                <span className="font-bold text-brand-red">{formatCurrency(client.total_purchased)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Quotes</span>
                <span className="font-medium">{client.quote_count}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Avg. Order</span>
                <span className="font-medium">{formatCurrency(avgOrder)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/quotes/new')}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Plus size={18} /> New Quote for this Client
          </button>
        </div>

        {/* Quote history */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Quote History ({client.quotes?.length || 0})</h3>
            </div>
            {(!client.quotes || client.quotes.length === 0) ? (
              <div className="p-8 text-center text-gray-400 text-sm">No quotes yet</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {client.quotes.map(q => (
                  <button
                    key={q.id}
                    onClick={() => navigate(`/quotes/${q.id}`)}
                    className="w-full px-6 py-3 flex items-center justify-between hover:bg-gray-50 text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-medium text-sm">{q.quote_number}</span>
                        <span className={`badge ${STATUS_COLORS[q.status] || ''}`}>{q.status}</span>
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">{formatDate(q.created_at)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">{formatCurrency(q.total)}</div>
                      <div className="text-xs text-gray-400">{q.total_items} items</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
