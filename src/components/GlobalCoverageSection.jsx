import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionTransition } from '../hooks/useSectionTransition';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Optimizers Global — Monumental Architectural "Global Coverage / Primary Hub" Section
 * Enhanced with Cinematic Ring Zoom + Dubai Skyline Depth Parallax:
 * - Layer 1 (Background): Dubai skyline & Burj Khalifa with subtle depth parallax (/images/burj_khalifa.jpg)
 * - Layer 2 (Foreground): Monumental concentric limestone & orange architectural rings (/images/ring-transparent.webp)
 * - Parallax configuration:
 *     Start (top bottom): Rings scale 0.94 | Skyline scale 1.00, yPercent: 2
 *     Middle (center center): Rings scale 1.12 | Skyline scale 1.045, yPercent: 0
 *     End (bottom top): Rings scale 1.00 | Skyline scale 1.02, yPercent: -2
 *     Aperture transform origin: 50.05% 59.45%
 * - Three-zone desktop architecture: Left Content (21%), Center Visual Portal (62%), Right Regions (17%)
 * - 100% Real, selectable HTML typography (no text overlapping the visual)
 * - Responsive stacked editorial layout for tablet and mobile
 */

const regions = [
  'MIDDLE EAST',
  'EUROPE',
  'ASIA',
  'AFRICA',
  'AMERICAS',
];

export default function GlobalCoverageSection() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const leftBlockRef = useRef(null);
  const ringsRef = useRef(null);
  const skylineRef = useRef(null);
  const mobileRingsRef = useRef(null);
  const mobileSkylineRef = useRef(null);
  const regionRefs = useRef([]);
  const mobileRegionRefs = useRef([]);

  // Scroll transition layer (Slides in from left over ProcessSection + 3D Tilt + Heading Reveal)
  useSectionTransition(sectionRef, { zIndex: 40, pinOut: false, enterDirection: 'left' });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // In reduced motion, keep static without zoom or parallax
      return;
    }

    const ctx = gsap.context(() => {
      // ============================================================
      // 1. DESKTOP CINEMATIC PARALLAX TIMELINE (ScrollTrigger + scrub)
      // ============================================================
      if (ringsRef.current && skylineRef.current) {
        // Set initial start states centered exactly on the architectural aperture
        // Keep ring scale <= 0.98 so the outer ring is never clipped on the left/right
        gsap.set(ringsRef.current, {
          scale: 0.90,
          transformOrigin: '50.05% 59.45%',
        });
        gsap.set(skylineRef.current, {
          scale: 0.84,
          yPercent: 2,
          transformOrigin: '50.05% 59.45%',
        });

        const desktopParallaxTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        // Stage 1: START -> MIDDLE (Section Centered)
        desktopParallaxTl.to(
          ringsRef.current,
          {
            scale: 0.98,
            ease: 'power1.out',
            duration: 1,
          },
          0
        );
        desktopParallaxTl.to(
          skylineRef.current,
          {
            scale: 0.90,
            yPercent: 0,
            ease: 'power1.out',
            duration: 1,
          },
          0
        );

        // Stage 2: MIDDLE -> END (Section Leaves Viewport)
        desktopParallaxTl.to(
          ringsRef.current,
          {
            scale: 0.94,
            ease: 'power1.in',
            duration: 1,
          },
          1
        );
        desktopParallaxTl.to(
          skylineRef.current,
          {
            scale: 0.87,
            yPercent: -1.5,
            ease: 'power1.in',
            duration: 1,
          },
          1
        );
      }

      // ============================================================
      // 2. MOBILE & TABLET RESTRAINED PARALLAX TIMELINE
      // ============================================================
      if (mobileRingsRef.current && mobileSkylineRef.current) {
        gsap.set(mobileRingsRef.current, {
          scale: 0.92,
          transformOrigin: '50.05% 59.45%',
        });
        gsap.set(mobileSkylineRef.current, {
          scale: 0.86,
          yPercent: 1.0,
          transformOrigin: '50.05% 59.45%',
        });

        const mobileParallaxTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        mobileParallaxTl.to(
          mobileRingsRef.current,
          {
            scale: 0.98,
            ease: 'power1.out',
            duration: 1,
          },
          0
        );
        mobileParallaxTl.to(
          mobileSkylineRef.current,
          {
            scale: 0.90,
            yPercent: 0,
            ease: 'power1.out',
            duration: 1,
          },
          0
        );

        mobileParallaxTl.to(
          mobileRingsRef.current,
          {
            scale: 0.95,
            ease: 'power1.in',
            duration: 1,
          },
          1
        );
        mobileParallaxTl.to(
          mobileSkylineRef.current,
          {
            scale: 0.88,
            yPercent: -1.0,
            ease: 'power1.in',
            duration: 1,
          },
          1
        );
      }

      // ============================================================
      // 3. EDITORIAL TYPOGRAPHY & REGION LIST ENTRANCE REVEAL
      // ============================================================
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current || section,
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      });

      if (leftBlockRef.current) {
        entranceTl.fromTo(
          leftBlockRef.current.children,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
          }
        );
      }

      const validRegions = regionRefs.current.filter(Boolean);
      if (validRegions.length > 0) {
        entranceTl.fromTo(
          validRegions,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.5'
        );
      }

      // Mobile region list reveal triggered with the section
      const validMobileRegions = mobileRegionRefs.current.filter(Boolean);
      if (validMobileRegions.length > 0) {
        gsap.fromTo(
          validMobileRegions,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-coverage"
      ref={sectionRef}
      aria-label="Global Coverage & Primary Hub — Optimizers Global"
      className="relative w-full bg-[#F7F5F0] text-[#171717] py-12 sm:py-16 lg:py-20 xl:py-24 scroll-mt-20 lg:scroll-mt-24 overflow-hidden selection:bg-[#E26D22] selection:text-white"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* Anchor point for #about links */}
      <div id="about" className="absolute -top-20" aria-hidden="true" />

      <div className="max-w-[1580px] xl:max-w-[1740px] 2xl:max-w-[1880px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* ========================================================== */}
        {/* DESKTOP LAYOUT (lg: 1024px and above)                      */}
        {/* Dedicated 3-Zone Architecture: Left 21%, Center 62%, Right 17% */}
        {/* ========================================================== */}
        <div
          ref={containerRef}
          className="hidden lg:grid lg:grid-cols-[21%_1fr_17%] lg:items-center gap-6 xl:gap-8 2xl:gap-12 w-full bg-[#FAF1E7] border border-[#EAE2D5] rounded-[28px] xl:rounded-[36px] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.03)]"
        >
          {/* ZONE 1 — LEFT CONTENT BLOCK (100% Selectable HTML) */}
          <header
            ref={leftBlockRef}
            className="flex flex-col justify-center select-text z-20 pointer-events-auto"
          >
            {/* Eyebrow */}
            <p className="text-[#171717] font-bold text-[10.5px] xl:text-[11.5px] 2xl:text-[13px] tracking-[0.24em] uppercase mb-2 xl:mb-3">
              <span data-st-fade className="inline-block">GLOBAL FOOTPRINT</span>
            </p>

            {/* Main Heading: "UAE PRIMARY HUB." with Orange Period */}
            <h2 className="text-[30px] xl:text-[38px] 2xl:text-[46px] font-black leading-[0.90] tracking-[-0.035em] text-[#171717] mb-3 xl:mb-4">
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">UAE</span>
              </span>
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">PRIMARY</span>
              </span>
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">
                  HUB<span className="text-[#E26D22]">.</span>
                </span>
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="text-[#555555] text-[11px] xl:text-[12px] 2xl:text-[13.5px] leading-[1.55] xl:leading-[1.6] font-normal max-w-[260px] 2xl:max-w-[300px]">
              <span data-st-fade className="block">
                A strategic base for global collaboration, regional growth and market execution across key markets.
              </span>
            </p>
          </header>

          {/* ZONE 2 — CENTER ARCHITECTURAL VISUAL PORTAL (~62% Proportional Width) */}
          <div data-st-tilt className="relative aspect-[1672/941] w-full rounded-2xl xl:rounded-3xl overflow-hidden bg-[#FAF1E7] select-none pointer-events-none">
            {/* LAYER 1 — DUBAI SKYLINE & BURJ KHALIFA (Background Masked Aperture) */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden"
              style={{
                clipPath: 'ellipse(14.5% 26% at 50.05% 59.45%)',
                WebkitClipPath: 'ellipse(14.5% 26% at 50.05% 59.45%)',
              }}
            >
              <div
  ref={skylineRef}
  className="w-full h-full flex items-center justify-center will-change-transform"
>
  <img
    src="/images/burj_khalifa.jpg"
    alt="Dubai Skyline and Burj Khalifa"
    className="w-[65%] h-[65%] object-contain object-center"
  />
</div>
            </div>

            {/* LAYER 2 — CONCENTRIC ARCHITECTURAL RINGS (Foreground Aperture Cutout) */}
            <div
              ref={ringsRef}
              className="absolute inset-0 w-full h-full pointer-events-none select-none z-10 overflow-hidden will-change-transform"
            >
              <picture>
                <source
                  srcSet="/images/ring-transparent.webp"
                  type="image/webp"
                />
                <img
                  src="/images/ring-transparent.png"
                  alt="Monumental Concentric Limestone and Terracotta Arches"
                  className="w-full h-full object-contain object-center"
                />
              </picture>
            </div>
          </div>

          {/* ZONE 3 — RIGHT REGION LIST (100% Selectable HTML) */}
          <nav
            aria-label="Geographical Coverage Regions"
            className="flex flex-col justify-center select-text z-20 pointer-events-auto"
          >
            <ul data-st-fade className="list-none m-0 p-0 flex flex-col divide-y divide-[#E2DDD4]">
              {regions.map((region, idx) => (
                <li
                  key={region}
                  ref={(el) => (regionRefs.current[idx] = el)}
                  className="py-2 xl:py-2.5 2xl:py-3.5 relative flex flex-col justify-center select-text"
                >
                  <span className="text-[#171717] font-bold text-[10.5px] xl:text-[11.5px] 2xl:text-[13px] tracking-[0.22em] uppercase leading-tight">
                    {region}
                  </span>
                  {/* Subtle Orange Accent Line under AMERICAS */}
                  {idx === regions.length - 1 && (
                    <span
                      className="absolute bottom-0 left-0 w-12 xl:w-16 2xl:w-20 h-[2px] bg-[#E26D22] translate-y-[1px]"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ========================================================== */}
        {/* MOBILE & TABLET LAYOUT (< 1024px)                          */}
        {/* Dedicated stacked editorial progression with restrained parallax */}
        {/* ========================================================== */}
        <div className="block lg:hidden max-w-2xl mx-auto">
          {/* 1. Header Typography Block */}
          <header className="mb-7 sm:mb-9 text-left select-text">
            <p className="text-[#171717] font-bold text-[11px] sm:text-[12px] tracking-[0.24em] uppercase mb-2">
              <span data-st-fade className="inline-block">GLOBAL FOOTPRINT</span>
            </p>
            <h2 className="text-[36px] sm:text-[46px] font-black leading-[0.92] tracking-[-0.035em] text-[#171717] mb-3">
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">UAE</span>
              </span>
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">PRIMARY</span>
              </span>
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">
                  HUB<span className="text-[#E26D22]">.</span>
                </span>
              </span>
            </h2>
            <p className="text-[#555555] text-[14px] sm:text-[15px] leading-relaxed font-normal max-w-md">
              <span data-st-fade className="block">
                A strategic base for global collaboration, regional growth and market execution across key markets.
              </span>
            </p>
          </header>

          {/* 2. Central Architectural Visual Card with 2-Layer Depth Parallax */}
          <div data-st-tilt className="relative w-full aspect-[1672/941] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EAE2D5] shadow-sm mb-9 bg-[#FAF1E7] select-none pointer-events-none">
            {/* Mobile Layer 1 — Background Skyline Masked Aperture */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden"
              style={{
                clipPath: 'ellipse(14.5% 26% at 50.05% 59.45%)',
                WebkitClipPath: 'ellipse(14.5% 26% at 50.05% 59.45%)',
              }}
            >
              <div
                ref={mobileSkylineRef}
                className="w-full h-full will-change-transform"
              >
                <img
                  src="/images/burj_khalifa.jpg"
                  alt="Dubai Skyline and Burj Khalifa"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Mobile Layer 2 — Foreground Concentric Rings with aperture */}
            <div
              ref={mobileRingsRef}
              className="absolute inset-0 w-full h-full pointer-events-none select-none z-10 overflow-hidden will-change-transform"
            >
              <picture>
                <source
                  srcSet="/images/ring-transparent.webp"
                  type="image/webp"
                />
                <img
                  src="/images/ring-transparent.png"
                  alt="Concentric Rings Foreground"
                  className="w-full h-full object-contain object-center"
                />
              </picture>
            </div>
          </div>

          {/* 3. Geographical Region List */}
          <nav aria-label="Geographical Coverage Regions Mobile" className="select-text">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-4 h-[2px] bg-[#E26D22] rounded-full inline-block" />
              <span className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.2em] text-[#E26D22]">
                Key International Markets
              </span>
            </div>

            <ul className="divide-y divide-[#EAE6DE] border-t border-b border-[#EAE6DE]">
              {regions.map((region, idx) => (
                <li
                  key={region}
                  ref={(el) => (mobileRegionRefs.current[idx] = el)}
                  className="py-3.5 sm:py-4 flex items-center justify-between relative select-text"
                >
                  <span className="text-[#171717] font-bold text-[12.5px] sm:text-[13.5px] tracking-[0.2em] uppercase leading-none">
                    {region}
                  </span>
                  <span className="text-[#999999] text-[12px] font-medium tracking-normal">
                    0{idx + 1}
                  </span>
                  {/* Subtle Orange Accent Line under AMERICAS */}
                  {idx === regions.length - 1 && (
                    <span
                      className="absolute bottom-0 left-0 w-16 sm:w-20 h-[2px] bg-[#E26D22] translate-y-[1px]"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
