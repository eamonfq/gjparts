import { useState, useEffect, useRef } from 'react';
import { X, UserPlus, Loader2 } from 'lucide-react';
import api from '../../utils/api';
import { CLIENT_TYPES, PRICE_LEVELS } from '../../utils/constants';

const COUNTRIES = [
  'Colombia', 'Costa Rica', 'Dominican Republic', 'Ecuador', 'El Salvador',
  'Guatemala', 'Honduras', 'Jamaica', 'Mexico', 'Nicaragua', 'Panama',
  'Peru', 'Puerto Rico', 'Trinidad & Tobago', 'Venezuela',
];

const initialForm = {
  company_name: '',
  contact_name: '',
  email: '',
  phone: '',
  whatsapp: '',
  country: '',
  client_type: 'Distribuidor',
  price_level: 'Standard',
  notes: '',
};

export default function QuickClientModal({ open, onClose, onCreated }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [visible, setVisible] = useState(false);
  const companyRef = useRef(null);

  // Animate in
  useEffect(() => {
    if (open) {
      setForm(initialForm);
      setErrors({});
      setSaving(false);
      // Small delay for CSS transition
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [open]);

  // Focus first field on open
  useEffect(() => {
    if (open && visible && companyRef.current) {
      companyRef.current.focus();
    }
  }, [open, visible]);

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.company_name.trim()) errs.company_name = 'Company name is required';
    if (!form.contact_name.trim()) errs.contact_name = 'Contact name is required';
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Invalid email format';
    }
    if (!form.country) errs.country = 'Country is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        company_name: form.company_name.trim(),
        contact_name: form.contact_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        whatsapp: form.whatsapp.trim() || null,
        country: form.country,
        client_type: form.client_type,
        price_level: form.price_level,
        notes: form.notes.trim() || null,
      };
      const res = await api.post('/clients', payload);
      onCreated(res.data);
      handleClose();
    } catch (err) {
      console.error(err);
      setErrors({ _general: 'Failed to create client. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => onClose(), 200);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-200 ${visible ? 'opacity-40' : 'opacity-0'}`}
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto transition-all duration-200 ${
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
              <UserPlus size={18} className="text-green-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">New Client</h2>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errors._general && (
            <div className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{errors._general}</div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Company Name */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                ref={companyRef}
                type="text"
                value={form.company_name}
                onChange={e => set('company_name', e.target.value)}
                className={`input-field ${errors.company_name ? 'border-red-300 focus:ring-red-500' : ''}`}
                placeholder="e.g. Auto Repuestos del Caribe"
              />
              {errors.company_name && <p className="text-xs text-red-500 mt-1">{errors.company_name}</p>}
            </div>

            {/* Contact Name */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.contact_name}
                onChange={e => set('contact_name', e.target.value)}
                className={`input-field ${errors.contact_name ? 'border-red-300 focus:ring-red-500' : ''}`}
                placeholder="e.g. Juan Pérez"
              />
              {errors.contact_name && <p className="text-xs text-red-500 mt-1">{errors.contact_name}</p>}
            </div>

            {/* Email */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                className={`input-field ${errors.email ? 'border-red-300 focus:ring-red-500' : ''}`}
                placeholder="email@company.com"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={e => set('phone', e.target.value)}
                className="input-field"
                placeholder="+1 (305) 555-0000"
              />
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
              <input
                type="tel"
                value={form.whatsapp}
                onChange={e => set('whatsapp', e.target.value)}
                className="input-field"
                placeholder="+1 (305) 555-0000"
              />
            </div>

            {/* Country */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Country <span className="text-red-500">*</span>
              </label>
              <select
                value={form.country}
                onChange={e => set('country', e.target.value)}
                className={`input-field ${errors.country ? 'border-red-300 focus:ring-red-500' : ''}`}
              >
                <option value="">Select...</option>
                {COUNTRIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.country && <p className="text-xs text-red-500 mt-1">{errors.country}</p>}
            </div>

            {/* Client Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client Type</label>
              <select
                value={form.client_type}
                onChange={e => set('client_type', e.target.value)}
                className="input-field"
              >
                {CLIENT_TYPES.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              rows={2}
              className="input-field"
              placeholder="Optional notes about this client..."
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-brand-red rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <UserPlus size={16} />
                  Create Client
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
