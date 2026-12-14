import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PaletteMode, useStore } from '../context/StoreContext';
import { OWNER_DISPLAY_PHONE, OWNER_WHATSAPP_NUMBER } from '../utils/whatsapp';

const PALETTES: { id: PaletteMode; label: string }[] = [
  { id: 'blush-lavender-beige', label: 'Pink · Lavender · Beige' },
  { id: 'lavender-beige', label: 'Lavender & Beige' },
  { id: 'blush-grey', label: 'Baby Pink & Grey' },
];

export function Footer() {
  const { navigate, paletteMode, setPaletteMode } = useStore();

  const directWhatsAppUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Sip Spark! I would like to know more about your sparkling botanical beverages.'
  )}`;

  return (
    <footer
      className="border-t border-zinc-200 mt-20"
      style={{ backgroundColor: 'var(--ss-band-warm)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200">
          <div className="md:col-span-5 space-y-4">
            <span className="font-display text-2xl font-semibold text-zinc-900 block">
              Sip Spark
            </span>
            <p className="text-sm text-zinc-600 leading-relaxed max-w-sm">
              Small-batch sparkling botanical beverages crafted with cold-pressed orchard
              fruit, floral hydrosols, and triple-filtered mineral effervescence. Zero
              refined sugar.
            </p>
            <div className="pt-1">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-900 bg-[#EFE9F9] hover:bg-[#DFD3F2] border border-[#C8B5E8] rounded-lg transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 text-[#6B4F9B]" aria-hidden="true" />
                <span>WhatsApp Order Desk · {OWNER_DISPLAY_PHONE}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900">Explore</h3>
            <ul className="space-y-2.5 text-sm text-zinc-600">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'home' })}
                  className="hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop' })}
                  className="hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  Shop Beverages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'story' })}
                  className="hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  Our Story & Craft
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'wholesale' })}
                  className="hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  Wholesale & Events
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-zinc-900">Direct Ordering</h3>
            <ul className="space-y-2.5 text-sm text-zinc-600">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'checkout' })}
                  className="hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  WhatsApp Checkout
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  Contact & FAQs
                </button>
              </li>
              <li className="text-zinc-500">
                Free chilled delivery on orders ₹1,200+
              </li>
            </ul>

            <div className="pt-1 space-y-1.5">
              <p className="text-xs font-medium text-zinc-500">Palette Mood</p>
              <div className="flex flex-wrap gap-1.5">
                {PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaletteMode(p.id)}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                      paletteMode === p.id
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-white text-zinc-600 border-zinc-200 hover:text-zinc-900'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Sip Spark Beverages. Crafted in Small Batches.</p>
          <p>
            Owner Direct WhatsApp:{' '}
            <span className="tabular-nums text-zinc-700 font-medium">
              {OWNER_DISPLAY_PHONE}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
