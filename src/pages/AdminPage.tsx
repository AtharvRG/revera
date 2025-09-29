// src/pages/AdminPage.tsx (Final Fix)

import { useAdminStore } from '../state/adminStore';
import { CreateMarketForm } from '../components/CreateMarketForm';
import { AdminMarketList } from '../components/AdminMarketList';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function AdminPage() {
  const { isAdmin } = useAdminStore();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAdmin) {
        navigate('/');
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [isAdmin, navigate]);

  if (!isAdmin) {
    return null;
  }

  return (
    // Add a wrapper with pointer-events-auto
    <div className="pointer-events-auto">
      <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
      <p className="text-slate-400 mb-8">
        Create, manage, and resolve prediction markets.
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CreateMarketForm />
        <AdminMarketList />
      </div>
    </div>
  );
}