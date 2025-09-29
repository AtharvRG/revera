// src/components/PortfolioCard.tsx

import { motion } from 'framer-motion';
import { useWallet } from '@suiet/wallet-kit';
import { TransactionBlock } from '@mysten/sui.js/transactions';
import { PACKAGE_ID } from '../config';
import toast from 'react-hot-toast';
import { useState } from 'react';

const formatPool = (pool: string) => (parseInt(pool) / 1_000_000_000).toFixed(2);

export function PortfolioCard({ market, onClaimSuccess }: { market: any, onClaimSuccess: () => void }) {
  const { signAndExecuteTransactionBlock } = useWallet();
  const [isClaiming, setIsClaiming] = useState(false);

  const handleClaim = async () => {
    if (!signAndExecuteTransactionBlock) return;
    setIsClaiming(true);
    const txb = new TransactionBlock();
    txb.moveCall({
      target: `${PACKAGE_ID}::revera::claim_winnings`,
      arguments: [txb.object(market.id.id)],
    });

    try {
      await signAndExecuteTransactionBlock({ transactionBlock: txb });
      toast.success('Winnings claimed successfully!');
      onClaimSuccess(); // This will trigger a refresh on the portfolio page
    } catch (error) {
      toast.error(`Error claiming winnings: ${(error as Error).message}`);
    } finally {
      setIsClaiming(false);
    }
  };

  const didUserWin = market.is_resolved && market.userBet.is_yes_bet === market.winner_is_yes;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-800/40 backdrop-blur-md p-6 rounded-xl border border-slate-700 space-y-4"
    >
      <p className="text-slate-200 text-lg font-semibold">{market.question}</p>
      
      <div className="text-sm text-slate-400 pt-4 border-t border-slate-700">
        <p>Your Bet: <span className="font-bold text-white">{formatPool(market.userBet.amount)} SUI</span> on <span className={market.userBet.is_yes_bet ? 'text-green-400' : 'text-red-400'}>{market.userBet.is_yes_bet ? 'YES' : 'NO'}</span></p>
      </div>

      {market.is_resolved && (
        <div className="flex justify-between items-center">
          {didUserWin ? (
            <span className="font-bold text-green-400">You Won!</span>
          ) : (
            <span className="font-bold text-red-400">You Lost.</span>
          )}

          {didUserWin && !market.userBet.has_claimed && (
            <button onClick={handleClaim} disabled={isClaiming} className="bg-cyan-600 text-sm text-white px-3 py-1 rounded hover:bg-cyan-500 disabled:bg-slate-600">
              {isClaiming ? 'Claiming...' : 'Claim Winnings'}
            </button>
          )}

          {didUserWin && market.userBet.has_claimed && (
            <span className="text-sm text-slate-500">Already Claimed</span>
          )}
        </div>
      )}
    </motion.div>
  );
}