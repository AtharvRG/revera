// src/components/Layout.tsx (Final Version with Differentiated Backgrounds)

import { Outlet, useLocation } from 'react-router-dom';
import { AdminStatusChecker } from './AdminStatusChecker';
import { Toaster } from 'react-hot-toast';
import PillNav from './PillNav';
import { useAdminStore } from '../state/adminStore';
import reveraLogo from '../assets/revera-logo.svg';
import GridDistortion from './GridDistortion';
// 1. Import our new interior background image
import interiorBackgroundImage from '../assets/background.jpg';

export function Layout() {
  const { isAdmin } = useAdminStore();
  const location = useLocation();

  const navItems = [
    { label: 'Markets', href: '/markets' },
    { label: 'Portfolio', href: '/portfolio' },
  ];

  if (isAdmin) {
    navItems.push({ label: 'Admin', href: '/admin' });
  }

  // Check if the current page is one of the interior pages
  const isInteriorPage = ['/markets', '/portfolio', '/admin'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <Toaster /* ... */ />
      <AdminStatusChecker />
      
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4">
        <PillNav
          logo={reveraLogo}
          logoAlt="Revera Logo"
          items={navItems}
          activeHref={location.pathname}
          baseColor="#0f172a"
          pillColor="#1e293b"
          hoveredPillTextColor="#22d3ee"
          pillTextColor="#e2e8f0"
        />
      </header>
      
      {/* 2. Conditionally render the correct background */}
      {isInteriorPage && (
        <div className="absolute top-0 left-0 w-full h-full z-0 opacity-20">
          <GridDistortion
            imageSrc={interiorBackgroundImage} // Use the new image here
            strength={0.2}
            mouse={0.1}
          />
        </div>
      )}
      
      <div className="relative z-10">
        <main className="container mx-auto px-4 pt-28 pb-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
}