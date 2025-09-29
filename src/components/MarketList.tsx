// src/components/MarketList.tsx (Final Polished Version)

import { useEffect, useMemo, useState } from 'react';
import { suiClient } from '../sui'; 
import { PACKAGE_ID } from '../config';
import { MarketCard } from './MarketCard';
import { AnimatePresence } from 'framer-motion';
import { Select } from './Select'; // 1. Import our new Select component
import { RefreshCw } from 'lucide-react'; // 2. Import the refresh icon
import { cn } from '../lib/utils';

type SortOptionValue = 'newest' | 'highest_pot' | 'ending_soon';
type SortOption = { value: SortOptionValue, label: string };

const sortOptions: SortOption[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'highest_pot', label: 'Highest Pot' },
  { value: 'ending_soon', label: 'Ending Soon' },
];

export function MarketList({ onMarketClick }: { onMarketClick: (market: any) => void }) {
  const [markets, setMarkets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sort, setSort] = useState<SortOption>(sortOptions[0]); // State now holds the full option object

  const fetchMarkets = async () => {
    // We only set loading on the initial fetch
    if (!isLoading) setIsRefreshing(true);
    setError(null);
    try {
      const txes = await suiClient.queryTransactionBlocks({
        filter: { MoveFunction: { package: PACKAGE_ID, module: 'revera', function: 'create_market' } },
        limit: 100, order: 'descending', options: { showObjectChanges: true, },
      });
      const marketIds = [...new Set(txes.data.flatMap(tx => tx.objectChanges ?? []).filter((c: any) => c.type === 'created' && c.objectType.includes('::revera::Market')).map((c: any) => c.objectId))];
      if (marketIds.length > 0) {
        const marketObjects = await suiClient.multiGetObjects({ ids: marketIds, options: { showContent: true } });
        setMarkets(marketObjects.filter(obj => obj.data).map(obj => obj.data!.content!.fields));
      } else {
        setMarkets([]);
      }
    } catch (err) {
      console.error('Error fetching markets:', err);
      setError('Failed to fetch markets. Please try refreshing.');
    } finally {
      setIsLoading(false);
      setTimeout(() => setIsRefreshing(false), 500); // Let the spin animation play for a bit
    }
  };

  useEffect(() => { fetchMarkets(); }, []);

  const sortedMarkets = useMemo(() => {
    return [...markets].sort((a, b) => {
      switch (sort.value) {
        case 'highest_pot':
          return (parseInt(b.yes_pool) + parseInt(b.no_pool)) - (parseInt(a.yes_pool) + parseInt(a.no_pool));
        case 'ending_soon':
          return parseInt(a.end_timestamp_ms) - parseInt(b.end_timestamp_ms);
        case 'newest':
        default:
          return 0;
      }
    });
  }, [markets, sort]);

  if (isLoading) return <div className="text-center text-slate-400 py-8">Loading markets...</div>;
  if (error) return <div className="text-center text-red-400 py-8">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white">All Markets</h2>
        <div className="flex items-center gap-4 z-10">
          {/* 3. Replace the old select with our new component */}
          <Select
            options={sortOptions}
            value={sort}
            onChange={setSort}
          />
          {/* 4. Replace the old button with our new icon button */}
          <button 
            onClick={fetchMarkets}
            disabled={isRefreshing}
            className="p-2 rounded-full text-slate-400 hover:bg-slate-800 hover:text-cyan-400 transition-colors disabled:cursor-not-allowed"
            title="Refresh Markets"
          >
            <RefreshCw className={cn("h-5 w-5", isRefreshing && "animate-spin")} />
          </button>
        </div>
      </div>
      {sortedMarkets.length === 0 ? (
        <p className="text-slate-500">No markets have been created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {sortedMarkets.map((market) => (
              <MarketCard key={market.id.id} market={market} onClick={() => onMarketClick(market)} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}