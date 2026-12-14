import React, { useEffect, useState } from 'react';
import { ArrowLeft, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductMedia } from '../components/ProductMedia';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { PackSizeId } from '../types/sipSpark';
import { buildQuickProductWhatsAppUrl, formatINR } from '../utils/whatsapp';

export function ProductDetailPage({ slug }: { slug: string }) {
  const { navigate, addToCart, setIsBagOpen } = useStore();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const [selectedPackId, setSelectedPackId] = useState<PackSizeId>(
    product.packOptions[0].id
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedPackId(product.packOptions[0].id);
    setQuantity(1);
  }, [product.id, product.packOptions]);

  const activePack =
    product.packOptions.find((o) => o.id === selectedPackId) ||
    product.packOptions[0];

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const instantWhatsAppUrl = buildQuickProductWhatsAppUrl(
    product.name,
    activePack.label,
    quantity,
    activePack.price
  );

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-zinc-500">
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-[#A93D6B] font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Shop</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span className="text-zinc-900 font-medium">{product.name}</span>
      </nav>

      {/* Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sticky Studio Media */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F4F4F6] border border-zinc-200">
            <ProductMedia
              imageUrl={product.imageUrl}
              artworkVariant={product.artworkVariant}
              alt={`${product.name} — ${product.format}`}
              title={product.name}
              subtitle={product.format}
            />
          </div>
        </div>

        {/* Right Purchase Details */}
        <div className="lg:col-span-6 space-y-7">
          <div className="space-y-3 pb-6 border-b border-zinc-200">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.format}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A93D6B] font-medium">{product.availability}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="text-2xl font-semibold text-zinc-900 tabular-nums">
                {formatINR(activePack.price)}
              </span>
              <span className="text-sm text-zinc-500">
                for {activePack.unitsLabel}
              </span>
              {activePack.savingsNote && (
                <span className="text-xs font-medium text-[#A93D6B]">
                  · {activePack.savingsNote}
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed pt-1">
              {product.description}
            </p>
          </div>

          {/* Pack Size Selector */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Select Pack Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {product.packOptions.map((option) => {
                const selected = option.id === activePack.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedPackId(option.id)}
                    className={`p-3.5 text-left rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#FDF5F8] border-[#A93D6B] text-zinc-900'
                        : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <p className="text-sm font-semibold">{option.label}</p>
                    <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                      {option.unitsLabel} · {formatINR(option.price)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between border border-zinc-200 rounded-lg bg-zinc-50 px-1 h-12 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 inline-flex items-center justify-center text-zinc-700 hover:text-zinc-900 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold text-zinc-900 tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 inline-flex items-center justify-center text-zinc-700 hover:text-zinc-900 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, activePack.id, quantity);
                  setIsBagOpen(true);
                }}
                className="flex-1 h-12 inline-flex items-center justify-center gap-2 px-6 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors duration-150 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>
                  Add to Bag —{' '}
                  <span className="tabular-nums">
                    {formatINR(activePack.price * quantity)}
                  </span>
                </span>
              </button>
            </div>

            <a
              href={instantWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 text-sm font-semibold text-zinc-900 bg-[#FDEBF2] hover:bg-[#F9D5E5] border border-[#F3B7D0] rounded-lg transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4 text-[#A93D6B]" aria-hidden="true" />
              <span>Instant Buy on WhatsApp</span>
            </a>
          </div>

          {/* Tasting Notes, Sourcing, Pairings & Nutrition Table */}
          <div className="pt-6 border-t border-zinc-200 space-y-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Tasting Notes
              </h2>
              <p className="text-sm font-medium text-zinc-900 mt-1.5">
                {product.tastingNotes.join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-zinc-200">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Carbonation
                </h2>
                <p className="text-sm text-zinc-900 font-medium mt-1 tabular-nums">
                  {product.carbonationProfile}
                </p>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Storage & Shelf Life
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  {product.shelfLifeAndStorage}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Harvest & Origin
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mt-1.5">
                {product.originSourcing}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Ingredients
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mt-1.5">
                {product.ingredients}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Serving & Culinary Pairings
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mt-1.5">
                {product.servingSuggestion}
              </p>
              <ul className="mt-2.5 space-y-1 text-sm text-zinc-700">
                {product.foodPairings.map((pairing) => (
                  <li key={pairing}>· {pairing}</li>
                ))}
              </ul>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-zinc-900 mb-3">
                Nutritional Profile (Per Pour)
              </h2>
              <dl className="divide-y divide-zinc-200 text-sm">
                {product.nutrition.map((row) => (
                  <div
                    key={row.label}
                    className="py-2 flex items-center justify-between gap-4"
                  >
                    <dt className="text-zinc-600">{row.label}</dt>
                    <dd className="font-medium text-zinc-900 tabular-nums">
                      {row.perServing}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Related Beverages */}
      <section className="mt-20 pt-14 border-t border-zinc-200">
        <h2 className="font-display text-2xl font-semibold text-zinc-900 mb-8">
          Pair With Other Blends
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
