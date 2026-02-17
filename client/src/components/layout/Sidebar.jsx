import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, FileText, Users, Truck } from 'lucide-react';
import Logo from './Logo';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/inventory', label: 'Inventario', icon: Package },
  { to: '/quotes', label: 'Cotizaciones', icon: FileText },
  { to: '/clients', label: 'Clientes', icon: Users },
  { to: '/suppliers', label: 'Proveedores', icon: Truck },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col fixed top-0 left-0 h-screen w-64 overflow-y-auto z-40 bg-gray-900">
      <div className="flex items-center h-16 px-6 border-b border-gray-800">
        <Logo />
      </div>
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'text-white bg-gray-800 border-l-4 border-brand-red'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/50 border-l-4 border-transparent'
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <div className="text-xs text-gray-500">GJ Parts and More, Inc.</div>
        <div className="text-xs text-gray-600">Hialeah, FL</div>
      </div>
    </aside>
  );
}
