import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { ProductMedia } from '../components/ProductMedia';
import { useStore } from '../context/StoreContext';
import { CustomerOrderDetails } from '../types/sipSpark';
import {
  buildOrderWhatsAppPayload,
  formatINR,
  generateOrderId,
  OWNER_DISPLAY_PHONE,
} from '../utils/whatsapp';

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    deliveryFee,
    total,
    updateQuantity,
    clearCart,
    lastOrder,
    setLastOrder,
    navigate,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [deliverySlot, setDeliverySlot] =
    useState<CustomerOrderDetails['deliverySlot']>('Afternoon (1 PM - 5 PM)');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !pincode.trim()
    ) {
      setErrorMsg(
        'Please complete your full name, phone number, street address, city, and pincode.'
      );
      return;
    }

    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg('');

    const customer: CustomerOrderDetails = {
      fullName,
      phone,
      address,
      city,
      pincode,
      deliverySlot,
      notes,
    };

    const orderId = generateOrderId();
    const { formattedMessage, whatsappUrl } = buildOrderWhatsAppPayload(
      orderId,
      cart,
      subtotal,
      deliveryFee,
      total,
      customer
    );

    setLastOrder({
      orderId,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...cart],
      subtotal,
      deliveryFee,
      total,
      customer,
      whatsappUrl,
      formattedMessage,
    });

    clearCart();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCopyMessage = async () => {
    if (!lastOrder) return;
    try {
      await navigator.clipboard.writeText(lastOrder.formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  // Post-order confirmation view (when cart was just submitted)
  if (lastOrder && cart.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A93D6B]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Order Ready for WhatsApp Dispatch</span>
              </div>
              <h1 className="font-display text-3xl font-semibold text-zinc-900">
                Order #{lastOrder.orderId} Prepared
              </h1>
              <p className="text-sm text-zinc-500">
                Click below to send your itemized order directly to the Sip Spark owner
                ({OWNER_DISPLAY_PHONE}).
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-zinc-500">Total Payable</p>
              <p className="text-2xl font-semibold text-zinc-900 tabular-nums">
                {formatINR(lastOrder.total)}
              </p>
            </div>
          </div>

          {/* Primary WhatsApp Launch Box */}
          <div className="bg-[#FDF5F8] border border-[#F3B7D0] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-zinc-900">
                Send directly to Sip Spark on WhatsApp
              </p>
              <p className="text-xs text-zinc-600">
                Opens WhatsApp with your full order receipt pre-filled for{' '}
                <span className="tabular-nums font-medium">{OWNER_DISPLAY_PHONE}</span>.
              </p>
            </div>
            <a
              href={lastOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send Order on WhatsApp</span>
            </a>
          </div>

          {/* Formatted receipt preview + copy */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                WhatsApp Message Preview
              </h2>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-900 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#A93D6B]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Order Text</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl text-xs text-zinc-700 whitespace-pre-wrap font-sans leading-relaxed">
              {lastOrder.formattedMessage}
            </pre>
          </div>

          {/* Delivery & Items Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-200 text-sm">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                Delivery Destination
              </h3>
              <p className="font-medium text-zinc-900">{lastOrder.customer.fullName}</p>
              <p className="text-zinc-600 tabular-nums">{lastOrder.customer.phone}</p>
              <p className="text-zinc-600 mt-1">
                {lastOrder.customer.address}, {lastOrder.customer.city} –{' '}
                {lastOrder.customer.pincode}
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                Slot: {lastOrder.customer.deliverySlot}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                Items ({lastOrder.items.length})
              </h3>
              <ul className="space-y-1.5">
                {lastOrder.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-2 text-zinc-700">
                    <span>
                      {item.name} ({item.packLabel}) × {item.quantity}
                    </span>
                    <span className="tabular-nums font-medium text-zinc-900">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setLastOrder(null);
                navigate({ page: 'shop' });
              }}
              className="px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-[#FDEBF2] hover:bg-[#F9D5E5] border border-[#F3B7D0] rounded-lg transition-colors cursor-pointer"
            >
              Start Another Order
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="px-5 py-2.5 text-sm font-medium text-zinc-600 hover:text-zinc-900 cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Empty bag state
  if (cart.length === 0) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#FDEBF2] flex items-center justify-center">
          <ShoppingBag className="w-7 h-7 text-[#A93D6B]" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-zinc-900">
          Your bag is empty
        </h1>
        <p className="text-sm text-zinc-500 max-w-md mx-auto">
          Select your favorite sparkling botanical flavors in the shop before checking
          out via WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="px-6 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors cursor-pointer"
        >
          Explore Sip Spark Collection
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <button
        type="button"
        onClick={() => navigate({ page: 'shop' })}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Continue Shopping</span>
      </button>

      <div className="pb-6 border-b border-zinc-200 mb-8">
        <p className="text-xs font-medium tracking-wider uppercase text-[#A93D6B]">
          Direct Owner Checkout
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 mt-1">
          WhatsApp Order Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Delivery Details Form */}
        <form
          id="whatsapp-checkout-form"
          onSubmit={handlePlaceOrder}
          className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-zinc-900">
              Delivery Information
            </h2>
            <p className="text-xs text-zinc-500">
              Your details are formatted directly into your WhatsApp order message to{' '}
              <span className="tabular-nums font-medium">{OWNER_DISPLAY_PHONE}</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ananya Rao"
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Street Address / Apartment *
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House/Flat No, Building, Street"
              className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                City *
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Hyderabad"
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Pincode *
              </label>
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="500033"
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg tabular-nums focus:outline-none focus:border-[#A93D6B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Preferred Delivery Window
            </label>
            <select
              value={deliverySlot}
              onChange={(e) =>
                setDeliverySlot(e.target.value as CustomerOrderDetails['deliverySlot'])
              }
              className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none focus:border-[#A93D6B]"
            >
              <option value="Morning (9 AM - 1 PM)">Morning (9 AM - 1 PM)</option>
              <option value="Afternoon (1 PM - 5 PM)">Afternoon (1 PM - 5 PM)</option>
              <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Gift Note or Gate Instructions (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Leave with security, chilled gift card note..."
              className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Prepare & Send Order on WhatsApp</span>
          </button>
        </form>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-zinc-50 border border-zinc-200 rounded-2xl p-6 sm:p-7 space-y-5">
          <h2 className="font-display text-xl font-semibold text-zinc-900">
            Order Summary
          </h2>

          <div className="divide-y divide-zinc-200">
            {cart.map((item) => (
              <div key={item.key} className="py-4 flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-white border border-zinc-200 shrink-0">
                  <ProductMedia
                    imageUrl={item.imageUrl}
                    artworkVariant={item.artworkVariant}
                    alt={item.name}
                    title={item.name}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-zinc-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-500">{item.packLabel}</p>
                  <div className="inline-flex items-center gap-2 mt-1.5">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="w-6 h-6 rounded border border-zinc-300 bg-white inline-flex items-center justify-center text-zinc-700 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-6 h-6 rounded border border-zinc-300 bg-white inline-flex items-center justify-center text-zinc-700 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <span className="text-sm font-semibold text-zinc-900 tabular-nums">
                  {formatINR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-200 space-y-2 text-sm">
            <div className="flex justify-between text-zinc-600">
              <span>Subtotal</span>
              <span className="tabular-nums font-medium text-zinc-900">
                {formatINR(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-zinc-600">
              <span>Chilled Delivery</span>
              <span className="tabular-nums font-medium text-zinc-900">
                {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-zinc-200 text-base font-semibold text-zinc-900">
              <span>Total Payable</span>
              <span className="tabular-nums">{formatINR(total)}</span>
            </div>
          </div>

          <p className="text-xs text-zinc-500 leading-relaxed">
            Payment options (UPI, Card Link, or Cash on Delivery) are confirmed directly
            with our owner once your WhatsApp order is sent.
          </p>
        </aside>
      </div>
    </main>
  );
}
