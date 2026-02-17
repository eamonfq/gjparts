import { X } from 'lucide-react';
import { CATEGORIES } from '../../utils/constants';

export default function Filters({ filters, onChange, onClose, categories }) {
  const cats = categories || CATEGORIES;

  const handleCategoryToggle = (cat) => {
    const current = filters.category;
    onChange({ ...filters, category: current === cat ? '' : cat });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        {onClose && (
          <button onClick={onClose} className="md:hidden p-1 text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        )}
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Category</h4>
        <div className="space-y-1">
          {cats.map(cat => (
            <button
              key={cat.category || cat}
              onClick={() => handleCategoryToggle(cat.category || cat)}
              className={`w-full flex items-center justify-between px-3 py-1.5 text-sm rounded-md transition-colors ${
                filters.category === (cat.category || cat)
                  ? 'bg-brand-red text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>{cat.category || cat}</span>
              {cat.count != null && <span className="text-xs opacity-70">{cat.count}</span>}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Availability</h4>
        <div className="space-y-1">
          {[
            { label: 'All', value: '' },
            { label: 'In Stock', value: 'true' },
            { label: 'Out of Stock', value: 'false' },
          ].map(opt => (
            <button
              key={opt.value}
              onClick={() => onChange({ ...filters, in_stock: opt.value })}
              className={`w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${
                filters.in_stock === opt.value
                  ? 'bg-brand-red text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {(filters.category || filters.in_stock) && (
        <button
          onClick={() => onChange({ ...filters, category: '', in_stock: '' })}
          className="text-sm text-brand-red hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
