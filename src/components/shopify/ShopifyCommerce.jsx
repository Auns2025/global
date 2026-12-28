import React, { useState } from 'react';
import { CreditCard, Globe2, PackageCheck, Search } from 'lucide-react';

const MARKETS = [
  { id: 'uae', label: 'UAE · AED', lang: 'English / Arabic', note: 'Local AED pricing & regional checkout' },
  { id: 'gcc', label: 'GCC · SAR', lang: 'Arabic / English', note: 'Cross-border Gulf shipping & COD rules' },
  { id: 'intl', label: 'Global · USD / GBP', lang: 'English', note: 'Eligible Shopify Markets currency & duty display' },
];

export default function ShopifyCommerce() {
  const [activeMarket, setActiveMarket] = useState(0);
  const market = MARKETS[activeMarket];

  return (
    <section
      id="shopify-foundations"
      data-sh-reveal
      className="relative py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
    >
      <span id="shopify-operations" className="absolute" aria-hidden="true" />
      <span id="shopify-international" className="absolute" aria-hidden="true" />
      <span id="shopify-comparison" className="absolute" aria-hidden="true" />
      <span id="shopify-vs-woo" className="absolute" aria-hidden="true" />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
            BUILT FOR MODERN COMMERCE
          </p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.025em]">
            Beautiful Storefronts.
            <span className="block">Powerful Commerce.</span>
          </h2>
        </div>

        {/* 4-Module Bento Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Module 01 — Payments & Checkout (6 cols) */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E26D22] mb-2">
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>01 · Payments &amp; Checkout</span>
              </div>
              <h3 className="text-[20px] font-extrabold text-[#171717] mb-2">
                Checkout Built for Buyer Confidence
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-[#626262] mb-5">
                Payment method availability and checkout customization depend on merchant eligibility, country, supported providers, and your Shopify plan.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4 space-y-3 text-[12px]">
              <div className="flex items-center justify-between font-bold text-[#171717]">
                <span>Demo Order Summary</span>
                <span className="text-[#008060]">AED 295.00</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Card Gateways', 'Apple Pay (Eligible)', 'Cash on Delivery'].map((pm) => (
                  <span
                    key={pm}
                    className="bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#171717]"
                  >
                    {pm}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Module 02 — Shipping & Fulfilment (6 cols) */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#3DADEC] mb-2">
                <PackageCheck className="w-4 h-4" aria-hidden="true" />
                <span>02 · Shipping &amp; Fulfilment</span>
              </div>
              <h3 className="text-[20px] font-extrabold text-[#171717] mb-2">
                Zones, Rates &amp; Courier Workflows
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-[#626262] mb-5">
                Configure UAE and international shipping zones, delivery rates, and supported courier integrations cleanly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3.5">
              <img
                src="/images/services/shopify/shopify-fulfilment.webp"
                alt="Shopify order packaging and fulfilment preparation"
                width={320}
                height={200}
                loading="lazy"
                decoding="async"
                className="sm:col-span-4 w-full h-24 object-cover rounded-lg"
              />
              <div className="sm:col-span-8 flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#171717]">
                <span className="bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-1 rounded-full">
                  Order Received
                </span>
                <span className="text-[#E26D22]">→</span>
                <span className="bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-1 rounded-full">
                  Processing
                </span>
                <span className="text-[#E26D22]">→</span>
                <span className="bg-[#008060] text-white px-2.5 py-1 rounded-full">
                  Ready to Ship
                </span>
              </div>
            </div>
          </div>

          {/* Module 03 — SEO, GEO & Performance (7 cols) */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
            <div className="max-w-md space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>03 · SEO, GEO &amp; Performance</span>
              </div>
              <h3 className="text-[20px] font-extrabold text-[#171717]">
                Search &amp; AI-Discovery Ready
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-[#626262]">
                Product and collection SEO, structured product information, WebP image optimization, Core Web Vitals awareness, and AI-search discoverability.
              </p>
            </div>

            <div className="w-full sm:w-64 shrink-0 bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4 space-y-1.5 text-[11.5px]">
              <div className="text-[#008060] font-semibold truncate">
                yourstore.com/collections/skincare
              </div>
              <div className="text-[13px] font-bold text-[#171717]">
                Botanical Skincare | Brand Name
              </div>
              <div className="text-[#626262]">
                Structured Product schema &amp; clean semantic copy.
              </div>
            </div>
          </div>

          {/* Module 04 — UAE & International Markets (5 cols) */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#3DADEC] mb-2">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>04 · UAE &amp; International Markets</span>
            </div>
            <h3 className="text-[19px] font-extrabold text-[#171717] mb-3">
              Arabic, English &amp; Multi-Currency
            </h3>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {MARKETS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMarket(idx)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                    activeMarket === idx
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-[#FAF9F6] text-[#626262] border-[#E8E5E0] hover:text-[#171717]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3.5 text-[12px]">
              <div className="font-bold text-[#171717]">{market.lang}</div>
              <div className="text-[#626262] mt-0.5">{market.note}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
