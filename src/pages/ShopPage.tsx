import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { ProductCategory } from '../types/sipSpark';

type FilterOption = 'All' | ProductCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const FILTER_TABS: FilterOption[] = [
  'All',
  'Botanical Sparklers',
  'Craft Sodas',
  'Tasting Packs',
];

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortNote.toLowerCase().includes(q) ||
        p.tastingNotes.some((n) => n.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.packOptions[0].price - b.packOptions[0].price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.packOptions[0].price - a.packOptions[0].price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-zinc-200 space-y-3">
        <p className="text-xs font-medium tracking-wider uppercase text-[#A93D6B]">
          Sip Spark Collection
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900">
            Shop All Beverages
          </h1>
          <p className="text-sm text-zinc-500">
            Single pours, 6-pack boxes, and 12-unit studio cases · Direct WhatsApp checkout
          </p>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter beverages by category"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-100 rounded-lg w-fit"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {tab === 'All' ? 'All Beverages' : tab}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rose, peach, yuzu..."
              aria-label="Search beverages"
              className="w-full sm:w-60 pl-9 pr-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#A93D6B]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort beverages"
            className="px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-700 focus:outline-none focus:border-[#A93D6B] cursor-pointer"
          >
            <option value="featured">Sort: Curated Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-zinc-50 border border-zinc-200 rounded-xl space-y-3">
          <p className="font-display text-xl font-semibold text-zinc-900">
            No matching blends found
          </p>
          <p className="text-sm text-zinc-500">
            Try clearing your search term or switching back to All Beverages.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-semibold text-zinc-900 bg-[#FDEBF2] border border-[#F3B7D0] rounded-lg hover:bg-[#F9D5E5] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
