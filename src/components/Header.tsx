// src/components/Header.tsx (Upgraded)

import { ConnectButton } from '@suiet/wallet-kit';
import { NavLink } from 'react-router-dom';
import { useAdminStore } from '../state/adminStore';

export function Header() {
  // Read the isAdmin status from our global store
  const { isAdmin } = useAdminStore();

  // Define the style for an active link
  const activeLinkStyle = {
    color: '#22d3ee', // A bright cyan color
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-slate-900/50 backdrop-blur-sm z-50 border-b border-slate-800">
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-white tracking-wider">
          <span className="text-cyan-400">R</span>evera
        </NavLink>

        <nav className="hidden md:flex items-center gap-8 text-slate-300">
          <NavLink
            to="/markets"
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            className="hover:text-cyan-400 transition-colors"
          >
            Markets
          </NavLink>
          <NavLink
            to="/portfolio"
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            className="hover:text-cyan-400 transition-colors"
          >
            Portfolio
          </NavLink>
          
          {/* THE INVISIBLE ADMIN LINK */}
          {isAdmin && (
            <NavLink
              to="/admin"
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
              className="hover:text-cyan-400 transition-colors"
            >
              Admin
            </NavLink>
          )}
        </nav>

        <div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}