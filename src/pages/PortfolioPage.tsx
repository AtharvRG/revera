// src/pages/PortfolioPage.tsx (Final Fix)

import { PortfolioList } from '../components/PortfolioList';

export function PortfolioPage() {
  return (
    // Add a wrapper with pointer-events-auto
    <div className="pointer-events-auto">
      <h1 className="text-4xl font-bold text-white mb-2">Your Portfolio</h1>
      <p className="text-slate-400 mb-8">
        Track your active bets and view your complete betting history.
      </p>
      <PortfolioList />
    </div>
  );
}