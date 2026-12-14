/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StoreProvider, useStore } from './context/StoreContext';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { StoryPage } from './pages/StoryPage';
import { WholesalePage } from './pages/WholesalePage';

function SipSparkShell() {
  const { route, toastMessage, dismissToast, setIsBagOpen } = useStore();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product':
        return <ProductDetailPage slug={route.slug} />;
      case 'story':
        return <StoryPage />;
      case 'wholesale':
        return <WholesalePage />;
      case 'contact':
        return <ContactPage />;
      case 'checkout':
        return <CheckoutPage />;
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col text-zinc-900 transition-colors duration-200"
      style={{ backgroundColor: 'var(--ss-canvas)' }}
    >
      <Navbar />
      <div className="flex-1">{renderPage()}</div>
      <Footer />
      <CartDrawer />

      {/* Subtle add-to-bag confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-zinc-900 text-white px-4 py-3 rounded-xl shadow-lg border border-zinc-800 max-w-sm"
        >
          <Check className="w-4 h-4 text-[#F3B7D0] shrink-0" aria-hidden="true" />
          <p className="text-xs font-medium leading-snug">{toastMessage}</p>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              setIsBagOpen(true);
            }}
            className="text-xs font-semibold text-[#F9D5E5] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Bag
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <SipSparkShell />
    </StoreProvider>
  );
}
