// src/components/AnimatedConnectButton.tsx

import { useWallet, ConnectButton } from '@suiet/wallet-kit';

// A helper to shorten the address
const truncateAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

export function AnimatedConnectButton() {
  const { account, status } = useWallet();

  // If the wallet is connected, we show a styled version of the official ConnectButton,
  // which handles disconnects and shows the balance.
  if (status === 'connected' && account) {
    return <ConnectButton />;
  }

  // If disconnected, we render our custom animated button.
  // We also render the real ConnectButton invisibly behind it to trigger the modal.
  return (
    <div className="relative">
      {/* This is the real button, made invisible but still clickable */}
      <div className="absolute inset-0 opacity-0 z-20">
        <ConnectButton />
      </div>
      
      {/* This is our visible, animated button */}
      <button className="animated-button">
        <svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
        </svg>
        <span className="text">Connect Wallet</span>
        <span className="circle"></span>
        <svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
        </svg>
      </button>
    </div>
  );
}