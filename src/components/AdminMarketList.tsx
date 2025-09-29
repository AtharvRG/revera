// src/components/AdminMarketList.tsx (Updated for Toasts)

import { useEffect, useState } from 'react';
import { useWallet } from '@suiet/wallet-kit';
import { suiClient } from '../sui';
import { PACKAGE_ID, ADMIN_CAP_ID } from '../config';
import { TransactionBlock } from '@mysten/sui.js/transactions';
import toast from 'react-hot-toast';

export function AdminMarketList() {
  const { signAndExecuteTransactionBlock } = useWallet();
  const [markets, setMarkets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState<string | false>(false);

  const fetchMarkets = async () => {
    setIsLoading(true);
    try {
      const txes = await suiClient.queryTransactionBlocks({
        filter: { MoveFunction: { package: PACKAGE_ID, module: 'revera', function: 'create_market' } },
        limit: 100, order: 'descending', options: { showObjectChanges: true },
      });
      const marketIds = [...new Set(txes.data.flatMap(tx => tx.objectChanges ?? []).filter((c: any) => c.type === 'created' && c.objectType.includes('::revera::Market')).map((c: any) => c.objectId))];
      if (marketIds.length > 0) {
        const marketObjects = await suiClient.multiGetObjects({ ids: marketIds, options: { showContent: true } });
        setMarkets(marketObjects.filter(obj => obj.data).map(obj => obj.data!.content!.fields));
      } else {
        setMarkets([]);
      }
    } catch (err) { console.error('Error fetching markets:', err); }
    setIsLoading(false);
  };

  useEffect(() => { fetchMarkets(); }, []);

  const handleResolve = async (marketId: string, winnerIsYes: boolean) => {
    if (!signAndExecuteTransactionBlock) return;
    setIsSubmitting(marketId);
    const txb = new TransactionBlock();
    txb.moveCall({
      target: `${PACKAGE_ID}::revera::resolve_market`,
      arguments: [txb.object(ADMIN_CAP_ID), txb.object(marketId), txb.pure(winnerIsYes)],
    });

    try {
      await signAndExecuteTransactionBlock({ transactionBlock: txb });
      toast.success('Market resolved successfully!');
      fetchMarkets();
    } catch (error) {
      toast.error(`Error resolving market: ${(error as Error).message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <p>Loading markets...</p>;

  return (
    <div className="space-y-4 mt-8">
      <h2 className="text-2xl font-semibold text-white">Manage Markets</h2>
      {markets.length === 0 ? <p>No markets created yet.</p> : (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          {markets.map(market => (
            <div key={market.id.id} className="flex justify-between items-center p-3 border-b border-slate-600 last:border-b-0">
              <span className={market.is_resolved ? 'text-slate-500 line-through' : 'text-white'}>{market.question}</span>
              {market.is_resolved ? (
                <span className="font-bold text-green-400">Resolved</span>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => handleResolve(market.id.id, true)} disabled={!!isSubmitting} className="bg-green-600 text-sm text-white px-3 py-1 rounded hover:bg-green-500 disabled:bg-slate-600">Resolve YES</button>
                  <button onClick={() => handleResolve(market.id.id, false)} disabled={!!isSubmitting} className="bg-red-600 text-sm text-white px-3 py-1 rounded hover:bg-red-500 disabled:bg-slate-600">Resolve NO</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}