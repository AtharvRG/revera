// src/pages/MarketsPage.tsx (Final Fix)

import { useState } from 'react';
import { MarketList } from '../components/MarketList';
import { BettingModal } from '../components/BettingModal';

export function MarketsPage() {
  const [selectedMarket, setSelectedMarket] = useState<any | null>(null);
  const openModal = (market: any) => setSelectedMarket(market);
  const closeModal = () => setSelectedMarket(null);

  return (
    // Add a wrapper with pointer-events-auto
    <div className="pointer-events-auto">
      <h1 className="text-4xl font-bold text-white mb-2">Explore Markets</h1>
      <p className="text-slate-400 mb-8">
        Place your bets on the future of open source. Click on a market for more details.
      </p>
      <MarketList onMarketClick={openModal} />
      <BettingModal isOpen={!!selectedMarket} closeModal={closeModal} market={selectedMarket} />
    </div>
  );
}