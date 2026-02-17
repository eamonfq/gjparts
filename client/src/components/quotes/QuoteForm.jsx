import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Search, ArrowLeft, UserPlus, CheckCircle } from 'lucide-react';
import api from '../../utils/api';
import { formatCurrency, formatWeight } from '../../utils/formatters';
import useDebounce from '../../hooks/useDebounce';
import QuickClientModal from './QuickClientModal';

export default function QuoteForm({ initialProductId }) {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState('');
  const [items, setItems] = useState([]);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [notes, setNotes] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [validUntil, setValidUntil] = useState('');
  const [saving, setSaving] = useState(false);

  // Quick client modal
  const [showClientModal, setShowClientModal] = useState(false);
  const [clientToast, setClientToast] = useState(null);

  // Product search
  const [productSearch, setProductSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const debouncedSearch = useDebounce(productSearch, 300);

  useEffect(() => {
    api.get('/clients').then(res => setClients(res.data.data));
  }, []);

  useEffect(() => {
    if (initialProductId) {
      api.get(`/products/${initialProductId}`).then(res => {
        const p = res.data;
        addProduct(p);
      });
    }
  }, [initialProductId]);

  useEffect(() => {
    if (debouncedSearch.length >= 2) {
      api.get('/products/search', { params: { q: debouncedSearch } }).then(res => {
        setSearchResults(res.data);
        setShowSearch(true);
      });
    } else {
      setSearchResults([]);
      setShowSearch(false);
    }
  }, [debouncedSearch]);

  const addProduct = (product) => {
    if (items.find(i => i.product_id === product.id)) return;
    setItems(prev => [...prev, {
      product_id: product.id,
      part_number: product.part_number,
      description: product.description,
      unit_price: product.wholesale_price,
      weight_kg: product.weight_kg || 0,
      stock_quantity: product.stock_quantity,
      quantity: 1,
      discount_percent: 0,
    }]);
    setProductSearch('');
    setShowSearch(false);
  };

  const updateItem = (index, field, value) => {
    setItems(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : item));
  };

  const removeItem = (index) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const subtotal = items.reduce((sum, item) => {
    const lineGross = item.quantity * item.unit_price;
    const lineDisc = lineGross * (item.discount_percent / 100);
    return sum + (lineGross - lineDisc);
  }, 0);

  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount;
  const totalWeight = items.reduce((sum, item) => sum + item.weight_kg * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + Number(item.quantity), 0);

  const handleClientCreated = (newClient) => {
    setClients(prev => [...prev, newClient].sort((a, b) => a.company_name.localeCompare(b.company_name)));
    setSelectedClient(String(newClient.id));
    setClientToast(newClient.company_name);
    setTimeout(() => setClientToast(null), 3000);
  };

  const handleSave = async () => {
    if (!selectedClient || items.length === 0) return;
    setSaving(true);
    try {
      const payload = {
        client_id: parseInt(selectedClient),
        discount_percent: discountPercent,
        notes: notes || undefined,
        client_notes: clientNotes || undefined,
        valid_until: validUntil || undefined,
        items: items.map(i => ({
          product_id: i.product_id,
          quantity: Number(i.quantity),
          unit_price: Number(i.unit_price),
          discount_percent: Number(i.discount_percent),
        })),
      };
      const res = await api.post('/quotes', payload);
      navigate(`/quotes/${res.data.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <button onClick={() => navigate('/quotes')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft size={16} /> Back to Quotes
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">New Quote</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Client selection */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Client</h3>
              <button
                type="button"
                onClick={() => setShowClientModal(true)}
                className="flex items-center gap-1.5 text-xs font-medium text-brand-red hover:text-red-700 transition-colors"
              >
                <UserPlus size={14} />
                New Client
              </button>
            </div>
            <select
              value={selectedClient}
              onChange={e => setSelectedClient(e.target.value)}
              className="input-field"
            >
              <option value="">Select a client...</option>
              {clients.map(c => (
                <option key={c.id} value={c.id}>{c.company_name} - {c.contact_name} ({c.country})</option>
              ))}
            </select>
          </div>

          {/* Products */}
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Products</h3>
            </div>

            {/* Search products */}
            <div className="p-4 border-b border-gray-100 relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search products to add..."
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
              {showSearch && searchResults.length > 0 && (
                <div className="absolute left-4 right-4 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto z-20">
                  {searchResults.map(p => (
                    <button
                      key={p.id}
                      onClick={() => addProduct(p)}
                      className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 text-left text-sm"
                    >
                      <div>
                        <span className="font-mono font-medium">{p.part_number}</span>
                        <span className="text-gray-500 ml-2">{p.description}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-brand-red font-medium">{formatCurrency(p.wholesale_price)}</span>
                        <Plus size={16} className="text-gray-400" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Items table */}
            {items.length === 0 ? (
              <div className="p-8 text-center text-gray-400 text-sm">
                Search and add products above
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Part #</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Price</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase w-24">Qty</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase w-20">Disc%</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                      <th className="px-4 py-3 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {items.map((item, idx) => {
                      const lineGross = item.quantity * item.unit_price;
                      const lineDisc = lineGross * (item.discount_percent / 100);
                      const lineTotal = lineGross - lineDisc;
                      return (
                        <tr key={item.product_id}>
                          <td className="px-4 py-3 font-mono font-medium">{item.part_number}</td>
                          <td className="px-4 py-3 text-gray-600">{item.description}</td>
                          <td className="px-4 py-3 text-right">{formatCurrency(item.unit_price)}</td>
                          <td className="px-4 py-2 text-right">
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={e => updateItem(idx, 'quantity', Math.max(1, parseInt(e.target.value) || 1))}
                              className="w-20 text-right px-2 py-1 border border-gray-300 rounded text-sm"
                            />
                          </td>
                          <td className="px-4 py-2 text-right">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={item.discount_percent}
                              onChange={e => updateItem(idx, 'discount_percent', Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                              className="w-16 text-right px-2 py-1 border border-gray-300 rounded text-sm"
                            />
                          </td>
                          <td className="px-4 py-3 text-right font-medium">{formatCurrency(lineTotal)}</td>
                          <td className="px-4 py-3">
                            <button onClick={() => removeItem(idx)} className="text-gray-400 hover:text-red-500">
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Notes</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Internal Notes</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={2}
                  className="input-field"
                  placeholder="Internal notes (not visible to client)..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client Notes</label>
                <textarea
                  value={clientNotes}
                  onChange={e => setClientNotes(e.target.value)}
                  rows={2}
                  className="input-field"
                  placeholder="Notes visible to the client..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Summary sidebar */}
        <div>
          <div className="card p-6 sticky top-24 space-y-4">
            <h3 className="font-semibold text-gray-900">Summary</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Valid Until</label>
              <input
                type="date"
                value={validUntil}
                onChange={e => setValidUntil(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Global Discount %</label>
              <input
                type="number"
                min="0"
                max="100"
                value={discountPercent}
                onChange={e => setDiscountPercent(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                className="input-field"
              />
            </div>

            <hr />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-brand-red">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Weight</span>
                <span>{formatWeight(totalWeight)}</span>
              </div>
            </div>

            <button
              onClick={handleSave}
              disabled={!selectedClient || items.length === 0 || saving}
              className="btn-primary w-full disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save as Draft'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Client Modal */}
      <QuickClientModal
        open={showClientModal}
        onClose={() => setShowClientModal(false)}
        onCreated={handleClientCreated}
      />

      {/* Toast notification */}
      {clientToast && (
        <div className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-up">
          <div className="flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium">
            <CheckCircle size={16} />
            Client "{clientToast}" created and selected
          </div>
        </div>
      )}
    </div>
  );
}
