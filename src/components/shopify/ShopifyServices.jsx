import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Globe2, Search, ShieldCheck, Sliders } from 'lucide-react';
import { SHOPIFY_SERVICES } from '../../data/shopifyContent';

function ServicePreview({ serviceId }) {
  switch (serviceId) {
    case 'custom-shopify':
      return (
        <div className="space-y-4">
          <img
            src="/images/services/shopify/shopify-fashion-store.webp"
            alt="Custom Shopify storefront editorial showcase"
            width={900}
            height={520}
            loading="lazy"
            decoding="async"
            className="w-full h-56 object-cover rounded-xl border border-[#E8E5E0]"
          />
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold text-[#171717]">Bespoke Storefront Sections</span>
            <span className="font-semibold text-[#008060]">Online Store 2.0</span>
          </div>
        </div>
      );
    case 'theme-design':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E5E0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22] inline-flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
              Theme Customizer Demo
            </span>
            <span className="text-[11px] text-[#626262]">Modular Liquid</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: 'Cream Base', color: '#FAF9F6' },
              { name: 'Brand Accent', color: '#E26D22' },
              { name: 'Ink Primary', color: '#171717' },
            ].map((sw) => (
              <div key={sw.name} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3">
                <div className="h-8 rounded-lg border border-[#E8E5E0] mb-2" style={{ backgroundColor: sw.color }} />
                <div className="text-[11.5px] font-bold text-[#171717]">{sw.name}</div>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-[#626262]">
            Reusable section blocks let merchandisers update lookbooks and promos without developer intervention.
          </p>
        </div>
      );
    case 'setup-integrations':
      return (
        <div className="space-y-3">
          <img
            src="/images/services/shopify/shopify-dashboard.webp"
            alt="Shopify store setup and catalog administration demonstration"
            width={900}
            height={480}
            loading="lazy"
            decoding="async"
            className="w-full h-44 object-cover object-top rounded-xl border border-[#E8E5E0]"
          />
          <div className="grid grid-cols-2 gap-2.5 text-[12px]">
            {['Collections & SKUs', 'Payment Gateways', 'Shipping Zones', 'CRM & Analytics'].map((item) => (
              <div key={item} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-lg px-3 py-2 font-semibold text-[#171717]">
                {item}
              </div>
            ))}
          </div>
        </div>
      );
    case 'seo-performance':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            Search &amp; Speed Preview
          </div>
          <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4 space-y-1">
            <div className="text-[11.5px] text-[#008060] font-semibold">
              https://yourstore.com/collections/linen-wear
            </div>
            <div className="text-[14.5px] font-bold text-[#171717]">
              Breathable Linen Collection | Brand Name
            </div>
            <div className="text-[12.5px] text-[#626262]">
              Clean collection copy, Product schema, and WebP assets for fast mobile browsing.
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-[11.5px]">
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-lg px-3 py-2 font-semibold">
              Clean Canonical Rules
            </div>
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-lg px-3 py-2 font-semibold">
              Lean Liquid &amp; Scripts
            </div>
          </div>
        </div>
      );
    case 'migration-redesign':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Structured Store Migration
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center text-[12px]">
            {['Export Data', '301 Redirect Map', 'Staging QA'].map((step, i) => (
              <div key={step} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3">
                <div className="text-[11px] font-extrabold text-[#E26D22] mb-1">0{i + 1}</div>
                <div className="font-bold text-[#171717]">{step}</div>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-[#626262]">
            Move from WooCommerce, Magento, or legacy themes with organized catalog import and redirect continuity.
          </p>
        </div>
      );
    default:
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
            <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
            Shopify Markets &amp; Localization
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-[12px]">
            {[
              { market: 'UAE', cur: 'AED · EN/AR' },
              { market: 'KSA', cur: 'SAR · EN/AR' },
              { market: 'Global', cur: 'USD / GBP' },
            ].map((m) => (
              <div key={m.market} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3">
                <div className="font-extrabold text-[#171717]">{m.market}</div>
                <div className="text-[#626262] text-[11px] mt-0.5">{m.cur}</div>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-[#626262]">
            Eligible Shopify Markets and B2B configurations tailored to regional pricing, languages, and shipping.
          </p>
        </div>
      );
  }
}

export default function ShopifyServices() {
  const [activeIdx, setActiveIdx] = useState(0);
  const previewRef = useRef(null);
  const current = SHOPIFY_SERVICES[activeIdx];

  const handleSelect = (idx) => {
    setActiveIdx(idx);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && previewRef.current) {
      gsap.fromTo(
        previewRef.current,
        { opacity: 0.35, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  };

  return (
    <section
      id="shopify-included"
      data-sh-reveal
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
            SHOPIFY SERVICES
          </p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.025em]">
            Everything Your Store
            <span className="block">Needs to Grow.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: 6 Numbered Services with All Descriptions Visible in Semantic HTML */}
          <div className="lg:col-span-6 divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
            {SHOPIFY_SERVICES.map((srv, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={srv.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left py-5 px-4 transition-colors cursor-pointer border-l-2 ${
                    active ? 'border-[#E26D22] bg-[#FFFFFF]' : 'border-transparent hover:bg-[#FFFFFF]/60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`text-[13px] font-extrabold tabular-nums mt-0.5 ${
                        active ? 'text-[#E26D22]' : 'text-[#626262]'
                      }`}
                    >
                      {srv.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-[17px] font-bold text-[#171717]">{srv.title}</h3>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            active ? 'text-[#E26D22] translate-x-0.5' : 'text-[#9A958D]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-[14px] leading-[1.6] text-[#626262]">{srv.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Visual Demonstration */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div
              ref={previewRef}
              className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-7 shadow-[0_16px_44px_rgba(23,23,23,0.05)]"
            >
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E26D22]">
                  {current.number} · {current.badge}
                </span>
                <span className="text-[11px] font-semibold text-[#626262] bg-[#FAF9F6] border border-[#E8E5E0] px-2.5 py-0.5 rounded-full">
                  Capability Preview
                </span>
              </div>
              <ServicePreview serviceId={current.id} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
