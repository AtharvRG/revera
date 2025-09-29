// src/App.tsx (Final Version)

import { WalletProvider } from '@suiet/wallet-kit';
import '@suiet/wallet-kit/style.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { MarketsPage } from './pages/MarketsPage';
import { PortfolioPage } from './pages/PortfolioPage';

// 1. Import the real component
import { AdminPage } from './pages/AdminPage';

const NotFoundPage = () => <div>404 - Page Not Found</div>;

function App() {
  return (
    <WalletProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="markets" element={<MarketsPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            
            {/* 2. Use the real component in the route */}
            <Route path="admin" element={<AdminPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </WalletProvider>
  );
}

export default App;