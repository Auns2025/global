import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useSectionTransition } from '../hooks/useSectionTransition';
import LiquidButton from './LiquidButton';

gsap.registerPlugin(ScrollTrigger);

const platforms = [
  {
    id: 'wordpress',
    title: 'WordPress',
    description: 'Flexible, scalable and easy to manage for business websites.',
    logo: '/images/Websitedev/wordpress_logo.jpeg',
    banner: '/images/WordPress .jpg',
    type: 'wordpress',
  },
  {
    id: 'shopify',
    title: 'Shopify',
    description: 'A streamlined e-commerce platform for brands ready to sell online.',
    logo: '/images/Websitedev/shopify_logo.png',
    banner: '/images/Shopify Dashboard in a Warm Workspace.jpg',
    type: 'shopify',
  },
  {
    id: 'custom',
    title: 'Custom Coding',
    description: 'Tailor-made development for unique functionality, speed and full control.',
    logo: '/images/Websitedev/custom_codeing_logo.webp',
    banner: '/images/Custom Coding.jpg',
    type: 'custom',
  },
];

/* ---------- Preview Mockups (ab banner image use karte hain) ---------- */
function WordPressPreview() {
  const platform = platforms.find((p) => p.type === 'wordpress');
  return (
    <div className="relative w-full h-full bg-[#E8E1D8] flex items-center justify-center overflow-hidden">
      <img
        src={platform.banner}
        alt="WordPress website preview"
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

function ShopifyPreview() {
  const platform = platforms.find((p) => p.type === 'shopify');
  return (
    <div className="relative w-full h-full bg-[#E8E1D8] flex items-center justify-center overflow-hidden">
      <img
        src={platform.banner}
        alt="Shopify store preview"
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

function CustomCodingPreview() {
  const platform = platforms.find((p) => p.type === 'custom');
  return (
    <div className="relative w-full h-full bg-[#E8E1D8] flex items-center justify-center overflow-hidden">
      <img
        src={platform.banner}
        alt="Custom coding preview"
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

export default function WebsiteDevelopmentSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const ctaRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (!(rect.top < window.innerHeight && rect.bottom > 0)) return;
      if (e.key === 'ArrowLeft') setActiveIndex((p) => (p === 0 ? platforms.length - 1 : p - 1));
      if (e.key === 'ArrowRight') setActiveIndex((p) => (p === platforms.length - 1 ? 0 : p + 1));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } }
        );
      }
      if (cardsContainerRef.current) {
        gsap.fromTo(
          cardsContainerRef.current,
          { opacity: 0, y: 30, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
        );
      }
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => { touchEndX.current = e.touches[0].clientX; };
  const handleTouchEnd = () => {
    const d = touchStartX.current - touchEndX.current;
    if (Math.abs(d) > 40) {
      if (d > 0) setActiveIndex((p) => (p === platforms.length - 1 ? 0 : p + 1));
      else setActiveIndex((p) => (p === 0 ? platforms.length - 1 : p - 1));
    }
  };

  const handlePrev = () => setActiveIndex((p) => (p === 0 ? platforms.length - 1 : p - 1));
  const handleNext = () => setActiveIndex((p) => (p === platforms.length - 1 ? 0 : p + 1));

  // Scroll transition layer (Pin + Cover + Dim + 3D Tilt + Heading Reveal)
  useSectionTransition(sectionRef, { zIndex: 20, pinOut: true });

  return (
    <section
      ref={sectionRef}
      id="website-development"
      style={{ backgroundColor: '#F8F5F0' }}
      className="relative w-full pt-12 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14 overflow-hidden font-sans"
      aria-label="Website Development Platforms"
    >
      {/* Bottom-left orange curve — chhota size */}
      <img
        src="/images/Websitedev/orange_curved.png"
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 left-0 pointer-events-none select-none z-0 w-[260px] sm:w-[340px] lg:w-[1490px] h-auto object-contain object-left-bottom opacity-90"
      />

      <div className="relative z-10 w-full max-w-[1672px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center w-full max-w-5xl mx-auto mb-8 sm:mb-10 lg:mb-12">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-2.5">
            <span className="w-20 sm:w-28 lg:w-36 h-[1.5px] bg-[#E26D22]" aria-hidden="true" />
            <span data-st-fade className="text-[#E26D22] font-semibold text-[14px] sm:text-base tracking-normal whitespace-nowrap">
              Website Development
            </span>
            <span className="w-20 sm:w-28 lg:w-36 h-[1.5px] bg-[#E26D22]" aria-hidden="true" />
          </div>

          <h2 className="text-[#111111] text-3xl sm:text-4xl md:text-[46px] lg:text-[52px] font-black tracking-tight leading-[1.12] mt-2">
            <span className="block overflow-hidden">
              <span data-st-heading-line className="block">
                Three Ways to Build Your Website
              </span>
            </span>
          </h2>

          <p className="mt-2.5 text-[#555555] text-base sm:text-lg lg:text-[18px] font-normal leading-relaxed">
            <span data-st-fade className="block">
              Choose the right platform for your goals, growth and budget.
            </span>
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={cardsContainerRef}
          className="relative w-full max-w-[1672px] mx-auto h-[400px] sm:h-[440px] lg:h-[480px] flex items-center justify-center"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous platform"
            className="absolute left-2 sm:left-4 xl:left-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 lg:w-13 lg:h-13 rounded-full bg-white text-[#111111] shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-black/[0.06] flex items-center justify-center hover:bg-[#FAF5F0] hover:text-[#E26D22] hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.4]" />
          </button>

          {/* Right arrow */}
          <button
            onClick={handleNext}
            aria-label="Next platform"
            className="absolute right-2 sm:right-4 xl:right-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 lg:w-13 lg:h-13 rounded-full bg-white text-[#111111] shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-black/[0.06] flex items-center justify-center hover:bg-[#FAF5F0] hover:text-[#E26D22] hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.4]" />
          </button>

          {/* Cards track */}
          <div data-st-tilt className="relative w-full h-full flex items-center justify-center">
            {platforms.map((platform, idx) => {
              let diff = idx - activeIndex;
              if (diff === -2) diff = 1;
              if (diff === 2) diff = -1;

              const isActive = diff === 0;
              const isLeft = diff === -1;
              const isRight = diff === 1;

              let zIndex = 10;
              let cardClass = '';

              if (isActive) {
                zIndex = 30;
                cardClass =
                  'w-[84vw] sm:w-[420px] lg:w-[450px] xl:w-[480px] h-[380px] sm:h-[420px] lg:h-[450px] xl:h-[470px] z-30 opacity-100 border-[3px] border-[#E26D22] shadow-[0_20px_50px_rgba(226,109,34,0.22),0_10px_24px_rgba(0,0,0,0.06)] translate-x-0 translate-y-0';
              } else if (isLeft) {
                zIndex = 10;
                cardClass =
                  'w-[76vw] sm:w-[360px] lg:w-[380px] xl:w-[400px] h-[340px] sm:h-[380px] lg:h-[410px] xl:h-[430px] z-10 opacity-100 border border-black/[0.08] shadow-[0_15px_35px_rgba(0,0,0,0.08)] -translate-x-[58%] sm:-translate-x-[68%] lg:-translate-x-[370px] xl:-translate-x-[410px] translate-y-4 lg:translate-y-5 rotate-[-4deg] origin-bottom-right';
              } else if (isRight) {
                zIndex = 10;
                cardClass =
                  'w-[76vw] sm:w-[360px] lg:w-[380px] xl:w-[400px] h-[340px] sm:h-[380px] lg:h-[410px] xl:h-[430px] z-10 opacity-100 border border-black/[0.08] shadow-[0_15px_35px_rgba(0,0,0,0.08)] translate-x-[58%] sm:translate-x-[68%] lg:translate-x-[370px] xl:translate-x-[410px] translate-y-4 lg:translate-y-5 rotate-[4deg] origin-bottom-left';
              }

              return (
                <article
                  key={platform.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`absolute top-0 bottom-0 my-auto rounded-[24px] sm:rounded-[26px] overflow-hidden bg-white flex flex-col transition-all duration-500 ease-out cursor-pointer ${cardClass}`}
                  style={{
                    zIndex,
                    transformOrigin: 'center center',
                    willChange: 'transform, opacity, box-shadow, width, height',
                  }}
                  aria-label={`${platform.title} solution card`}
                >
                  {/* Visual area — yahan banner image lagayi hai */}
                  <div className={`relative w-full ${isActive ? 'h-[60%]' : 'h-[66%]'} overflow-hidden`}>
                    <img
                      src={platform.banner}
                      alt={`${platform.title} banner`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Footer content */}
                  <div
                    className={`flex-1 bg-white ${
                      isActive ? 'px-5 py-4 sm:px-6 sm:py-5' : 'px-4 py-3 sm:px-5 sm:py-4'
                    } flex items-start gap-3 sm:gap-4 border-t border-black/[0.04]`}
                  >
                    {/* Logo — circle with solid white background */}
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-black/[0.08] p-1.5 flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden">
                      <img
                        src={platform.logo}
                        alt={`${platform.title} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3
                        className={`text-[#111111] font-bold tracking-tight ${
                          isActive ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                        }`}
                      >
                        {platform.title}
                      </h3>
                      <p
                        className={`mt-0.5 text-[#555555] font-normal leading-relaxed line-clamp-2 ${
                          isActive ? 'text-xs sm:text-[13.5px]' : 'text-[11px] sm:text-xs'
                        }`}
                      >
                        {platform.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="mt-4 sm:mt-5 flex items-center justify-center gap-2.5 sm:gap-3">
          {platforms.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActiveIndex(i)}
              aria-label={`Select ${p.title} platform`}
              className={`transition-all duration-300 rounded-full ${
                activeIndex === i
                  ? 'w-2.5 h-2.5 bg-[#E26D22] shadow-[0_2px_8px_rgba(226,109,34,0.4)]'
                  : 'w-2.5 h-2.5 bg-[#D4CBC4] hover:bg-[#B8ACA3]'
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="mt-6 sm:mt-7 flex justify-center">
          <LiquidButton
            as="a"
            data-st-fade
            href="#contact"
            size="none"
            fillColor="#ff4d0a"
            textColor="#111111"
            activeTextColor="#FFFFFF"
            borderColor="#ff4d0a"
            className="w-[90vw] max-w-[420px] h-[48px] sm:h-[50px] bg-transparent border-2 border-[#ff4d0a] font-bold text-sm sm:text-base tracking-normal shadow-[0_4px_14px_rgba(255,77,10,0.1)] hover:shadow-[0_8px_24px_rgba(255,77,10,0.3)] group"
            contentClassName="gap-3"
          >
            <span>Explore Website Solutions</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </LiquidButton>
        </div>
      </div>

      {/* Dim overlay animated when next section covers this section */}
      <div
        data-st-dim
        aria-hidden="true"
        className="absolute inset-0 bg-black opacity-0 pointer-events-none z-50"
      />
    </section>
  );
}