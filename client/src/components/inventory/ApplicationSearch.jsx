import { useState, useEffect } from 'react';
import { Search, Car } from 'lucide-react';
import api from '../../utils/api';

export default function ApplicationSearch({ onResults }) {
  const [makes, setMakes] = useState([]);
  const [models, setModels] = useState([]);
  const [years, setYears] = useState([]);
  const [selected, setSelected] = useState({ make: '', model: '', year: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/products/makes').then(res => setMakes(res.data));
  }, []);

  useEffect(() => {
    if (selected.make) {
      api.get('/products/models', { params: { make: selected.make } }).then(res => setModels(res.data));
      setSelected(s => ({ ...s, model: '', year: '' }));
      setYears([]);
    } else {
      setModels([]);
      setYears([]);
    }
  }, [selected.make]);

  useEffect(() => {
    if (selected.make && selected.model) {
      api.get('/products/years', { params: { make: selected.make, model: selected.model } }).then(res => setYears(res.data));
      setSelected(s => ({ ...s, year: '' }));
    } else {
      setYears([]);
    }
  }, [selected.model]);

  const handleSearch = async () => {
    if (!selected.make) return;
    setLoading(true);
    try {
      const res = await api.get('/products/by-application', { params: selected });
      onResults(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Car size={20} className="text-brand-red" />
        <h3 className="font-semibold text-gray-900">Search by Vehicle Application</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <select
          value={selected.make}
          onChange={e => setSelected({ ...selected, make: e.target.value })}
          className="input-field"
        >
          <option value="">Select Make</option>
          {makes.map(m => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <select
          value={selected.model}
          onChange={e => setSelected({ ...selected, model: e.target.value })}
          className="input-field"
          disabled={!selected.make}
        >
          <option value="">Select Model</option>
          {models.map(m => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <select
          value={selected.year}
          onChange={e => setSelected({ ...selected, year: e.target.value })}
          className="input-field"
          disabled={!selected.model}
        >
          <option value="">Select Year</option>
          {years.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <button
          onClick={handleSearch}
          disabled={!selected.make || loading}
          className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Search size={18} />
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </div>
  );
}
