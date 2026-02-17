import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileNav from './MobileNav';
import MobileDrawer from './MobileDrawer';

export default function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="md:ml-64 flex flex-col min-h-screen">
        <Header onMenuOpen={() => setDrawerOpen(true)} />
        <main className="flex-1 pb-20 md:pb-6">
          <div className="px-4 md:px-6 py-6">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
