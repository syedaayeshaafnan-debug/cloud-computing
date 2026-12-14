import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PaletteMode, useStore } from '../context/StoreContext';
import {
  GLASS_CARAFE_POUR_IMAGE,
  GLASS_STEMWARE_IMAGE,
  GLASS_TRIO_IMAGE,
  HERO_COLLECTION_IMAGE,
  PRODUCTS,
  STORY_CRAFT_IMAGE,
  TESTIMONIALS,
} from '../data/products';
import { OWNER_DISPLAY_PHONE, OWNER_WHATSAPP_NUMBER } from '../utils/whatsapp';

const PALETTE_OPTIONS: { id: PaletteMode; label: string }[] = [
  { id: 'blush-lavender-beige', label: 'Pink, Lavender & Beige' },
  { id: 'lavender-beige', label: 'Lavender & Beige' },
  { id: 'blush-grey', label: 'Baby Pink & Grey' },
];

export function HomePage() {
  const { navigate, paletteMode, setPaletteMode } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);

  const quickConciergeUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Sip Spark! I would like recommendations and assistance placing a beverage order.'
  )}`;

  return (
    <main>
      {/* Section 1: Storefront Split Hero */}
      <section
        className="border-b border-zinc-200"
        style={{
          background:
            'linear-gradient(180deg, var(--ss-hero-from) 0%, var(--ss-hero-via) 55%, var(--ss-hero-to) 100%)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <p
                className="text-xs font-medium tracking-wider uppercase"
                style={{ color: 'var(--ss-accent-ink)' }}
              >
                Small-Batch Sparkling Botanicals
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 leading-[1.12]">
                Crisp botanical sparkle, poured in crystal glass.
              </h1>

              <p className="text-base text-zinc-600 leading-relaxed max-w-md">
                Cold-pressed rose lychee, pastel lavender chamomile, and toasted
                vanilla fig tonic. Zero refined sugar, crafted in baby pink,
                lavender, and warm beige editions with direct WhatsApp ordering.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop' })}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#553D80] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4F9B]"
                >
                  <span>Shop All Flavors</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate({ page: 'story' })}
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-zinc-800 bg-white hover:bg-[#FAF7F2] border border-[#E8DCCB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Our Ingredients
                </button>
              </div>

              {/* Clean Segmented Palette Switcher */}
              <div className="pt-2 space-y-2">
                <p className="text-xs text-zinc-500">Palette Edition</p>
                <div
                  role="group"
                  aria-label="Choose storefront color palette"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/85 border border-zinc-200 rounded-lg"
                >
                  {PALETTE_OPTIONS.map((opt) => {
                    const active = paletteMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaletteMode(opt.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#EFE9F9] text-[#553D80] shadow-2xs'
                            : 'text-zinc-600 hover:text-zinc-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <img
                  src={HERO_COLLECTION_IMAGE}
                  alt="Sip Spark collection of baby pink matte cans and frosted glass botanical bottles on cool grey stone"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-column studio specs strip placed cleanly below the hero split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10 pt-8 border-t border-zinc-200/80">
            <div>
              <p className="text-sm font-semibold text-zinc-900 tabular-nums">0.0 g Refined Sugar</p>
              <p className="text-xs text-zinc-500 mt-0.5">Sweetened solely with whole fruit</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900 tabular-nums">38 – 52 kcal</p>
              <p className="text-xs text-zinc-500 mt-0.5">Per chilled 275ml / 330ml pour</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900">Direct WhatsApp Dispatch</p>
              <p className="text-xs text-zinc-500 mt-0.5">Instant confirmation from our owner</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900 tabular-nums">Free Delivery ₹1,200+</p>
              <p className="text-xs text-zinc-500 mt-0.5">Chilled doorstep fulfillment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Signature Collection (Baby Pink, Lavender & Beige Trio) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p
              className="text-xs font-medium tracking-wider uppercase"
              style={{ color: 'var(--ss-accent-ink)' }}
            >
              Signature Lineup
            </p>
            <h2 className="font-display text-3xl font-semibold text-zinc-900">
              Blush, Lavender & Beige Blends
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-[#6B4F9B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Full Collection ({PRODUCTS.length})</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 3: Glassware Pour Gallery + Craftsmanship + Reviews */}
      <section
        className="border-y border-zinc-200"
        style={{ backgroundColor: 'var(--ss-band-warm)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
          {/* Poured in Glassware Showcase */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p
                  className="text-xs font-medium tracking-wider uppercase"
                  style={{ color: 'var(--ss-accent-ink)' }}
                >
                  Glassware Serving Ritual
                </p>
                <h2 className="font-display text-3xl font-semibold text-zinc-900">
                  In the Glass: Coupe, Stemware & Highball
                </h2>
              </div>
              <p className="text-sm text-zinc-600 max-w-md">
                Formulated for crystal clarity and pinpoint bubbles—whether poured into
                a chilled coupe, fluted stemware, or heavy-cut rocks glass.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="aspect-[16/9] w-full bg-zinc-100">
                  <img
                    src={GLASS_TRIO_IMAGE}
                    alt="Three crystal glasses poured with baby pink, pastel lavender, and warm beige Sip Spark drinks on beige travertine"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900">
                      The Three-Color Glass Flight
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      Rose & Lychee Coupe · Lavender Chamomile Highball · Fig Vanilla Tonic
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ page: 'product', slug: 'blush-tasting-flight' })
                    }
                    className="px-4 py-2 text-xs font-semibold text-[#553D80] bg-[#EFE9F9] hover:bg-[#DFD3F2] border border-[#C8B5E8] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Shop Tasting Box
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden grid grid-cols-12 items-stretch">
                  <div className="col-span-5 min-h-[150px] bg-zinc-100">
                    <img
                      src={GLASS_STEMWARE_IMAGE}
                      alt="Two fluted stemmed glasses of lavender and baby pink botanical drinks on beige linen"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 p-5 flex flex-col justify-center space-y-1.5">
                    <p className="text-xs font-medium text-[#6B4F9B]">Fluted Stemware</p>
                    <h3 className="text-sm font-semibold text-zinc-900">
                      Lavender & Blush Ice Spheres
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Served over clear spheres at 4°C on warm beige linen.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden grid grid-cols-12 items-stretch">
                  <div className="col-span-5 min-h-[150px] bg-zinc-100">
                    <img
                      src={GLASS_CARAFE_POUR_IMAGE}
                      alt="Crystal bottle pouring sparkling lavender-blush drink into cut glass over ice"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 p-5 flex flex-col justify-center space-y-1.5">
                    <p className="text-xs font-medium text-[#A93D6B]">Cut Crystal Pour</p>
                    <h3 className="text-sm font-semibold text-zinc-900">
                      4.2 Volumes Pinpoint Fizz
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Retains brisk effervescence when poured over cubed ice.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulation & Craft Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pt-8 border-t border-zinc-200">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-zinc-200 bg-white">
                <img
                  src={STORY_CRAFT_IMAGE}
                  alt="Fresh pink grapefruit slices, elderflower blossoms, and rose petal hydrosol flasks on white marble"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p
                className="text-xs font-medium tracking-wider uppercase"
                style={{ color: 'var(--ss-accent-ink)' }}
              >
                Formulation & Craft
              </p>
              <h2 className="font-display text-3xl font-semibold text-zinc-900 leading-snug">
                Pressed fresh, never boiled or masked with syrup.
              </h2>
              <p className="text-base text-zinc-600 leading-relaxed">
                Heat pasteurization dulls delicate floral aromatics. Sip Spark blends
                cold-pressed pink grapefruit, Himalayan lavender, and steam-distilled
                damask rose into triple-filtered mineral water just before
                micro-carbonation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-200">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Clean Label Transparency
                  </h3>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    Every bottle lists real botanical percentages with zero artificial
                    dyes or synthetic sweeteners.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Direct Owner Fulfillment
                  </h3>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    Orders route straight to our WhatsApp order desk ({OWNER_DISPLAY_PHONE})
                    for same-day dispatch planning.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'wholesale' })}
                  className="px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-[#FDEBF2] hover:bg-[#F9D5E5] border border-[#F3B7D0] rounded-lg transition-colors cursor-pointer"
                >
                  Cafés & Bulk Events
                </button>
                <a
                  href={quickConciergeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-900 bg-white border border-zinc-200 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#6B4F9B]" aria-hidden="true" />
                  <span>Message Owner</span>
                </a>
              </div>
            </div>
          </div>

          {/* Adjacent Proof / Customer Notes */}
          <div className="pt-8 border-t border-zinc-200">
            <div className="mb-8">
              <p
                className="text-xs font-medium tracking-wider uppercase"
                style={{ color: 'var(--ss-accent-ink)' }}
              >
                Hosts & Stockists
              </p>
              <h2 className="font-display text-2xl font-semibold text-zinc-900 mt-1">
                Poured at cafés, studios, and dinner tables
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-zinc-100">
                    <p className="text-sm font-semibold text-zinc-900">{item.author}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {item.role} · {item.city}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
