import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { SHOPIFY_FAQS } from '../../data/shopifyContent';

export default function ShopifyFAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="shopify-faq"
      data-sh-reveal
      className="relative py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
    >
      <span id="shopify-pricing" className="absolute" aria-hidden="true" />
      <span id="shopify-timelines" className="absolute" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-extrabold text-[#171717] leading-[1.1] tracking-[-0.025em]">
            Your Shopify Questions.
            <span className="block">Answered.</span>
          </h2>
        </div>

        <div className="divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
          {SHOPIFY_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q} className="py-5">
                <button
                  id={`shopify-faq-${idx}-trigger`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`shopify-faq-${idx}-panel`}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E26D22] rounded"
                >
                  <span className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
                    {faq.q}
                  </span>
                  <span className="w-7 h-7 rounded-full border border-[#E8E5E0] flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[#171717]" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <div
                  id={`shopify-faq-${idx}-panel`}
                  role="region"
                  aria-labelledby={`shopify-faq-${idx}-trigger`}
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? 'max-h-60 opacity-100 pt-3' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-[14.5px] leading-[1.7] text-[#626262] pr-8">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
