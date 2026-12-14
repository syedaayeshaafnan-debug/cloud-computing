import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  BOTANICAL_SOURCING_DIRECTORY,
  BRAND_PALETTE_SWATCHES,
  GLASS_CARAFE_POUR_IMAGE,
  GLASS_STEMWARE_IMAGE,
  GLASS_TRIO_IMAGE,
  PACKAGING_METRICS,
  STORY_CRAFT_IMAGE,
} from '../data/products';

const CRAFT_PILLARS = [
  {
    index: '01.',
    title: 'Steam-Distilled Florals',
    detail:
      'We partner with small-scale copper alembic distillers to capture pure damask rose hydrosol, Himalayan lavender, and whole elderflower blossom essence without synthetic fragrance oils.',
  },
  {
    index: '02.',
    title: 'Cold-Pressed Orchard Juice',
    detail:
      'Ruby pink grapefruit, white peach, black fig, and whole lychee are cold-pressed below 8°C to preserve bright aromatics and delicate blush, lavender, and beige hues.',
  },
  {
    index: '03.',
    title: 'Fine-Pinpoint Carbonation',
    detail:
      'Triple-filtered mineral spring water is chilled near freezing before carbonation, locking in persistent champagne-fine effervescence that holds inside crystal glassware.',
  },
  {
    index: '04.',
    title: 'Zero Refined Sugar',
    detail:
      'Balanced strictly with real fruit sugars and trace floral nectar, keeping every pour crisp, dry, and between 38 and 52 kilocalories.',
  },
];

export function StoryPage() {
  const { navigate } = useStore();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-14 border-b border-zinc-200">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs font-medium tracking-wider uppercase text-[#6B4F9B]">
            Our Craft & Philosophy
          </p>
          <h1 className="font-display text-4xl font-semibold text-zinc-900 leading-tight">
            Built for people who read the ingredient label first.
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed">
            Sip Spark began with a simple frustration: adult non-alcoholic drinks
            were either overly sweet syrups or flat flavored water. We formulated a
            sparkling beverage range anchored in real botanical hydrosols, crystal-clear
            glass pours, and a calm palette of baby pink, lavender, beige, white, and
            cool grey.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#553D80] rounded-lg transition-colors cursor-pointer"
            >
              <span>Taste the Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
            <img
              src={STORY_CRAFT_IMAGE}
              alt="Sip Spark botanical infusion laboratory with pink grapefruit, elderflower, and rose hydrosol"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Four Formulation Standards */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A93D6B]">
            Four Formulation Standards
          </p>
          <h2 className="font-display text-3xl font-semibold text-zinc-900">
            How every batch is balanced
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CRAFT_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-[#FAF7F2] border border-[#E8DCCB] rounded-xl p-7 space-y-2.5"
            >
              <span className="text-xs font-semibold text-[#6B4F9B] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="text-lg font-semibold text-zinc-900">{pillar.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Color & Glassware Study */}
      <section className="space-y-8 pt-4 border-t border-zinc-200">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-wider uppercase text-[#6B4F9B]">
            Aesthetic & Glassware Study
          </p>
          <h2 className="font-display text-3xl font-semibold text-zinc-900">
            Natural botanical hues in crystal glassware
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {BRAND_PALETTE_SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-2.5"
            >
              <div
                className="h-14 w-full rounded-lg border border-zinc-200"
                style={{ backgroundColor: swatch.hex }}
              />
              <div>
                <p className="text-sm font-semibold text-zinc-900">{swatch.name}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{swatch.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
            <div className="aspect-[4/3] w-full bg-zinc-100">
              <img
                src={GLASS_STEMWARE_IMAGE}
                alt="Fluted crystal stemmed glasses filled with lavender and blush botanical sparklers on beige linen"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-zinc-900">
                Stemmed Botanical Service
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Lavender chamomile and damask rose served chilled over clear ice spheres.
              </p>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
            <div className="aspect-[4/3] w-full bg-zinc-100">
              <img
                src={GLASS_CARAFE_POUR_IMAGE}
                alt="Glass bottle pouring sparkling lavender-rose beverage into a cut crystal rocks glass"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-zinc-900">
                Cut Crystal Rocks Pour
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                High-pressure micro-bubbles stay lively across clear ice cubes on travertine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Botanical Sourcing Directory */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A93D6B]">
            Origin & Extraction Ledger
          </p>
          <h2 className="font-display text-3xl font-semibold text-zinc-900">
            Where our botanicals come from
          </h2>
        </div>

        <div className="overflow-x-auto border border-zinc-200 rounded-xl bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#F7F4FC] text-xs uppercase tracking-wider text-zinc-600">
                <th className="py-3.5 px-5 font-semibold">Botanical / Fruit</th>
                <th className="py-3.5 px-5 font-semibold">Harvest Region</th>
                <th className="py-3.5 px-5 font-semibold">Extraction Method</th>
                <th className="py-3.5 px-5 font-semibold">Sensory Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {BOTANICAL_SOURCING_DIRECTORY.map((row) => (
                <tr key={row.botanical} className="hover:bg-[#FAF7F2] transition-colors">
                  <td className="py-4 px-5 font-semibold text-zinc-900">{row.botanical}</td>
                  <td className="py-4 px-5 text-zinc-600">{row.region}</td>
                  <td className="py-4 px-5 text-zinc-600">{row.method}</td>
                  <td className="py-4 px-5 text-zinc-600">{row.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Poured Serving Editorial Banner + Metrics */}
      <section className="space-y-8">
        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
          <img
            src={GLASS_TRIO_IMAGE}
            alt="Three crystal glasses poured with rose, lavender, and beige vanilla Sip Spark beverages on warm beige travertine"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-[#FAF7F2] border border-[#E8DCCB] rounded-xl p-6">
          {PACKAGING_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-zinc-500">{metric.label}</p>
              <p className="text-base font-semibold text-zinc-900 tabular-nums mt-1">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#EFE9F9] border border-[#DFD3F2] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-zinc-900">
            Stocking Sip Spark in your café or studio?
          </h2>
          <p className="text-sm text-zinc-700">
            We supply boutique bakeries, restaurants, design studios, and private
            celebrations with chilled case deliveries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'wholesale' })}
          className="px-6 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#553D80] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Wholesale & Events
        </button>
      </section>
    </main>
  );
}
