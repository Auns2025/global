import React from 'react';
import { SHOPIFY_INDUSTRIES } from '../../data/shopifyContent';

export default function ShopifyIndustries() {
  return (
    <section
      id="shopify-types"
      data-sh-reveal
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
              E-COMMERCE INDUSTRIES
            </p>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.025em]">
              Different Brands.
              <span className="block">Different Shopping Experiences.</span>
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[#626262] max-w-md">
            Editorial storefront concepts tailored around how shoppers evaluate fashion, beauty, home living, and wholesale catalogs.
          </p>
        </div>

        {/* Asymmetrical Editorial Gallery (7/5 + 5/7) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {SHOPIFY_INDUSTRIES.map((ind, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <article
                key={ind.id}
                className={`${colSpan} group relative rounded-2xl overflow-hidden border border-[#E8E5E0] bg-[#FAF9F6]`}
              >
                <div data-sh-mask className="overflow-hidden h-[280px] sm:h-[320px]">
                  <img
                    src={ind.image}
                    alt={ind.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-[#FFFFFF] border-t border-[#E8E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E26D22]">
                      Demo Concept · 0{idx + 1}
                    </span>
                    <h3 className="text-[18px] font-extrabold text-[#171717] mt-0.5">
                      {ind.title}
                    </h3>
                    <p className="text-[13.5px] text-[#626262] mt-1">{ind.caption}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
