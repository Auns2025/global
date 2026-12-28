import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { GLOBAL_WHATSAPP_URL } from '../../data/shopifyContent';
import { CONTACT_ROUTE, navigateTo } from '../../utils/navigation';

export default function ShopifyCTA() {
  return (
    <section
      id="shopify-cta"
      data-sh-reveal
      className="relative py-20 sm:py-24 lg:py-28 bg-[#171717] text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(ellipse at center, #E26D22 0%, transparent 70%)',
          filter: 'blur(75px)',
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-4">
              READY TO LAUNCH OR SCALE
            </p>
            <h2 className="text-[clamp(2.1rem,4.5vw,3.7rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white mb-5">
              Your Next Big Sale
              <span className="block text-[#E26D22]">Starts With a Better Store.</span>
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/75 max-w-xl mb-8">
              Launch, redesign, or grow your Shopify store with a development team that understands e-commerce.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_ROUTE}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(CONTACT_ROUTE);
                }}
                className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[15px] font-bold tracking-wide transition-all duration-200 shadow-[0_10px_28px_rgba(226,109,34,0.35)] hover:-translate-y-0.5"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={GLOBAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[15px] font-bold tracking-wide transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-2xl">
              <img
                src="/images/services/shopify/shopify-fashion-store.webp"
                alt="Shopify storefront editorial showcase"
                width={900}
                height={600}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover block"
              />
              <div className="px-5 py-3.5 flex items-center justify-between text-[12px] text-white/80">
                <span>Shopify Storefront Demonstration</span>
                <span className="font-bold text-[#E26D22]">Dubai · UAE · Global</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
