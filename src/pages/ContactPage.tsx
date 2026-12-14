import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { DELIVERY_ZONES } from '../data/products';
import {
  buildContactWhatsAppUrl,
  OWNER_DISPLAY_PHONE,
  OWNER_WHATSAPP_NUMBER,
} from '../utils/whatsapp';

const FAQS = [
  {
    q: 'How does WhatsApp ordering work?',
    a: 'Add your favorite flavors or tasting packs to your bag, fill in your delivery address at checkout, and click Send Order on WhatsApp. Your itemized receipt opens pre-filled in WhatsApp directly to our owner (+91 99639 53966) for immediate confirmation and UPI / card payment link or Cash on Delivery.',
  },
  {
    q: 'Do Sip Spark beverages contain artificial sweeteners or preservatives?',
    a: 'Never. Every bottle and matte can is formulated strictly with cold-pressed orchard fruit juices, steam-distilled botanical hydrosols, and triple-filtered mineral spring water.',
  },
  {
    q: 'How fast is delivery?',
    a: 'Metro orders placed before 2:00 PM are dispatched chilled the same afternoon. Outstation orders ship in insulated corrugated packs within 24 hours.',
  },
  {
    q: 'Can I customize a tasting box?',
    a: 'Yes — select any individual flavors in your bag or message us directly on WhatsApp with your preferred mix of bottles and cans.',
  },
  {
    q: 'Are Sip Spark beverages zero-proof and vegan?',
    a: 'Yes. All Sip Spark botanical sparklers and craft sodas are 0.0% ABV, vegan, gluten-free, and contain zero refined cane sugar.',
  },
  {
    q: 'How should I store unopened bottles and cans?',
    a: 'Store in a cool pantry away from direct sunlight for up to 12–14 months, and chill at 3°C–5°C for at least two hours prior to serving.',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Order Status / Tracking');
  const [message, setMessage] = useState('');
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const directChatUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Sip Spark! I have a question about an order.'
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg('Please enter your name and message before sending.');
      return;
    }
    setErrorMsg('');
    setReadyUrl(buildContactWhatsAppUrl({ name, phone, topic, message }));
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Brand Desk */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A93D6B]">
            Order Desk & Support
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900">
            Speak directly with Sip Spark.
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Every order, flavor question, and bulk inquiry is answered personally by
            our owner desk—never an automated bot.
          </p>

          <div className="bg-[#FDF5F8] border border-[#F9D5E5] rounded-xl p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A93D6B]">
                Owner WhatsApp Line
              </p>
              <p className="font-display text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
                {OWNER_DISPLAY_PHONE}
              </p>
            </div>
            <p className="text-xs text-zinc-600">
              Monday – Saturday · 9:00 AM – 8:00 PM IST
            </p>
            <a
              href={directChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat Directly on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Composer */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-zinc-900 mb-5">
            Send a Direct Note
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none focus:border-[#A93D6B]"
              >
                <option>Order Status / Tracking</option>
                <option>Custom Gift Box Request</option>
                <option>Ingredient & Allergen Question</option>
                <option>General Feedback</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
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
              className="px-6 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors cursor-pointer"
            >
              Compose WhatsApp Message
            </button>
          </form>

          {readyUrl && (
            <div className="mt-5 p-4 bg-zinc-50 border border-zinc-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-zinc-600">
                Your message is formatted and ready to open in WhatsApp.
              </p>
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-900 bg-[#FDEBF2] hover:bg-[#F9D5E5] border border-[#F3B7D0] rounded-lg whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#A93D6B]" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Dispatch & Delivery Zones */}
      <section className="pt-12 border-t border-zinc-200 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A93D6B]">
            Shipping & Dispatch
          </p>
          <h2 className="font-display text-2xl font-semibold text-zinc-900">
            Delivery Timelines & Packaging
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DELIVERY_ZONES.map((zone) => (
            <div
              key={zone.zone}
              className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 space-y-2"
            >
              <h3 className="text-base font-semibold text-zinc-900">{zone.zone}</h3>
              <p className="text-sm text-zinc-700">{zone.cities}</p>
              <p className="text-xs text-zinc-500 pt-1">
                {zone.window} · {zone.packaging}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="pt-12 border-t border-zinc-200 max-w-3xl">
        <h2 className="font-display text-2xl font-semibold text-zinc-900 mb-6">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-zinc-900 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
