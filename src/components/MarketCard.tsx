// src/components/MarketCard.tsx (Final Version with Timer)

import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown'; // 1. Import the hook

type MarketFields = {
  id: { id: string };
  question: string;
  yes_pool: string;
  no_pool: string;
  is_resolved: boolean;
  winner_is_yes: boolean;
  bettors: { id: { id: string }; size: string; };
  end_timestamp_ms: string; // The timestamp is a string from the API
};

const formatPool = (pool: string) => (parseInt(pool) / 1_000_000_000).toFixed(2);

export function MarketCard({ market, onClick }: { market: MarketFields, onClick: () => void }) {
  const totalBettors = market.bettors.size;
  const totalPool = parseInt(market.yes_pool) + parseInt(market.no_pool);
  
  // 2. Use the countdown hook with the market's end time
  const countdown = useCountdown(parseInt(market.end_timestamp_ms));

  return (
    <div onClick={onClick}>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="bg-slate-800/40 backdrop-blur-md p-6 rounded-xl border border-slate-700 space-y-4 hover:border-cyan-500 transition-colors cursor-pointer"
      >
        <p className="text-slate-200 text-lg font-semibold">{market.question}</p>
        
        <div className="flex justify-between items-center text-center pt-2">
          <div className="flex-1"><div className="text-sm text-green-400">YES Pool</div><div className="text-2xl font-bold text-white">{formatPool(market.yes_pool)} SUI</div></div>
          <div className="w-px h-10 bg-slate-700" />
          <div className="flex-1"><div className="text-sm text-red-400">NO Pool</div><div className="text-2xl font-bold text-white">{formatPool(market.no_pool)} SUI</div></div>
        </div>

        <div className="flex justify-between items-center text-sm text-slate-400 pt-4 border-t border-slate-700">
          <span>{totalBettors} Bettors</span>
          <span>Total Pot: {formatPool(totalPool.toString())} SUI</span>
          
          {/* 3. Display the countdown or the resolved status */}
          {market.is_resolved ? (
            <span className={`font-bold ${market.winner_is_yes ? 'text-green-400' : 'text-red-400'}`}>
              Resolved: {market.winner_is_yes ? 'YES' : 'NO'}
            </span>
          ) : (
            <span className={`font-bold ${countdown.isExpired ? 'text-yellow-400' : 'text-cyan-400'}`}>
              {countdown.formatted}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}