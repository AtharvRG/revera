// src/components/CreateMarketForm.tsx (Corrected)

import { useState } from 'react';
import { useWallet } from '@suiet/wallet-kit';
import { TransactionBlock } from '@mysten/sui.js/transactions';
import { motion } from 'framer-motion';
import { PACKAGE_ID, ADMIN_CAP_ID } from '../config';
import toast from 'react-hot-toast';

export function CreateMarketForm() {
  const wallet = useWallet();
  const [question, setQuestion] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateMarket = async () => {
    if (!wallet.connected || !question || !endDate || !wallet.signAndExecuteTransactionBlock) return;

    const endTimestampMs = new Date(endDate).getTime();
    if (isNaN(endTimestampMs) || endTimestampMs <= Date.now()) {
      toast.error('Please select a valid future date.');
      return;
    }

    setIsSubmitting(true);
    const txb = new TransactionBlock();
    
    txb.moveCall({
      target: `${PACKAGE_ID}::revera::create_market`,
      arguments: [
        txb.object(ADMIN_CAP_ID),
        txb.pure(Array.from(new TextEncoder().encode(question))),
        // THIS WAS THE MISSING ARGUMENT
        txb.pure(endTimestampMs.toString()), 
      ],
    });

    try {
      const result = await wallet.signAndExecuteTransactionBlock({ transactionBlock: txb });
      toast.success('Market created successfully!');
      console.log('Market created digest:', result.digest);
      setQuestion('');
      setEndDate('');
    } catch (error) {
      toast.error(`Error: ${(error as Error).message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-800/ ৫০ backdrop-blur-lg p-8 rounded-2xl border border-slate-700"
    >
      <h2 className="text-2xl font-semibold text-white mb-6">Create a New Market</h2>
      <div className="space-y-6">
        <div>
          <label htmlFor="question" className="block text-sm font-medium text-slate-300 mb-2">Market Question</label>
          <input
            type="text"
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder='e.g., "Will Sui repo reach 20k stars?"'
            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300"
          />
        </div>
        <div>
          <label htmlFor="end-date" className="block text-sm font-medium text-slate-300 mb-2">Market End Date</label>
          <input
            type="datetime-local"
            id="end-date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300"
          />
        </div>
      </div>
      <div className="mt-8">
        <button onClick={handleCreateMarket} disabled={!wallet.connected || isSubmitting || !question || !endDate} className="w-full bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center">
          {isSubmitting ? 'Creating...' : 'Create Market'}
        </button>
      </div>
    </motion.div>
  );
}