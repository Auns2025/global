import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SHOPIFY_DIFFERENTIATORS, SHOPIFY_RELATED } from '../../data/shopifyContent';
import { navigateTo } from '../../utils/navigation';

export default function ShopifyWhyUs() {
  return (
    <section
      id="shopify-why-us"
      data-sh-reveal
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Authentic Store & Workspace Visual */}
          <div className="lg:col-span-6">
            <div
              data-sh-mask
              className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl overflow-hidden shadow-[0_16px_44px_rgba(23,23,23,0.05)]"
            >
              <img
                src="/images/services/shopify/shopify-dashboard.webp"
                alt="Optimizers Global Shopify administration and storefront planning workspace"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover object-top block"
              />
              <div className="px-6 py-4 border-t border-[#E8E5E0] flex items-center justify-between text-[12.5px]">
                <span className="font-bold text-[#171717]">Storefront + SEO + Paid Growth</span>
                <span className="font-semibold text-[#E26D22]">Optimizers Global LLC</span>
              </div>
            </div>
          </div>

          {/* Right: Differentiators + Compact Related Services Strip */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
                WHY OPTIMIZERS GLOBAL
              </p>
              <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.025em] mb-4">
                More Than a Store.
                <span className="block">A Foundation for Growth.</span>
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#626262]">
                We combine Shopify development, brand-focused design, search strategy, and digital marketing to create online stores aligned with real business objectives.
              </p>
            </div>

            <div className="divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
              {SHOPIFY_DIFFERENTIATORS.map((d) => (
                <div key={d.title} className="py-3.5 flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#E26D22] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-[15px] font-bold text-[#171717]">{d.title}</h3>
                    <p className="text-[13.5px] text-[#626262] mt-0.5">{d.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Related Services Navigation Strip */}
            <div id="shopify-related" className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#626262] mb-3">
                Connected Growth Services
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SHOPIFY_RELATED.map((rel) => (
                  <a
                    key={rel.href}
                    href={rel.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(rel.href);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E8E5E0] hover:border-[#E26D22] text-[12.5px] font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
                  >
                    <span>{rel.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
