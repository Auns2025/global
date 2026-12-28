import React from 'react';
import { SHOPIFY_PROCESS } from '../../data/shopifyContent';

export default function ShopifyProcess() {
  return (
    <section
      id="shopify-process"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
            SHOPIFY DEVELOPMENT PROCESS
          </p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.025em]">
            From Concept.
            <span className="block">To Commerce.</span>
          </h2>
        </div>

        {/* Desktop Scroll-Linked Progress Line */}
        <div className="hidden lg:block relative h-[2px] bg-[#E8E5E0] mb-8" aria-hidden="true">
          <div
            data-sh-process-progress
            className="absolute inset-0 bg-[#E26D22] origin-left"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-5 border-l-2 border-[#E26D22] pl-5 lg:border-l-0 lg:pl-0">
          {SHOPIFY_PROCESS.map((stage) => (
            <div key={stage.step} data-sh-reveal>
              <div className="text-[22px] font-extrabold text-[#E26D22] tabular-nums mb-2">
                {stage.step}
              </div>
              <h3 className="text-[17px] font-bold text-[#171717] mb-1.5">{stage.title}</h3>
              <p className="text-[13.5px] leading-[1.6] text-[#626262]">{stage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
