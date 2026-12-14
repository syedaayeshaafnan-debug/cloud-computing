import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_DELIVERY_THRESHOLD } from '../data/products';
import { formatINR } from '../utils/whatsapp';
import { ProductMedia } from './ProductMedia';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    deliveryFee,
    total,
    amountToFreeDelivery,
    isBagOpen,
    setIsBagOpen,
    updateQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  if (!isBagOpen) return null;

  const progressPct = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Sip Spark Bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close bag overlay"
        onClick={() => setIsBagOpen(false)}
        className="fixed inset-0 bg-zinc-900/35 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-zinc-200 shadow-xl">
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#A93D6B]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-zinc-900">
              Your Bag <span className="text-sm font-sans font-normal text-zinc-500 tabular-nums">({cartCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsBagOpen(false)}
            aria-label="Close bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free delivery meter */}
        <div className="px-6 py-3.5 bg-[#FDF5F8] border-b border-[#F9D5E5]">
          <p className="text-xs font-medium text-zinc-700 mb-2">
            {amountToFreeDelivery === 0 && subtotal > 0 ? (
              <span>Complimentary chilled delivery unlocked.</span>
            ) : (
              <span>
                Add{' '}
                <strong className="tabular-nums text-zinc-900">
                  {formatINR(amountToFreeDelivery)}
                </strong>{' '}
                more for free chilled delivery.
              </span>
            )}
          </p>
          <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#A93D6B] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#FDEBF2] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-[#A93D6B]" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold text-zinc-900">
                  Your bag is currently empty
                </p>
                <p className="text-sm text-zinc-500 max-w-xs">
                  Explore our small-batch botanical sparklers and craft sodas to start an order.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                Browse Flavors
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 pb-5 border-b border-zinc-100 last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => navigate({ page: 'product', slug: item.slug })}
                  className="w-20 h-20 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0 cursor-pointer"
                  aria-label={`View ${item.name}`}
                >
                  <ProductMedia
                    imageUrl={item.imageUrl}
                    artworkVariant={item.artworkVariant}
                    alt={item.name}
                    title={item.name}
                  />
                </button>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-900 truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {item.packLabel} · {item.format}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-md transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-zinc-200 rounded-lg bg-zinc-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 inline-flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-zinc-900 tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 inline-flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-zinc-900 tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer totals */}
        {cart.length > 0 && (
          <div className="p-6 bg-zinc-50 border-t border-zinc-200 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-zinc-900">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Chilled Delivery</span>
                <span className="tabular-nums font-medium text-zinc-900">
                  {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-zinc-200 text-base font-semibold text-zinc-900">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'checkout' })}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors duration-150 cursor-pointer"
            >
              <span>Proceed to WhatsApp Order</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
