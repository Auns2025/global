import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronRight, ShoppingBag } from 'lucide-react';
import { CONTACT_ROUTE, SERVICES_ROUTE, navigateTo } from '../../utils/navigation';

const HERO_VARIANTS = [
  { name: 'Sand', swatch: '#D8CFC2', price: 'AED 295' },
  { name: 'Olive', swatch: '#7B8269', price: 'AED 295' },
  { name: 'Charcoal', swatch: '#363636', price: 'AED 310' },
];

export default function ShopifyHero() {
  const stageRef = useRef(null);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [bagCount, setBagCount] = useState(1);

  // Subtle pointer-only 3D perspective on desktop
  useEffect(() => {
    if (typeof window === 'undefined' || !stageRef.current) return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    const el = stageRef.current;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, {
        rotateY: nx * 3.5,
        rotateX: -ny * 3.5,
        duration: 0.45,
        ease: 'power2.out',
        transformPerspective: 1000,
      });
    };
    const onLeave = () => {
      gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.55, ease: 'power2.out' });
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const currentVar = HERO_VARIANTS[selectedVariant];

  return (
    <section
      id="shopify-hero"
      className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#FAF9F6] border-b border-[#E8E5E0] overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          data-sh-hero-fade
          className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#626262] mb-7"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="hover:text-[#E26D22] transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
          <a
            href={SERVICES_ROUTE}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(SERVICES_ROUTE);
            }}
            className="hover:text-[#E26D22] transition-colors"
          >
            Services
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
          <span className="text-[#171717] font-semibold">Shopify Development</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side */}
          <div className="lg:col-span-5">
            <p
              data-sh-hero-fade
              className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-4"
            >
              SHOPIFY DEVELOPMENT · DUBAI, UAE
            </p>

            <h1 className="text-[clamp(2.4rem,5vw,4.35rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#171717] mb-6">
              <span className="block overflow-hidden">
                <span data-sh-hero-line className="block">
                  Shopify Stores.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-sh-hero-line className="block text-[#E26D22]">
                  Built to Sell.
                </span>
              </span>
            </h1>

            <p
              data-sh-hero-fade
              className="text-[16px] sm:text-[17px] leading-[1.7] text-[#626262] mb-8 max-w-xl"
            >
              Custom <strong className="font-semibold text-[#171717]">Shopify development services in Dubai</strong> and the UAE. We build visually exceptional, mobile-first online stores designed for seamless shopping, search visibility, and business growth.
            </p>

            <div data-sh-hero-fade className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href={CONTACT_ROUTE}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(CONTACT_ROUTE);
                }}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-all duration-200 shadow-[0_10px_26px_rgba(226,109,34,0.28)] hover:-translate-y-0.5"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#shopify-included"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('shopify-included')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center min-h-[52px] px-7 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[14.5px] font-bold transition-colors"
              >
                <span>Explore Shopify Services</span>
              </a>
            </div>

            <div
              data-sh-hero-fade
              className="pt-5 border-t border-[#E8E5E0] text-[12.5px] font-semibold text-[#626262] tracking-wide"
            >
              Custom Storefronts · Mobile-First · SEO-Ready
            </div>
          </div>

          {/* Right Side — Layered Interactive Commerce Showcase */}
          <div data-sh-hero-stage className="lg:col-span-7 relative">
            <div ref={stageRef} className="relative pb-6 sm:pb-10">
              {/* Background Layered Shopify Admin Dashboard Preview */}
              <div className="hidden sm:block ml-auto w-[72%] mb-[-64px] rounded-2xl border border-[#E8E5E0] bg-[#FFFFFF] shadow-[0_12px_36px_rgba(23,23,23,0.06)] overflow-hidden">
                <div className="px-4 py-2 bg-[#171717] text-white flex items-center justify-between text-[10.5px]">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#008060]" />
                    Shopify Admin · Store Demo
                  </span>
                  <span className="text-white/70">Online Store 2.0</span>
                </div>
                <img
                  src="/images/services/shopify/shopify-dashboard.webp"
                  alt="Shopify store administration dashboard demonstration"
                  width={1200}
                  height={700}
                  loading="eager"
                  decoding="async"
                  className="w-full h-36 object-cover object-top block opacity-95"
                />
              </div>

              {/* Main Desktop Storefront Window */}
              <div className="relative z-10 sm:ml-10 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl shadow-[0_24px_60px_rgba(23,23,23,0.1)] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#FAF9F6] border-b border-[#E8E5E0] flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 font-bold text-[#008060]">
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      ATELIER.DEMO
                    </span>
                    <span className="text-[#626262] hidden sm:inline">· Demo Storefront</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#171717] bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-0.5 rounded-full">
                    <span>Bag</span>
                    <span className="w-4 h-4 rounded-full bg-[#E26D22] text-white text-[10px] inline-flex items-center justify-center">
                      {bagCount}
                    </span>
                  </span>
                </div>

                <div className="relative h-64 sm:h-80 overflow-hidden group">
                  <img
                    src="/images/services/shopify/shopify-fashion-store.webp"
                    alt="Shopify fashion collection storefront demonstration"
                    width={1200}
                    height={800}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 sm:p-7 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
                      Seasonal Edit · AED
                    </span>
                    <div className="text-[20px] sm:text-[24px] font-extrabold leading-tight mt-1">
                      Modern Silhouettes. Effortless Checkout.
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Interactive Mobile Product Page */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-0 z-20 sm:w-[250px] bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-3.5 shadow-[0_18px_45px_rgba(23,23,23,0.14)]">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
                  <span className="text-[#626262]">Mobile PDP Demo</span>
                  <span className="text-[#008060]">In Stock</span>
                </div>
                <img
                  src="/images/services/shopify/shopify-linen-product.webp"
                  alt="Relaxed Linen Shirt mobile Shopify product preview"
                  width={600}
                  height={450}
                  loading="eager"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover rounded-xl mb-2.5"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[13px] font-extrabold text-[#171717]">Relaxed Linen Shirt</div>
                  <div className="text-[12px] font-bold text-[#E26D22]">{currentVar.price}</div>
                </div>
                <div className="flex items-center gap-2 my-2">
                  {HERO_VARIANTS.map((v, idx) => (
                    <button
                      key={v.name}
                      type="button"
                      aria-label={`Select ${v.name} variant`}
                      onClick={() => setSelectedVariant(idx)}
                      className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                        selectedVariant === idx
                          ? 'ring-2 ring-[#E26D22] ring-offset-1 scale-105'
                          : 'border-[#D8D4CC]'
                      }`}
                      style={{ backgroundColor: v.swatch }}
                    />
                  ))}
                  <span className="text-[11px] text-[#626262] ml-1">{currentVar.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setBagCount((c) => c + 1)}
                  className="w-full py-2 rounded-full bg-[#171717] hover:bg-[#E26D22] text-white text-[11.5px] font-bold transition-colors cursor-pointer"
                >
                  Add to Bag · {currentVar.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
