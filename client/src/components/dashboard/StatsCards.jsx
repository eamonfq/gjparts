import { useNavigate } from 'react-router-dom';
import { FileText, Clock, Package, Users } from 'lucide-react';
import useCountUp from '../../hooks/useCountUp';

function AnimatedCard({ index, icon: Icon, label, value, sub, gradient, iconBg, to }) {
  const navigate = useNavigate();
  const animatedValue = useCountUp(value);

  return (
    <button
      onClick={() => navigate(to)}
      className={`relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 hover:scale-[1.03] hover:shadow-xl active:scale-[0.98] animate-fade-up stagger-${index + 1}`}
      style={{ background: gradient }}
    >
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-3 ${iconBg}`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">{label}</div>
      <div className="text-3xl font-bold text-gray-900">{animatedValue}</div>
      <div className="text-xs text-gray-400 mt-1">{sub}</div>
      {/* Decorative circle */}
      <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-[0.07]" style={{ background: 'currentColor' }}></div>
    </button>
  );
}

export default function StatsCards({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-2xl p-5 bg-white animate-pulse">
            <div className="h-12 w-12 bg-gray-200 rounded-xl mb-3"></div>
            <div className="h-3 w-20 bg-gray-200 rounded mb-3"></div>
            <div className="h-8 w-16 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      icon: Clock,
      label: 'Pending Orders',
      value: stats.pendingOrders,
      sub: 'Confirmed & In Prep',
      gradient: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)',
      iconBg: 'bg-amber-500',
      to: '/quotes',
    },
    {
      icon: FileText,
      label: 'Quotes This Month',
      value: stats.quotesThisMonth,
      sub: `${stats.quotesLastMonth} last month`,
      gradient: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
      iconBg: 'bg-blue-600',
      to: '/quotes',
    },
    {
      icon: Package,
      label: 'Active Products',
      value: stats.activeProducts,
      sub: 'In catalog',
      gradient: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)',
      iconBg: 'bg-green-600',
      to: '/inventory',
    },
    {
      icon: Users,
      label: 'Active Clients',
      value: stats.activeClients,
      sub: 'Last 90 days',
      gradient: 'linear-gradient(135deg, #FAF5FF 0%, #F3E8FF 100%)',
      iconBg: 'bg-purple-600',
      to: '/clients',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <AnimatedCard key={card.label} index={i} {...card} />
      ))}
    </div>
  );
}
