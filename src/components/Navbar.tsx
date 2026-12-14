import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageRoute } from '../types/sipSpark';

const NAV_ITEMS: { label: string; route: PageRoute; matchPages: string[] }[] = [
  { label: 'Home', route: { page: 'home' }, matchPages: ['home'] },
  { label: 'Shop', route: { page: 'shop' }, matchPages: ['shop', 'product'] },
  { label: 'Our Story', route: { page: 'story' }, matchPages: ['story'] },
  { label: 'Wholesale', route: { page: 'wholesale' }, matchPages: ['wholesale'] },
  { label: 'Contact', route: { page: 'contact' }, matchPages: ['contact'] },
];

export function Navbar() {
  const { route, navigate, cartCount, setIsBagOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigate({ page: 'home' });
            setMobileMenuOpen(false);
          }}
          className="font-display text-2xl font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A93D6B] rounded-sm"
        >
          Sip Spark
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchPages.includes(route.page);
            return (
              <a
                key={item.label}
                href={`#/${item.route.page === 'home' ? '' : item.route.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.route);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A93D6B] rounded-sm ${
                  isActive
                    ? 'text-zinc-900 font-semibold'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#E58CB2]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-900 bg-[#FDEBF2] hover:bg-[#F9D5E5] border border-[#F3B7D0] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A93D6B]"
          >
            <ShoppingBag className="w-4 h-4 text-[#A93D6B]" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-zinc-200 bg-white px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchPages.includes(route.page);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  navigate(item.route);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FDEBF2] text-zinc-900 font-semibold'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
