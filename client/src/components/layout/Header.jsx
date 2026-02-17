import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, X, Menu } from 'lucide-react';
import api from '../../utils/api';
import useDebounce from '../../hooks/useDebounce';
import { formatCurrency } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';

export default function Header({ onMenuOpen }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    if (debouncedQuery.length >= 2) {
      api.get('/search', { params: { q: debouncedQuery } }).then(res => {
        setResults(res.data);
        setShowResults(true);
      });
    } else {
      setResults(null);
      setShowResults(false);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    function handleClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        searchRef.current?.querySelector('input')?.focus();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const handleSelect = (type, id) => {
    setShowResults(false);
    setQuery('');
    if (type === 'product') navigate(`/inventory/${id}`);
    else if (type === 'client') navigate(`/clients/${id}`);
    else if (type === 'quote') navigate(`/quotes/${id}`);
  };

  const hasResults = results && (results.products?.length > 0 || results.clients?.length > 0 || results.quotes?.length > 0);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 w-full">
      <div className="flex items-center gap-3 h-16 px-4 md:px-6">
        {/* Hamburger - mobile only */}
        <button
          onClick={onMenuOpen}
          className="md:hidden p-2 -ml-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
        >
          <Menu size={24} />
        </button>

        <div className="flex-1 relative" ref={searchRef}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by part number, application, client... ( / )"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => results && setShowResults(true)}
              className="w-full pl-10 pr-10 py-2.5 text-base bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent focus:bg-white"
            />
            {query && (
              <button onClick={() => { setQuery(''); setShowResults(false); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            )}
          </div>

          {showResults && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto z-50">
              {!hasResults && (
                <div className="px-4 py-8 text-center text-gray-500 text-sm">
                  No results found for &ldquo;{query}&rdquo;
                </div>
              )}

              {results?.products?.length > 0 && (
                <div>
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase bg-gray-50">Products</div>
                  {results.products.map(p => (
                    <button key={p.id} onClick={() => handleSelect('product', p.id)} className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 text-left">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-semibold text-sm">{p.part_number}</span>
                          <span className="text-gray-500 text-sm truncate">{p.description}</span>
                        </div>
                        {p.applications_summary && (
                          <div className="text-xs text-gray-400 truncate mt-0.5">{p.applications_summary}</div>
                        )}
                      </div>
                      <span className="text-sm font-medium text-brand-red">{formatCurrency(p.wholesale_price)}</span>
                    </button>
                  ))}
                </div>
              )}

              {results?.clients?.length > 0 && (
                <div>
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase bg-gray-50">Clients</div>
                  {results.clients.map(c => (
                    <button key={c.id} onClick={() => handleSelect('client', c.id)} className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 text-left">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{c.company_name}</div>
                        <div className="text-xs text-gray-400">{c.contact_name} - {c.country}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {results?.quotes?.length > 0 && (
                <div>
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase bg-gray-50">Quotes</div>
                  {results.quotes.map(q => (
                    <button key={q.id} onClick={() => handleSelect('quote', q.id)} className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 text-left">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-semibold text-sm">{q.quote_number}</span>
                          <span className={`badge ${STATUS_COLORS[q.status] || ''}`}>{q.status}</span>
                        </div>
                        <div className="text-xs text-gray-400">{q.client_name} - {formatCurrency(q.total)}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <button className="relative p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brand-red rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
