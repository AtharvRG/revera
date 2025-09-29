// src/components/PortfolioList.tsx (The Final Diagnostic Version)

import { useEffect, useState } from 'react';
import { useWallet } from '@suiet/wallet-kit';
import { suiClient } from '../sui';
import { AnimatePresence } from 'framer-motion';
import { PACKAGE_ID } from '../config';
import { PortfolioCard } from './PortfolioCard';

type UserBet = {
  amount: string;
  is_yes_bet: boolean;
};

export function PortfolioList() {
  const { account } = useWallet();
  const [portfolioMarkets, setPortfolioMarkets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!account) {
      setIsLoading(false);
      return;
    }

    const fetchPortfolio = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const allMarketsRes = await suiClient.queryTransactionBlocks({
          filter: { MoveFunction: { package: PACKAGE_ID, module: 'revera', function: 'create_market' } },
          limit: 100, order: 'descending', options: { showObjectChanges: true },
        });
        const allMarketIds = [...new Set(allMarketsRes.data.flatMap(tx => tx.objectChanges ?? []).filter((c: any) => c.type === 'created' && c.objectType.includes('::revera::Market')).map((c: any) => c.objectId))];
        
        if (allMarketIds.length === 0) {
          setPortfolioMarkets([]);
          setIsLoading(false);
          return;
        }

        const marketObjects = await suiClient.multiGetObjects({ ids: allMarketIds, options: { showContent: true } });
        const allMarkets = marketObjects.filter(obj => obj.data).map(obj => obj.data!.content!.fields);

        const userPortfolio = [];
        for (const market of allMarkets) {
          if (market && market.bettors && market.bettors.fields && market.bettors.fields.id) {
            try {
              const betObject = await suiClient.getDynamicFieldObject({
                parentId: market.bettors.fields.id.id,
                name: {
                  type: 'address',
                  value: account.address,
                },
              });

              if (betObject.data) {
                const userBet = betObject.data.content!.fields.value.fields as UserBet;
                userPortfolio.push({ ...market, userBet });
              }
            } catch (e) {
              // THIS IS THE CRITICAL LOG. IT WILL SHOW US THE HIDDEN ERROR.
              console.error(`Failed to get dynamic field for market ${market.id.id}:`, e);
            }
          }
        }
        setPortfolioMarkets(userPortfolio);
      } catch (err) {
        console.error('A critical error occurred while fetching the portfolio:', err);
        setError('Failed to fetch your portfolio.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPortfolio();
  }, [account, refreshKey]);

  if (!account) return <p className="text-slate-500">Please connect your wallet to view your portfolio.</p>;
  if (isLoading) return <p className="text-slate-400">Loading your portfolio...</p>;
  if (error) return <p className="text-red-400">{error}</p>;

  const filteredMarkets = portfolioMarkets.filter(m => 
    activeTab === 'active' ? !m.is_resolved : m.is_resolved
  );

  return (
    <div>
      <div className="flex border-b border-slate-700 mb-6">
        <button onClick={() => setActiveTab('active')} className={`px-4 py-2 font-medium ${activeTab === 'active' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400'}`}>Active Bets</button>
        <button onClick={() => setActiveTab('history')} className={`px-4 py-2 font-medium ${activeTab === 'history' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400'}`}>History</button>
      </div>

      {filteredMarkets.length === 0 ? (
        <p className="text-slate-500">You have no bets in this category.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredMarkets.map(market => (
              <PortfolioCard key={market.id.id} market={market} onClaimSuccess={() => setRefreshKey(k => k + 1)} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}