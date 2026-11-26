import React, { useRef, useState, useEffect, useLayoutEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Six Distinct Premium Client Brand Marks (Vector SVG for crystal-clear fidelity)
const CLIENT_COMPANIES = [
  {
    id: 1,
    name: 'Al Rayan Developments',
    industry: 'Real Estate & Infrastructure',
    renderLogo: () => (
      <svg viewBox="0 0 180 50" className="w-full h-full max-h-[44px] object-contain" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 36V14L22 8L32 14V36" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 8V36M17 22H27M12 36H32" stroke="#FF4D0A" strokeWidth="2" strokeLinecap="round" />
        <text x="42" y="24" fill="#111111" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="15" letterSpacing="0.08em">AL RAYAN</text>
        <text x="43" y="36" fill="#8E8E93" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.28em">DEVELOPMENTS</text>
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Nova Gateway',
    industry: 'Financial Technology',
    renderLogo: () => (
      <svg viewBox="0 0 170 50" className="w-full h-full max-h-[44px] object-contain" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 10L27 21L38 24L27 27L22 38L17 27L6 24L17 21L22 10Z" fill="#111111" />
        <circle cx="22" cy="24" r="3" fill="#FF4D0A" />
        <text x="46" y="25" fill="#111111" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="16" letterSpacing="0.06em">NOVA</text>
        <text x="47" y="37" fill="#8E8E93" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="8.5" letterSpacing="0.24em">GATEWAY</text>
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Ember Hospitality',
    industry: 'Luxury Resorts & Dining',
    renderLogo: () => (
      <svg viewBox="0 0 180 50" className="w-full h-full max-h-[44px] object-contain" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 38C14 38 10 33 10 26C10 18 20 10 20 10C20 10 30 18 30 26C30 33 26 38 20 38Z" stroke="#FF4D0A" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M20 34C17.5 34 15.5 31.5 15.5 28C15.5 24 20 19 20 19C20 19 24.5 24 24.5 28C24.5 31.5 22.5 34 20 34Z" fill="#111111" />
        <text x="42" y="24" fill="#111111" fontFamily="'Playfair Display', Georgia, serif" fontWeight="700" fontSize="16" letterSpacing="0.05em">EMBER</text>
        <text x="43" y="36" fill="#8E8E93" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.25em">HOSPITALITY</text>
      </svg>
    ),
  },
  {
    id: 4,
    name: 'Vitaliq Technologies',
    industry: 'HealthTech & Bio',
    renderLogo: () => (
      <svg viewBox="0 0 175 50" className="w-full h-full max-h-[44px] object-contain" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="16" width="10" height="10" rx="3" stroke="#111111" strokeWidth="2" />
        <rect x="22" y="10" width="10" height="10" rx="3" fill="#FF4D0A" />
        <rect x="22" y="24" width="10" height="10" rx="3" stroke="#111111" strokeWidth="2" />
        <text x="42" y="25" fill="#111111" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-0.02em">vitaliq</text>
        <text x="43" y="36" fill="#8E8E93" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="7.5" letterSpacing="0.22em">TECHNOLOGIES</text>
      </svg>
    ),
  },
  {
    id: 5,
    name: 'Sahara Trading Co.',
    industry: 'Logistics & Commerce',
    renderLogo: () => (
      <svg viewBox="0 0 175 50" className="w-full h-full max-h-[44px] object-contain" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="21" cy="19" r="6" stroke="#FF4D0A" strokeWidth="2" />
        <path d="M8 35C14 30 20 28 26 31C30 33 34 33 37 31" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <text x="45" y="24" fill="#111111" fontFamily="'Playfair Display', Georgia, serif" fontWeight="700" fontSize="15" letterSpacing="0.08em">SAHARA</text>
        <text x="46" y="36" fill="#8E8E93" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.22em">TRADING CO.</text>
      </svg>
    ),
  },
  {
    id: 6,
    name: 'Rōd Tourism Experiences',
    industry: 'Hospitality & Travel',
    renderLogo: () => (
      <svg viewBox="0 0 165 50" className="w-full h-full max-h-[44px] object-contain" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="22" cy="24" r="14" stroke="#111111" strokeWidth="2" strokeDasharray="3 2" />
        <path d="M14 28L22 15L30 28H14Z" stroke="#FF4D0A" strokeWidth="2" strokeLinejoin="round" />
        <text x="44" y="25" fill="#111111" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="16" letterSpacing="0.05em">RŌD</text>
        <text x="45" y="36" fill="#8E8E93" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="7.5" letterSpacing="0.22em">EXPERIENCES</text>
      </svg>
    ),
  },
];

// Double array for continuous seamless carousel scrolling
const CLIENTS = [...CLIENT_COMPANIES, ...CLIENT_COMPANIES];

export default function TrustedClientsSection() {
  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const isPausedRef = useRef(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [indicatorWidth, setIndicatorWidth] = useState(25);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  // Synchronize progress bar with actual scroll position
  const updateScrollStatus = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;

    if (maxScroll <= 2) {
      setScrollProgress(0);
      setIndicatorWidth(100);
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }

    // Ratio of visible width to total width determines active bar width
    const visibleRatio = clientWidth / scrollWidth;
    const barWidthPercent = Math.max(16, Math.min(35, visibleRatio * 100));
    setIndicatorWidth(barWidthPercent);

    // Current scroll percentage mapped to remaining travel space
    const progressRatio = Math.max(0, Math.min(1, scrollLeft / maxScroll));
    setScrollProgress(progressRatio);

    setCanScrollPrev(scrollLeft > 8);
    setCanScrollNext(scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    updateScrollStatus();

    el.addEventListener('scroll', updateScrollStatus, { passive: true });
    window.addEventListener('resize', updateScrollStatus);

    return () => {
      el.removeEventListener('scroll', updateScrollStatus);
      window.removeEventListener('resize', updateScrollStatus);
    };
  }, [updateScrollStatus]);

  // GSAP ScrollTrigger staggered logo card entrance
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('[data-client-card]', section);
      const logos = gsap.utils.toArray('[data-client-logo]', section);

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28, scale: 0.94, willChange: 'transform, opacity' },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,willChange',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (logos.length) {
        gsap.fromTo(
          logos,
          { opacity: 0, y: 10, willChange: 'transform, opacity' },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.07,
            delay: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,willChange',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Smooth continuous horizontal glide (pauses on hover/focus/reduced-motion)
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 38;

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isPausedRef.current && el.scrollWidth > el.clientWidth) {
        const halfScroll = el.scrollWidth / 2;
        el.scrollLeft += speedPxPerSec * dt;
        if (el.scrollLeft >= halfScroll) {
          el.scrollLeft -= halfScroll;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePrev = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardEl = el.querySelector('[data-client-card]');
    const cardWidth = cardEl ? cardEl.clientWidth + 16 : 240;
    el.scrollBy({ left: -cardWidth * 2, behavior: 'smooth' });
  };

  const handleNext = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardEl = el.querySelector('[data-client-card]');
    const cardWidth = cardEl ? cardEl.clientWidth + 16 : 240;
    el.scrollBy({ left: cardWidth * 2, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="trusted-clients"
      className="relative w-full overflow-hidden py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-12 bg-[#FAFAF8] text-[#111111]"
      style={{ backgroundColor: '#FAFAF8' }}
    >
      {/* ── Background Subtle Light Technical Grid ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #111111 1px, transparent 1px), linear-gradient(to bottom, #111111 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 85%)',
        }}
      />

      {/* ── Subtle Warm Ambient Glows (Optimizers Global Brand Orange) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-[-5%] w-[550px] h-[550px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255, 77, 10, 0.04) 0%, transparent 65%)',
          filter: 'blur(100px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[-5%] w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255, 77, 10, 0.03) 0%, transparent 65%)',
          filter: 'blur(105px)',
        }}
      />

      {/* ── Main Container (1580px Max Desktop matching reference) ── */}
      <div className="relative z-10 max-w-[1580px] mx-auto">
        {/* ══════════════════════════════════════════════════════════════
            TOP HEADER AREA — THREE-COLUMN BALANCED COMPOSITION
           ══════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10 mb-12 sm:mb-16">
          {/* A. Top-Left Heading */}
          <div className="max-w-[660px]">
            {/* Small Brand Orange Uppercase Label */}
            <p className="text-[#FF4D0A] text-[11px] sm:text-[12px] font-bold tracking-[0.24em] uppercase font-sans mb-3 sm:mb-4">
              CLIENT PARTNERSHIPS
            </p>

            {/* Main Editorial Heading in Light Theme */}
            <h2 className="font-sans text-[44px] sm:text-[60px] md:text-[74px] lg:text-[80px] xl:text-[88px] font-black leading-[0.96] tracking-[-0.04em] text-[#111111]">
              <span className="block text-[#111111]">Strong</span>
              <span className="block text-[#111111]">partnerships.</span>
              <span className="block text-[#FF4D0A]">Meaningful</span>
              <span className="block text-[#8E8E93]">progress.</span>
            </h2>
          </div>

          {/* B. Right-Side Description & C. Carousel Arrow Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between lg:justify-end gap-6 sm:gap-10 pb-1">
            {/* Supporting Description in Refined Dark Gray */}
            <p className="text-[#666666] text-[14.5px] sm:text-[15.5px] lg:text-[16px] leading-[1.7] font-normal font-sans max-w-[460px]">
              We work closely with businesses to build stronger digital foundations, more effective campaigns and long-term working relationships.
            </p>

            {/* Circular Carousel Controls in Light Theme */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canScrollPrev}
                aria-label="Previous clients"
                className="w-12 h-12 rounded-full border border-[#E5E7EB] hover:border-[#FF4D0A] bg-white hover:bg-[#FF4D0A] text-[#111111] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm disabled:opacity-30 disabled:border-[#E5E7EB] disabled:hover:bg-white disabled:hover:text-[#111111] disabled:cursor-not-allowed group cursor-pointer select-none"
              >
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canScrollNext}
                aria-label="Next clients"
                className="w-12 h-12 rounded-full border border-[#E5E7EB] hover:border-[#FF4D0A] bg-white hover:bg-[#FF4D0A] text-[#111111] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm disabled:opacity-30 disabled:border-[#E5E7EB] disabled:hover:bg-white disabled:hover:text-[#111111] disabled:cursor-not-allowed group cursor-pointer select-none"
              >
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            HORIZONTAL CLIENT LOGO CAROUSEL (LIGHT THEME CARDS)
           ══════════════════════════════════════════════════════════════ */}
        <div
          ref={scrollContainerRef}
          tabIndex={0}
          role="region"
          aria-label="Trusted client logos carousel"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onFocus={() => {
            isPausedRef.current = true;
          }}
          onBlur={() => {
            isPausedRef.current = false;
          }}
          onTouchStart={() => {
            isPausedRef.current = true;
          }}
          onTouchEnd={() => {
            isPausedRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
          }}
          className="flex items-center gap-4 overflow-x-auto pb-5 pt-1 select-none focus:outline-none no-scrollbar"
        >
          {CLIENTS.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              data-client-card
              className="w-[210px] sm:w-[225px] lg:w-[calc((100%-80px)/6)] h-[155px] sm:h-[165px] lg:h-[174px] shrink-0 rounded-[18px] border border-[#EAEAEA] hover:border-[#FF4D0A]/50 bg-white p-2.5 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(255,77,10,0.12)] hover:-translate-y-1.5 group cursor-pointer"
            >
              {/* Inner Logo Container */}
              <div className="w-full h-full rounded-[14px] border border-[#F0F0F0] group-hover:border-[#FF4D0A]/30 bg-[#FAFAF8] group-hover:bg-white transition-all duration-300 flex items-center justify-center p-4 relative overflow-hidden">
                {/* Vector SVG Logo */}
                <div
                  data-client-logo
                  className="w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.06]"
                >
                  {client.renderLogo()}
                </div>
                {/* Subtle orange sheen sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#FF4D0A]/[0.07] to-transparent"
                />
              </div>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════════════════════════════════════
            BOTTOM PROGRESS INDICATOR (OPTIMIZERS ORANGE ACTIVE TRACK)
           ══════════════════════════════════════════════════════════════ */}
        <div className="relative w-full h-[2.5px] bg-[#EAEAEA] rounded-full mt-6 overflow-hidden">
          {/* Active Orange Segment that moves accurately with scroll */}
          <div
            className="absolute top-0 bottom-0 rounded-full transition-all duration-150 ease-out"
            style={{
              width: `${indicatorWidth}%`,
              left: `${scrollProgress * (100 - indicatorWidth)}%`,
              backgroundColor: '#FF4D0A',
              boxShadow: '0 2px 8px rgba(255, 77, 10, 0.45)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
