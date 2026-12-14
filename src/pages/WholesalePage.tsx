import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { WHOLESALE_COUNTER_IMAGE } from '../data/products';
import {
  buildWholesaleWhatsAppUrl,
  OWNER_DISPLAY_PHONE,
} from '../utils/whatsapp';

const EVENT_ESTIMATES = [
  { label: '50 Guests · Intimate Brunch', cases: '5 - 15', units: '96 pours' },
  { label: '150 Guests · Studio Launch', cases: '15 - 30', units: '288 pours' },
  { label: '300+ Guests · Wedding Reception', cases: '30 - 60', units: '540+ pours' },
];

export function WholesalePage() {
  const [businessName, setBusinessName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [inquiryType, setInquiryType] = useState('Café / Restaurant Stockist');
  const [estimatedCases, setEstimatedCases] = useState('5 - 15');
  const [preferredFlavors, setPreferredFlavors] = useState(
    'Mixed Assortment (All Signature Flavors)'
  );
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !contactName.trim() || !phone.trim() || !city.trim()) {
      setErrorMsg('Please enter business/event name, contact person, phone, and city.');
      return;
    }
    setErrorMsg('');
    const url = buildWholesaleWhatsAppUrl({
      businessName,
      contactName,
      phone,
      city,
      inquiryType,
      estimatedCases,
      preferredFlavors,
      eventDate,
      notes,
    });
    setGeneratedUrl(url);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left info column */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A93D6B]">
            Hospitality & Private Events
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 leading-tight">
            Serve Sip Spark at your café, studio, or wedding.
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Whether you need recurring weekly chilled cases for a bakery counter or
            custom blush welcome drinks for 300 wedding guests, wholesale inquiries
            connect directly with our founder on WhatsApp ({OWNER_DISPLAY_PHONE}).
          </p>

          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
            <img
              src={WHOLESALE_COUNTER_IMAGE}
              alt="Sip Spark baby pink cans and frosted glass bottles chilled on a cool grey terrazzo café counter"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 space-y-4">
            <h2 className="text-sm font-semibold text-zinc-900">
              Trade & Event Tiers
            </h2>
            <dl className="divide-y divide-zinc-200 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-600">Minimum Trade Order</dt>
                <dd className="font-medium text-zinc-900 tabular-nums">5 Cases (60 units)</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-600">Event Bulk Rate (15+ Cases)</dt>
                <dd className="font-medium text-zinc-900 tabular-nums">18% Off MRP</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-600">Café Partner Rate (30+ Cases)</dt>
                <dd className="font-medium text-zinc-900 tabular-nums">24% Off MRP</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-600">Chilled Turnaround</dt>
                <dd className="font-medium text-zinc-900">24 – 48 Hours</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Inquiry Builder Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Guest Estimator */}
          <div className="bg-[#FDF5F8] border border-[#F9D5E5] rounded-2xl p-6 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A93D6B]">
              Quick Event Volume Guide (Click to Pre-Fill)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {EVENT_ESTIMATES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setInquiryType('Wedding / Private Celebration');
                    setEstimatedCases(preset.cases);
                  }}
                  className="p-3 text-left bg-white hover:bg-[#FDEBF2] border border-[#F3B7D0] rounded-xl transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold text-zinc-900">{preset.label}</p>
                  <p className="text-xs text-zinc-500 mt-1 tabular-nums">
                    {preset.cases} Cases · {preset.units}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-zinc-900 mb-2">
              Build Your Wholesale / Event Brief
            </h2>
            <p className="text-sm text-zinc-500 mb-6">
              Complete the details below to generate a structured WhatsApp brief directly
              to our owner.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Café / Company / Event Name *
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Atelier Bakehouse"
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Meera Nair"
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
                  />
                </div>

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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Inquiry Type
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none focus:border-[#A93D6B]"
                  >
                    <option>Café / Restaurant Stockist</option>
                    <option>Wedding / Private Celebration</option>
                    <option>Corporate Studio Pantry</option>
                    <option>Retail Gourmet Grocer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Estimated Cases (12 units/case)
                  </label>
                  <select
                    value={estimatedCases}
                    onChange={(e) => setEstimatedCases(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none focus:border-[#A93D6B]"
                  >
                    <option value="5 - 15">5 – 15 Cases</option>
                    <option value="15 - 30">15 – 30 Cases</option>
                    <option value="30 - 60">30 – 60 Cases</option>
                    <option value="60+">60+ Cases</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Preferred Flavors
                  </label>
                  <input
                    type="text"
                    value={preferredFlavors}
                    onChange={(e) => setPreferredFlavors(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Target Delivery / Event Date
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#A93D6B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Additional Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Serving glassware, recurring schedule, or tasting sample request..."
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
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#8D2F57] rounded-lg transition-colors cursor-pointer"
              >
                Prepare Wholesale WhatsApp Inquiry
              </button>
            </form>

            {generatedUrl && (
              <div className="mt-6 p-5 bg-[#FDF5F8] border border-[#F3B7D0] rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
                  <CheckCircle2 className="w-4 h-4 text-[#A93D6B]" aria-hidden="true" />
                  <span>Wholesale Brief Ready</span>
                </div>
                <p className="text-xs text-zinc-600">
                  Click below to send your structured brief directly to Sip Spark on
                  WhatsApp ({OWNER_DISPLAY_PHONE}).
                </p>
                <a
                  href={generatedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-white hover:bg-[#F9D5E5] border border-[#F3B7D0] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#A93D6B]" aria-hidden="true" />
                  <span>Send Inquiry on WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
