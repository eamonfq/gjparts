import { useState, useEffect } from 'react';
import { Filter, Grid3X3, List } from 'lucide-react';
import api from '../utils/api';
import useDebounce from '../hooks/useDebounce';
import SearchBar from '../components/inventory/SearchBar';
import ProductCard from '../components/inventory/ProductCard';
import Filters from '../components/inventory/Filters';
import ApplicationSearch from '../components/inventory/ApplicationSearch';

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ category: '', in_stock: '' });
  const [categories, setCategories] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchMode, setSearchMode] = useState('part'); // 'part' or 'application'
  const [viewMode, setViewMode] = useState('grid');
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    api.get('/products/categories').then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {
      search: debouncedSearch || undefined,
      category: filters.category || undefined,
      in_stock: filters.in_stock || undefined,
    };
    api.get('/products', { params })
      .then(res => {
        setProducts(res.data.data);
        setPagination(res.data.pagination);
      })
      .finally(() => setLoading(false));
  }, [debouncedSearch, filters]);

  const handleApplicationResults = (results) => {
    setProducts(results);
    setPagination({ total: results.length, page: 1, totalPages: 1 });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
          <p className="text-sm text-gray-500 mt-1">
            {pagination.total != null ? `${pagination.total} products` : 'Loading...'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-gray-200 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Grid3X3 size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-gray-200 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <List size={20} />
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden btn-secondary flex items-center gap-2"
          >
            <Filter size={18} /> Filters
          </button>
        </div>
      </div>

      {/* Search mode tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setSearchMode('part')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            searchMode === 'part' ? 'bg-brand-red text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Search by Part Number
        </button>
        <button
          onClick={() => setSearchMode('application')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            searchMode === 'application' ? 'bg-brand-red text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Search by Application
        </button>
      </div>

      {searchMode === 'part' ? (
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by part number or description..."
        />
      ) : (
        <ApplicationSearch onResults={handleApplicationResults} />
      )}

      <div className="flex gap-6 mt-6">
        {/* Filters sidebar - desktop */}
        <div className="hidden md:block w-56 flex-shrink-0">
          <div className="card p-4 sticky top-24">
            <Filters filters={filters} onChange={setFilters} categories={categories} />
          </div>
        </div>

        {/* Mobile filter drawer */}
        {showFilters && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowFilters(false)}>
            <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-5 overflow-y-auto" onClick={e => e.stopPropagation()}>
              <Filters filters={filters} onChange={setFilters} onClose={() => setShowFilters(false)} categories={categories} />
            </div>
          </div>
        )}

        {/* Products grid/list */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-3'}>
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="h-24 bg-gray-200 rounded-lg mb-3"></div>
                  <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 w-36 bg-gray-200 rounded mb-2"></div>
                  <div className="h-5 w-16 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="card p-12 text-center">
              <div className="text-gray-300 mb-3">
                <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No products found</h3>
              <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {products.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="card divide-y divide-gray-100">
              {products.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
