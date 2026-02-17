import { Globe, Mail, Phone, Tag } from 'lucide-react';

export default function SupplierList({ suppliers, loading, onEdit }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card p-5 animate-pulse">
            <div className="h-5 w-40 bg-gray-200 rounded mb-3"></div>
            <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 w-24 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (suppliers.length === 0) {
    return (
      <div className="card p-12 text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-1">No suppliers yet</h3>
        <p className="text-sm text-gray-500">Add your first supplier</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {suppliers.map(s => (
        <div key={s.id} className="card p-5 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-gray-900">{s.company_name}</h3>
              {s.contact_name && <div className="text-sm text-gray-500">{s.contact_name}</div>}
            </div>
            {s.country && (
              <span className="badge bg-gray-100 text-gray-600 flex items-center gap-1">
                <Globe size={12} /> {s.country}
              </span>
            )}
          </div>
          {s.specialty && (
            <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
              <Tag size={14} /> {s.specialty}
            </div>
          )}
          <div className="flex items-center gap-4 text-sm">
            {s.email && (
              <a href={`mailto:${s.email}`} className="flex items-center gap-1 text-gray-400 hover:text-brand-red">
                <Mail size={14} /> Email
              </a>
            )}
            {s.phone && (
              <a href={`tel:${s.phone}`} className="flex items-center gap-1 text-gray-400 hover:text-brand-red">
                <Phone size={14} /> Call
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
