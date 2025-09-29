// src/components/BettingModal.tsx (Updated for Toasts)

import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { Fragment, useState } from 'react';
import { useWallet } from '@suiet/wallet-kit';
import { TransactionBlock } from '@mysten/sui.js/transactions';
import type { SuiTransactionBlockResponse } from '@mysten/sui.js/client';
import { PACKAGE_ID } from '../config';
import toast from 'react-hot-toast';

type MarketFields = {
  id: { id: string };
  question: string;
  yes_pool: string;
  no_pool: string;
  is_resolved: boolean;
  winner_is_yes: boolean;
  bettors: { id: { id: string }; size: string; };
};

const formatPool = (pool: string) => (parseInt(pool) / 1_000_000_000).toFixed(2);

export function BettingModal({ market, isOpen, closeModal }: { market: MarketFields | null, isOpen: boolean, closeModal: () => void }) {
  const wallet = useWallet();
  const [betAmount, setBetAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState<'yes' | 'no' | false>(false);

  const handlePlaceBet = async (isYesBet: boolean) => {
    if (!wallet.connected || !betAmount || !market || !wallet.signAndExecuteTransactionBlock) return;

    const amountInMist = parseFloat(betAmount) * 1_000_000_000;
    if (isNaN(amountInMist) || amountInMist <= 0) {
      toast.error('Please enter a valid bet amount.');
      return;
    }

    setIsSubmitting(isYesBet ? 'yes' : 'no');
    const txb = new TransactionBlock();
    const [coin] = txb.splitCoins(txb.gas, [txb.pure(amountInMist)]);
    txb.moveCall({
      target: `${PACKAGE_ID}::revera::place_bet`,
      arguments: [txb.object(market.id.id), coin, txb.pure(isYesBet)],
    });

    try {
      const result: SuiTransactionBlockResponse = await wallet.signAndExecuteTransactionBlock({ transactionBlock: txb });
      toast.success('Bet placed successfully!');
      console.log('Bet placed successfully!', result);
      setBetAmount('');
      closeModal();
    } catch (error) {
      const errorMessage = (error as Error)?.message || 'An unknown error occurred.';
      toast.error(`Error: ${errorMessage}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!market) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeModal}>
        <TransitionChild as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        </TransitionChild>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
              <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 p-6 text-left align-middle shadow-xl transition-all">
                <DialogTitle as="h3" className="text-lg font-medium leading-6 text-white">{market.question}</DialogTitle>
                <div className="mt-4 flex justify-between items-center text-center">
                  <div className="flex-1"><div className="text-sm text-green-400">YES Pool</div><div className="text-3xl font-bold text-white">{formatPool(market.yes_pool)} SUI</div></div>
                  <div className="w-px h-12 bg-slate-600" />
                  <div className="flex-1"><div className="text-sm text-red-400">NO Pool</div><div className="text-3xl font-bold text-white">{formatPool(market.no_pool)} SUI</div></div>
                </div>
                <div className="mt-6">
                  <label htmlFor="bet-amount" className="block text-sm font-medium text-slate-300 mb-2">Your Bet Amount</label>
                  <input type="number" id="bet-amount" value={betAmount} onChange={(e) => setBetAmount(e.target.value)} placeholder="0.0 SUI" className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300" disabled={!wallet.connected || market.is_resolved} />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <button onClick={() => handlePlaceBet(true)} disabled={!wallet.connected || isSubmitting || market.is_resolved} className="bg-green-600 hover:bg-green-500 disabled:bg-slate-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center">{isSubmitting === 'yes' ? 'Submitting...' : 'Bet YES'}</button>
                  <button onClick={() => handlePlaceBet(false)} disabled={!wallet.connected || isSubmitting || market.is_resolved} className="bg-red-600 hover:bg-red-500 disabled:bg-slate-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center">{isSubmitting === 'no' ? 'Submitting...' : 'Bet NO'}</button>
                </div>
                {!wallet.connected && <p className="text-center text-sm text-yellow-400 mt-4">Please connect your wallet to place a bet.</p>}
                {market.is_resolved && <p className="text-center text-lg font-bold text-yellow-400 mt-4">This market has been resolved.</p>}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}