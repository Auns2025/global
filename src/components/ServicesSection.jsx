import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionTransition } from '../hooks/useSectionTransition';
import LiquidButton from './LiquidButton';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Mail,
  ShoppingCart,
  Users,
  Edit3,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Optimizers Global — "Our Services" Section
 * Faithfully refined to reproduce reference.png:
 * - Luxury cream background (#FAF7F2) with soft center radial warm glow
 * - Editorial two-line headline with orange accent (#FF5500) and radiating rays
 * - Top-left & top-right handwritten annotations in Caveat font with curved SVG arrows
 * - 9 Primary services in a 3D curved perspective carousel with a large, elevated active center card
 * - Active center card features white border, intense orange glowing ring, and prominent 3-line uppercase title
 * - Circular left & right navigation chevron buttons with orange chevrons + 5 pagination dots
 * - Sleek horizontal lower supporting service row with peach icon squircles and vertical dividers
 * - Centered vibrant orange pill CTA button linking to #contact
 * - 100% semantic, selectable HTML with responsive touch & keyboard navigation
 */

const primaryServices = [
  {
    id: 'web-dev',
    title: 'WEB DEVELOPMENT',
    cardTitle: 'WEB\nDEVELOPMENT',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-05-web.webp',
    imageJpg: '/images/services/gallery/service-05-web.jpg',
    imageAlt: 'Web development and engineering on laptop with code editor',
  },
  {
    id: 'social-media',
    title: 'SOCIAL MEDIA',
    cardTitle: 'SOCIAL\nMEDIA',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-04-social.webp',
    imageJpg: '/images/services/gallery/service-04-social.jpg',
    imageAlt: 'Social media management and viral creator content on mobile phone',
  },
  {
    id: 'seo-search',
    title: 'SEO & SEARCH',
    cardTitle: 'SEO &\nSEARCH',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-03-seo.webp',
    imageJpg: '/images/services/gallery/service-03-seo.jpg',
    imageAlt: 'Search engine optimization analytics and compounding growth charts',
  },
  {
    id: 'branding-creative',
    title: 'BRANDING & CREATIVITY',
    cardTitle: 'BRANDING &\nCREATIVITY',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-06-branding.webp',
    imageJpg: '/images/services/gallery/service-06-branding.jpg',
    imageAlt: 'Brand identity design with Optimizers Global orange cards and Pantone swatches',
  },
  {
    id: 'local-seo',
    title: 'LOCAL SEO & GOOGLE BUSINESS PROFILE',
    cardTitle: 'LOCAL SEO &\nGOOGLE BUSINESS\nPROFILE',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-05-localseo.webp',
    imageJpg: '/images/services/gallery/service-05-localseo.jpg',
    imageAlt: 'Smartphone displaying verified Google Business Profile for Optimizers Global in Dubai',
  },
  {
    id: 'google-ads',
    title: 'GOOGLE ADS',
    cardTitle: 'GOOGLE\nADS',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-02-performance.webp',
    imageJpg: '/images/services/gallery/service-02-performance.jpg',
    imageAlt: 'Google Ads campaign optimization and high-intent PPC analytics on laptop',
  },
  {
    id: 'meta-ads',
    title: 'META ADS',
    cardTitle: 'META\nADS',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-07-meta-ads.webp',
    imageJpg: '/images/services/gallery/service-07-meta-ads.jpg',
    imageAlt: 'Meta advertising and scalable Facebook Instagram funnels on laptop',
  },
  {
    id: 'tiktok-ads',
    title: 'TIKTOK ADS',
    cardTitle: 'TIKTOK\nADS',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-08-tiktok.webp',
    imageJpg: '/images/services/gallery/service-08-tiktok.jpg',
    imageAlt: 'TikTok advertising and short-form viral social commerce on smartphone',
  },
  {
    id: 'whatsapp-marketing',
    title: 'WHATSAPP MARKETING',
    cardTitle: 'WHATSAPP\nMARKETING',
    actionUrl: '#contact',
    imageWebp: '/images/services/gallery/service-09-whatsapp.webp',
    imageJpg: '/images/services/gallery/service-09-whatsapp.jpg',
    imageAlt: 'WhatsApp marketing automation and direct customer nurture on green phone',
  },
];

const secondaryServices = [
  {
    id: 'sec-video',
    lines: ['VIDEO', 'PRODUCTION', '& REELS'],
    icon: Play,
    isPlayCircle: true,
  },
  {
    id: 'sec-email',
    lines: ['EMAIL', 'MARKETING'],
    icon: Mail,
  },
  {
    id: 'sec-ecom',
    lines: ['E-COMMERCE', 'MARKETING'],
    icon: ShoppingCart,
  },
  {
    id: 'sec-leads',
    lines: ['LEAD', 'GENERATION'],
    icon: Users,
  },
  {
    id: 'sec-content',
    lines: ['CONTENT', 'MARKETING'],
    icon: Edit3,
  },
  {
    id: 'sec-linkedin',
    lines: ['LINKEDIN', 'B2B', 'MARKETING'],
    customIcon: 'in',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const carouselStageRef = useRef(null);
  const secondaryRef = useRef(null);
  const ctaRef = useRef(null);
  const annotLeftRef = useRef(null);
  const annotRightRef = useRef(null);

  // Default active card is index 4 (Local SEO & Google Business Profile) matching reference.png
  const [activeIndex, setActiveIndex] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const total = primaryServices.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Gentle auto-advance with 8s interval only after initial 12s, paused on hover
  useEffect(() => {
    if (isPaused) return;
    const initialDelay = setTimeout(() => {
      const interval = setInterval(() => {
        nextSlide();
      }, 8000);
      return () => clearInterval(interval);
    }, 12000);

    return () => clearTimeout(initialDelay);
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setHasInteracted(true);
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      setHasInteracted(true);
      nextSlide();
    }
  };

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      setHasInteracted(true);
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    setTouchStartX(null);
  };

  // Scroll transition layer (Pin + Cover + Dim + 3D Tilt + Heading Reveal)
  useSectionTransition(sectionRef, { zIndex: 10, pinOut: true });

  // Coordinated GSAP ScrollTrigger entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Header Reveal
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // 2. Annotations Reveal
      const topAnnots = [annotLeftRef.current, annotRightRef.current].filter(Boolean);
      if (topAnnots.length > 0) {
        gsap.fromTo(
          topAnnots,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // 3. Carousel Stage Reveal
      if (carouselStageRef.current) {
        gsap.fromTo(
          carouselStageRef.current,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: carouselStageRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // 4. Secondary Strip Reveal
      if (secondaryRef.current) {
        gsap.fromTo(
          secondaryRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: secondaryRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // 5. CTA Button Reveal
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 94%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Our Services — Optimizers Global"
      className="relative w-full bg-[#FAF7F2] pt-5 pb-6 sm:pt-6 sm:pb-7 lg:pt-6 lg:pb-7 overflow-hidden scroll-mt-20 selection:bg-[#FF5500] selection:text-white outline-none"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* Soft Ambient Radial Warm Glow Background matching reference.png */}
      <div
        className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[1100px] h-[520px] bg-gradient-to-b from-[#FFE8D6]/60 via-[#FFF4EB]/30 to-transparent blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative">
        {/* ============================================================== */}
        {/* 1. TOP HEADER AREA (Matching reference.png)                    */}
        {/* ============================================================== */}
        <header
          ref={headerRef}
          className="flex flex-col items-center text-center relative z-20 mb-3 sm:mb-3.5"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center justify-center px-5 py-1.5 rounded-full bg-[#FFE5D3] border border-[#FFD2B8]/70 text-[#111111] text-[11px] sm:text-[11.5px] font-extrabold tracking-[0.2em] uppercase mb-2 sm:mb-2 shadow-2xs">
            <span data-st-fade className="inline-block">OUR SERVICES</span>
          </div>

          {/* Headline with 3 Orange Rays on Left */}
          <div className="relative inline-block max-w-4xl xl:max-w-5xl mx-auto mb-1">
            {/* Top Left Radiating Orange Rays (\ | /) */}
            <div
              className="hidden lg:flex items-center gap-1 absolute -top-1 -left-8 xl:-left-9 -rotate-12 pointer-events-none select-none"
              aria-hidden="true"
            >
              <span className="w-1 h-3.5 bg-[#FF5500] rounded-full rotate-[-25deg] block" />
              <span className="w-1 h-4.5 bg-[#FF5500] rounded-full block" />
              <span className="w-1 h-3.5 bg-[#FF5500] rounded-full rotate-[25deg] block" />
            </div>

            {/* Main Two-Line Headline */}
            <h2 className="text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] xl:text-[46px] font-black text-[#111111] leading-[1.1] tracking-[-0.035em] select-text">
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">
                  Complete Marketing &amp; Digital
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">
                  Growth Services for <span className="text-[#FF5500]">Modern Brands.</span>
                </span>
              </span>
            </h2>
          </div>

          {/* Supporting Copy */}
          <p className="text-[#555555] text-[13px] sm:text-[14px] leading-[1.5] font-normal max-w-2xl mx-auto select-text">
            <span data-st-fade className="block">
              A full-spectrum suite of digital, creative and performance services to
              <br className="hidden sm:inline" /> build, grow and scale your brand across global markets.
            </span>
          </p>
        </header>

        {/* ============================================================== */}
        {/* HANDWRITTEN ANNOTATIONS (Matching reference.png)               */}
        {/* ============================================================== */}
        {/* Top Left: "Build Your Brand Online" with curved arrow */}
        <aside
          ref={annotLeftRef}
          aria-hidden="true"
          className="hidden xl:flex absolute top-[105px] 2xl:top-[115px] left-[3%] 2xl:left-[4.5%] flex-col items-center pointer-events-none select-none z-20"
        >
          <span
            className="font-bold text-[23px] 2xl:text-[25px] text-[#111111] -rotate-12 transform leading-[1.15] text-center"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Build
            <br />
            Your Brand
            <br />
            Online
          </span>
          <svg
            className="w-13 h-11 text-[#111111] stroke-current ml-6 mt-1"
            viewBox="0 0 65 55"
            fill="none"
          >
            <path
              d="M 8 10 C 26 14, 46 26, 52 48"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 38 44 L 52 48 L 54 34"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </aside>

        {/* Top Right: "Drive Real Growth" with curved arrow + orange rays */}
        <aside
          ref={annotRightRef}
          aria-hidden="true"
          className="hidden xl:flex absolute top-[105px] 2xl:top-[115px] right-[3%] 2xl:right-[4.5%] flex-col items-center pointer-events-none select-none z-20"
        >
          <span
            className="font-bold text-[24px] 2xl:text-[26px] text-[#111111] -rotate-6 transform leading-[1.15] text-center"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Drive
            <br />
            Real
            <br />
            Growth
          </span>
          <div className="relative flex items-center justify-center mt-1">
            <svg
              className="w-13 h-11 text-[#111111] stroke-current"
              viewBox="0 0 65 55"
              fill="none"
            >
              <path
                d="M 54 10 C 36 14, 18 26, 12 48"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 26 44 L 12 48 L 10 34"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Radiating orange rays beside arrow tip */}
            <div className="flex items-center gap-0.5 ml-2 mt-2 -rotate-12" aria-hidden="true">
              <span className="w-1 h-3.5 bg-[#FF5500] rounded-full rotate-[-25deg] block" />
              <span className="w-1 h-4.5 bg-[#FF5500] rounded-full block" />
              <span className="w-1 h-3.5 bg-[#FF5500] rounded-full rotate-[25deg] block" />
            </div>
          </div>
        </aside>

        {/* ============================================================== */}
        {/* 2. THE 3D CURVED CAROUSEL STAGE                                */}
        {/* ============================================================== */}
        <div
          ref={carouselStageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full mb-2.5 sm:mb-3 overflow-visible select-none"
        >
          {/* Responsive CSS card step variables matching reference.png */}
          <style>{`
            :root {
              --c-step-1: 110px;
              --c-step-2: 205px;
              --c-step-3: 285px;
              --c-step-4: 355px;
            }
            @media (min-width: 640px) {
              :root {
                --c-step-1: 145px;
                --c-step-2: 270px;
                --c-step-3: 375px;
                --c-step-4: 465px;
              }
            }
            @media (min-width: 1024px) {
              :root {
                --c-step-1: 185px;
                --c-step-2: 345px;
                --c-step-3: 485px;
                --c-step-4: 605px;
              }
            }
            @media (min-width: 1280px) {
              :root {
                --c-step-1: 225px;
                --c-step-2: 410px;
                --c-step-3: 570px;
                --c-step-4: 710px;
              }
            }
          `}</style>

          {/* Stage Container calibrated to 370px height */}
          <div
            data-st-tilt
            className="relative w-full h-[325px] sm:h-[350px] lg:h-[370px] flex items-center justify-center overflow-visible"
            style={{
              perspective: '1500px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            {/* Left Circular Chevron Button */}
            <button
              onClick={() => {
                setHasInteracted(true);
                prevSlide();
              }}
              aria-label="Previous Service"
              className="absolute left-1 sm:left-3 lg:left-5 xl:left-7 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-white text-[#FF5500] border border-[#E8E1D8] shadow-[0_6px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_28px_rgba(255,85,0,0.22)] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#FF5500]"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            </button>

            {/* Right Circular Chevron Button */}
            <button
              onClick={() => {
                setHasInteracted(true);
                nextSlide();
              }}
              aria-label="Next Service"
              className="absolute right-1 sm:right-3 lg:right-5 xl:right-7 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-white text-[#FF5500] border border-[#E8E1D8] shadow-[0_6px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_28px_rgba(255,85,0,0.22)] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#FF5500]"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            </button>

            {/* 3D Curved Perspective Cards */}
            {primaryServices.map((service, idx) => {
              // Calculate circular offset distance (-4 to +4)
              let diff = idx - activeIndex;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const absDiff = Math.abs(diff);
              const isActive = diff === 0;

              // Render all 9 cards in the ribbon
              const isVisible = absDiff <= 4;
              if (!isVisible) return null;

              // Step translation calculation
              let stepX = '0px';
              if (absDiff === 1) stepX = `calc(${diff > 0 ? '' : '-'}1 * var(--c-step-1))`;
              else if (absDiff === 2) stepX = `calc(${diff > 0 ? '' : '-'}1 * var(--c-step-2))`;
              else if (absDiff === 3) stepX = `calc(${diff > 0 ? '' : '-'}1 * var(--c-step-3))`;
              else if (absDiff === 4) stepX = `calc(${diff > 0 ? '' : '-'}1 * var(--c-step-4))`;

              // Exact 3D curve parameters matching reference.png:
              // Center card: sits proudly forward (translateZ: 60px, translateY: 8px, scale 1.0)
              // Outer cards: rise upward (-6px to -18px), recede (-20px to -120px), rotate inward (-13deg to -34deg)
              const rotY = diff * -13;
              const rotZ = diff * 1.5;
              const yOffset = isActive ? 8 : 8 - Math.pow(absDiff, 1.25) * 5.5;
              const zOffset = isActive ? 60 : -(absDiff * 28);
              const scaleVal = isActive ? 1.0 : Math.max(0.64, 0.90 - absDiff * 0.07);

              // Layer hierarchy: Center is on top (z-30), neighbor cards tuck behind (z-20 down to z-5)
              const zIndexVal = isActive ? 30 : 25 - absDiff * 5;

              return (
                <div
                  key={service.id}
                  onClick={() => {
                    setHasInteracted(true);
                    setActiveIndex(idx);
                  }}
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[24px] sm:rounded-[28px] overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] w-[205px] sm:w-[230px] lg:w-[250px] h-[280px] sm:h-[315px] lg:h-[345px] ${
                    isActive
                      ? 'border-[3.5px] border-white shadow-[0_0_0_3px_#FF5500,0_10px_36px_rgba(255,85,0,0.45),0_18px_45px_rgba(0,0,0,0.14)]'
                      : 'border border-white/25 shadow-[0_10px_24px_rgba(0,0,0,0.08)] opacity-95 hover:opacity-100'
                  }`}
                  style={{
                    transform: `translate(-50%, -50%) translateX(${stepX}) translateY(${yOffset}px) translateZ(${zOffset}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scaleVal})`,
                    transformStyle: 'preserve-3d',
                    zIndex: zIndexVal,
                  }}
                >
                  <a
                    href={service.actionUrl}
                    onClick={(e) => {
                      if (!isActive) {
                        e.preventDefault();
                        setHasInteracted(true);
                        setActiveIndex(idx);
                      }
                    }}
                    className="block w-full h-full relative focus:outline-hidden"
                  >
                    {/* Photographic Visual Layer */}
                    <picture>
                      <source srcSet={service.imageWebp} type="image/webp" />
                      <img
                        src={service.imageJpg}
                        alt={service.imageAlt}
                        className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                          isActive ? 'scale-105' : 'scale-100'
                        }`}
                        loading="lazy"
                      />
                    </picture>

                    {/* Gradient Overlay Vignette at bottom */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-300 pointer-events-none ${
                        isActive
                          ? 'from-black/92 via-black/40 via-28% to-transparent opacity-95'
                          : 'from-black/88 via-black/30 via-24% to-transparent opacity-90'
                      }`}
                    />

                    {/* Bottom Card Title (100% Selectable HTML Text matching reference.png) */}
                    <div
                      className={`absolute left-3.5 right-3.5 z-10 ${
                        isActive ? 'bottom-4 sm:bottom-4.5' : 'bottom-2.5 sm:bottom-3'
                      }`}
                    >
                      <h3
                        className={`font-black uppercase tracking-tight text-white leading-[1.15] drop-shadow-md select-text whitespace-pre-line ${
                          isActive
                            ? 'text-[14px] sm:text-[15px] lg:text-[15.5px]'
                            : 'text-[10px] sm:text-[11px]'
                        }`}
                      >
                        {service.cardTitle}
                      </h3>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>

          {/* 5 Pagination Dots (Matching reference.png) */}
          <div className="flex items-center justify-center gap-2 mt-2 sm:mt-2.5">
            {[0, 1, 2, 3, 4].map((dotIdx) => {
              // In reference.png, activeIndex=4 (Local SEO) corresponds to the 1st active dot (index 0)
              const isDotActive = ((activeIndex - 4 + 5) % 5) === dotIdx;
              return (
                <button
                  key={dotIdx}
                  onClick={() => {
                    setHasInteracted(true);
                    setActiveIndex((4 + dotIdx) % total);
                  }}
                  aria-label={`Carousel page ${dotIdx + 1}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-hidden ${
                    isDotActive
                      ? 'w-2.5 h-2.5 bg-[#FF5500] shadow-xs'
                      : 'w-2 h-2 bg-[#D5CDC2] hover:bg-[#A89E90]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3. LOWER SUPPORTING SERVICE ROW (Matching reference.png)       */}
        {/* ============================================================== */}
        <div ref={secondaryRef} className="mt-3.5 sm:mt-4 max-w-[1440px] mx-auto">
          {/* Continuous Horizontal Capability Strip with Vertical Dividers */}
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-y-3 px-2 sm:px-4 py-0.5">
            {secondaryServices.map((sec, i) => {
              const IconComp = sec.icon;
              const isLast = i === secondaryServices.length - 1;
              return (
                <React.Fragment key={sec.id}>
                  {/* Single Capability Tile */}
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2.5 px-2 sm:px-3 py-0.5 rounded-xl hover:bg-white/60 transition-all duration-200 select-none cursor-pointer"
                  >
                    {/* Peach Rounded Squircle Icon Container */}
                    <div className="w-8.5 h-8.5 sm:w-9.5 sm:h-9.5 rounded-2xl bg-[#FFF1E8] border border-[#FFE2D1]/70 text-[#FF5500] group-hover:bg-[#FFE5D3] flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200">
                      {sec.customIcon ? (
                        <span className="font-black text-[13.5px] text-[#FF5500] leading-none">
                          {sec.customIcon}
                        </span>
                      ) : sec.isPlayCircle ? (
                        <div className="w-4.5 h-4.5 rounded-full border-[2px] border-[#FF5500] flex items-center justify-center">
                          <Play className="w-2 h-2 fill-[#FF5500] stroke-none ml-0.5" />
                        </div>
                      ) : (
                        <IconComp className="w-4 h-4 stroke-[2.2]" />
                      )}
                    </div>

                    {/* Bold Uppercase Title */}
                    <div className="text-left select-text">
                      {sec.lines.map((line, lIdx) => (
                        <span
                          key={lIdx}
                          className="block text-[10px] sm:text-[10.5px] font-black uppercase tracking-tight text-[#111111] leading-[1.12] group-hover:text-[#FF5500] transition-colors duration-200"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </a>

                  {/* Vertical Divider Line (Desktop only) */}
                  {!isLast && (
                    <div
                      className="hidden lg:block h-6.5 w-[1px] bg-[#E5DCD1]"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 4. PRIMARY CTA BUTTON (Matching reference.png)                 */}
        {/* ============================================================== */}
        <div ref={ctaRef} className="flex items-center justify-center mt-4 sm:mt-5">
          <LiquidButton
            as="a"
            data-st-fade
            href="#contact"
            size="none"
            fillColor="#111111"
            textColor="#FFFFFF"
            activeTextColor="#FFFFFF"
            borderColor="#FF5500"
            className="bg-gradient-to-r from-[#FF5A00] via-[#FF5500] to-[#E64800] font-extrabold text-[14.5px] sm:text-[15.5px] px-10 sm:px-12 py-3.5 shadow-[0_12px_28px_rgba(255,85,0,0.36)] hover:shadow-[0_16px_34px_rgba(255,85,0,0.48)]"
            contentClassName="gap-3"
          >
            <span className="tracking-wide uppercase font-extrabold">
              EXPLORE OUR SERVICES
            </span>
            <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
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
