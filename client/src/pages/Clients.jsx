import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import useClients from '../hooks/useClients';
import ClientList from '../components/clients/ClientList';
import ClientForm from '../components/clients/ClientForm';
import api from '../utils/api';
import useDebounce from '../hooks/useDebounce';
import { CLIENT_TYPES, PRICE_LEVELS } from '../utils/constants';

export default function Clients() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const debouncedSearch = useDebounce(search);

  const filters = {};
  if (debouncedSearch) filters.search = debouncedSearch;
  if (typeFilter) filters.client_type = typeFilter;

  const { clients, loading, pagination, refetch } = useClients(filters);

  const handleCreate = async (data) => {
    await api.post('/clients', data);
    setShowForm(false);
    refetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-sm text-gray-500 mt-1">{pagination.total || 0} clients</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> New Client
        </button>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search clients..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="">All Types</option>
          {CLIENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <ClientList clients={clients} loading={loading} />

      {showForm && (
        <ClientForm onSave={handleCreate} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}
