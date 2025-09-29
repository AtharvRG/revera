// src/components/BubbleConnectButton.tsx (The Final, Correct Version)

import { useEffect, useState } from 'react';
import { useWallet, ConnectButton } from '@suiet/wallet-kit';
import { suiClient } from '../sui'; // We need our own client to fetch the balance

// A helper to shorten the address
const truncateAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

export function BubbleConnectButton() {
  const { status, account, disconnect } = useWallet();
  // We will manage the balance in our own component state
  const [suiBalance, setSuiBalance] = useState<number | null>(null);

  // This effect will run whenever the user connects or disconnects
  useEffect(() => {
    // If the user is connected and we have their account info...
    if (account) {
      const fetchBalance = async () => {
        try {
          // ...use the suiClient to fetch their balance from the blockchain.
          const balanceResponse = await suiClient.getBalance({
            owner: account.address,
          });
          // Update our component's state with the new balance
          setSuiBalance(Number(balanceResponse.totalBalance));
        } catch (error) {
          console.error("Failed to fetch balance:", error);
          setSuiBalance(null);
        }
      };
      fetchBalance();
    } else {
      // If the user disconnects, clear the balance
      setSuiBalance(null);
    }
  }, [account]); // The dependency array ensures this runs when `account` changes

  // If the wallet is connected, show our custom-styled pill with the fetched balance.
  if (status === 'connected' && account) {
    return (
      <div className="flex items-center gap-2 rounded-full bg-slate-900/50 border border-slate-700 px-2 py-1.5">
        <span className="pl-2 font-mono text-sm text-slate-300">
          {/* Display the balance from our state, formatted to 3 decimal places */}
          {(suiBalance ? suiBalance / 1_000_000_000 : 0).toFixed(3)} SUI
        </span>
        <button 
          onClick={() => disconnect()}
          className="rounded-full bg-slate-700 px-3 py-1 text-sm font-semibold text-white hover:bg-red-600 transition-colors"
          title="Disconnect Wallet"
        >
          {truncateAddress(account.address)}
        </button>
      </div>
    );
  }

  // If disconnected, show our stylish bubble button.
  return (
    <div className="relative group">
      <div className="absolute inset-0 opacity-0 z-20 cursor-pointer">
        <ConnectButton />
      </div>
      <button className="relative cursor-pointer text-white overflow-hidden h-12 w-48 rounded-full bg-slate-800 p-2 flex justify-center items-center font-bold border border-slate-700">
        <div className="absolute right-32 -top-4 group-hover:top-1 group-hover:right-2 z-10 w-40 h-40 rounded-full group-hover:scale-150 duration-500 bg-cyan-900"></div>
        <div className="absolute right-2 -top-4 group-hover:top-1 group-hover:right-2 z-10 w-32 h-32 rounded-full group-hover:scale-150 duration-500 bg-cyan-800"></div>
        <div className="absolute -right-12 top-4 group-hover:top-1 group-hover:right-2 z-10 w-24 h-24 rounded-full group-hover:scale-150 duration-500 bg-cyan-700"></div>
        <div className="absolute right-20 -top-4 group-hover:top-1 group-hover:right-2 z-10 w-16 h-16 rounded-full group-hover:scale-150 duration-500 bg-cyan-600"></div>
        <p className="z-10">Connect Wallet</p>
      </button>
    </div>
  );
}