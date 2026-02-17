import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X, LayoutDashboard, Package, FileText, Users, Truck } from 'lucide-react';
import Logo from './Logo';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/inventory', label: 'Inventario', icon: Package },
  { to: '/quotes', label: 'Cotizaciones', icon: FileText },
  { to: '/clients', label: 'Clientes', icon: Users },
  { to: '/suppliers', label: 'Proveedores', icon: Truck },
];

export default function MobileDrawer({ open, onClose }) {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setClosing(false);
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 200);
  };

  if (!open && !closing) return null;

  return (
    <div className="md:hidden fixed inset-0 z-50">
      {/* Overlay */}
      <div
        className={closing ? 'overlay-exit' : 'overlay-enter'}
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }}
        onClick={handleClose}
      />
      {/* Drawer panel */}
      <div
        className={`absolute top-0 left-0 bottom-0 w-72 bg-gray-900 flex flex-col ${closing ? 'drawer-exit' : 'drawer-enter'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-gray-800">
          <Logo />
          <button onClick={handleClose} className="p-1 text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        {/* Nav items */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={handleClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3.5 text-base font-medium transition-colors ${
                  isActive
                    ? 'text-white bg-gray-800 border-l-4 border-brand-red'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50 border-l-4 border-transparent'
                }`
              }
            >
              <Icon size={22} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-5 border-t border-gray-800">
          <div className="text-xs text-gray-500">GJ Parts and More, Inc.</div>
          <div className="text-xs text-gray-600">Hialeah, FL</div>
        </div>
      </div>
    </div>
  );
}
