import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, UserPlus, ChevronRight, AlertCircle } from 'lucide-react';
import api from '../utils/api';
import StatsCards from '../components/dashboard/StatsCards';
import RecentActivity from '../components/dashboard/RecentActivity';
import TopProducts from '../components/dashboard/TopProducts';
import { formatCurrency, formatRelativeDate } from '../utils/formatters';
import { STATUS_COLORS } from '../utils/constants';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return { text: 'Good morning', emoji: '\u2600\uFE0F' };
  if (h < 18) return { text: 'Good afternoon', emoji: '\uD83C\uDF24\uFE0F' };
  return { text: 'Good evening', emoji: '\uD83C\uDF19' };
}

function AnimatedSearchPlaceholder() {
  const placeholders = [
    'Search by Part Number...',
    'Search by description...',
    'Search by vehicle application...',
    'Search by client name...',
  ];
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex(i => (i + 1) % placeholders.length);
        setFade(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className={`transition-opacity duration-300 ${fade ? 'opacity-100' : 'opacity-0'}`}>
      {placeholders[index]}
    </span>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const greeting = getGreeting();

  useEffect(() => {
    Promise.all([
      api.get('/dashboard/stats'),
      api.get('/dashboard/recent-activity'),
      api.get('/dashboard/top-products'),
    ]).then(([statsRes, recentRes, topRes]) => {
      setStats(statsRes.data);
      setRecent(recentRes.data);
      setTopProducts(topRes.data);
    }).finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/inventory?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Pending quotes (Borrador + Enviada — awaiting response)
  const pendingQuotes = recent.filter(q => q.status === 'Borrador' || q.status === 'Enviada');

  return (
    <div>
      {/* Greeting section */}
      <div className="mb-6 animate-fade-up">
        <div className="flex justify-center md:justify-start mb-4">
          <img
            src="https://gjparts.com/wp-content/uploads/2023/02/GJPartsLogo-1-1.png"
            alt="GJ Parts and More"
            className="h-14 md:h-10 object-contain"
          />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          {greeting.text} {greeting.emoji}
        </h1>
        {!loading && stats && stats.pendingOrders > 0 && (
          <p className="text-sm text-amber-600 font-medium mt-1 flex items-center gap-1.5">
            <AlertCircle size={15} />
            You have {stats.pendingOrders} pending orders to process
          </p>
        )}
        {!loading && stats && stats.pendingOrders === 0 && (
          <p className="text-sm text-gray-500 mt-1">Everything is up to date</p>
        )}
      </div>

      {/* Search bar with animated placeholder */}
      <form onSubmit={handleSearch} className="mb-6 animate-fade-up stagger-1">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full pl-12 pr-4 py-4 text-base bg-white border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent focus:shadow-md transition-all duration-300"
          />
          {!searchQuery && !searchFocused && (
            <div className="absolute left-12 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-base">
              <AnimatedSearchPlaceholder />
            </div>
          )}
          {!searchQuery && searchFocused && (
            <div className="absolute left-12 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none text-base">
              Type to search...
            </div>
          )}
        </div>
      </form>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3 mb-6 animate-fade-up stagger-2">
        <button
          onClick={() => navigate('/inventory')}
          className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl hover:shadow-md active:scale-[0.97] transition-all duration-200"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
            <Search size={20} className="text-white" />
          </div>
          <span className="text-xs font-semibold text-blue-700">Search Parts</span>
        </button>
        <button
          onClick={() => navigate('/quotes/new')}
          className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl hover:shadow-md active:scale-[0.97] transition-all duration-200"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center">
            <FileText size={20} className="text-white" />
          </div>
          <span className="text-xs font-semibold text-red-700">New Quote</span>
        </button>
        <button
          onClick={() => navigate('/clients')}
          className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl hover:shadow-md active:scale-[0.97] transition-all duration-200"
        >
          <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
            <UserPlus size={20} className="text-white" />
          </div>
          <span className="text-xs font-semibold text-green-700">New Client</span>
        </button>
      </div>

      {/* Stats Cards */}
      <StatsCards stats={stats || {}} loading={loading} />

      {/* Pending Quotes section */}
      {!loading && pendingQuotes.length > 0 && (
        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-amber-100 animate-fade-up stagger-5">
          <div className="px-5 py-4 border-b border-amber-50 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <div className="w-1 h-5 bg-amber-500 rounded-full"></div>
              Unanswered Quotes
              <span className="ml-1 bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">{pendingQuotes.length}</span>
            </h3>
            <button
              onClick={() => navigate('/quotes')}
              className="text-xs text-brand-red font-medium hover:underline"
            >
              View all
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {pendingQuotes.slice(0, 5).map(q => {
              const created = new Date(q.created_at);
              const daysSince = Math.floor((Date.now() - created) / (1000 * 60 * 60 * 24));
              const isUrgent = daysSince > 7;
              return (
                <button
                  key={q.id}
                  onClick={() => navigate(`/quotes/${q.id}`)}
                  className="w-full px-5 py-3.5 flex items-center gap-3 hover:bg-amber-50/50 active:bg-amber-50 text-left transition-colors group"
                >
                  {isUrgent && <div className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0"></div>}
                  {!isUrgent && <div className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0"></div>}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono text-sm font-semibold">{q.quote_number}</span>
                      <span className={`badge ${STATUS_COLORS[q.status] || ''}`}>{q.status}</span>
                      {isUrgent && <span className="text-xs text-amber-600 font-medium">{daysSince}d ago</span>}
                    </div>
                    <div className="text-sm text-gray-500 truncate">{q.client_name}</div>
                  </div>
                  <div className="text-right mr-1">
                    <div className="text-sm font-bold">{formatCurrency(q.total)}</div>
                    <div className="text-xs text-gray-400">{formatRelativeDate(q.created_at)}</div>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Activity + Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <RecentActivity quotes={recent} loading={loading} />
        <TopProducts products={topProducts} loading={loading} />
      </div>
    </div>
  );
}
