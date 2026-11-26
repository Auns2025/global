import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Layers,
  Megaphone,
  Laptop,
  Search,
  MessageCircle,
  PlayCircle,
} from 'lucide-react';
import { expertiseItems } from '../data/expertise';

gsap.registerPlugin(ScrollTrigger);

function ExpertiseIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'google':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
        </svg>
      );
    case 'meta':
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
        </svg>
      );
    case 'laptop':
      return <Laptop className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'messageCircle':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'playCircle':
    default:
      return <PlayCircle className={className} aria-hidden="true" />;
  }
}

export default function ExpertiseSection() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const viewportRef = useRef(null);
  const listRef = useRef(null);
  const progressRef = useRef(null);
  const rowRefs = useRef([]);
  const activeIndexRef = useRef(-1);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const viewportEl = viewportRef.current;
    const listEl = listRef.current;
    if (!section || !viewportEl || !listEl || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    const ctx = gsap.context(() => {
      // 1. INTRO ENTRANCE (fade + slide up once when section enters viewport)
      if (introRef.current) {
        const headingLines = introRef.current.querySelectorAll('[data-exp-line]');
        const fadeEls = introRef.current.querySelectorAll('[data-exp-intro-fade]');

        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        });

        introTl
          .fromTo(
            headingLines,
            { yPercent: 100, willChange: 'transform' },
            { yPercent: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out' },
            0
          )
          .fromTo(
            fadeEls,
            { opacity: 0, y: 30, willChange: 'transform, opacity' },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
            0.05
          );
      }

      // Helper to animate active vs inactive row states
      const setRowActive = (idx, active, immediate = false) => {
        const row = rowRefs.current[idx];
        if (!row) return;

        const bg = row.querySelector('[data-exp-bg]');
        const thumb = row.querySelector('[data-exp-thumb]');
        const desc = row.querySelector('[data-exp-desc]');
        const texts = row.querySelectorAll('[data-exp-text]');
        const mutedTexts = row.querySelectorAll('[data-exp-muted]');
        const iconBox = row.querySelector('[data-exp-icon-box]');
        const dur = immediate ? 0 : 0.35;

        if (active) {
          gsap.to(row, { opacity: 1, scale: 1, duration: dur, ease: 'power3.out', overwrite: 'auto' });
          if (bg) {
            gsap.to(bg, { scaleY: 1, opacity: 1, duration: dur, ease: 'power3.out', overwrite: 'auto' });
          }
          if (texts.length) {
            gsap.to(texts, { color: '#FFFFFF', duration: dur, ease: 'power3.out' });
          }
          if (mutedTexts.length) {
            gsap.to(mutedTexts, { color: 'rgba(255,255,255,0.88)', duration: dur, ease: 'power3.out' });
          }
          if (iconBox) {
            gsap.to(iconBox, {
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: '#FFFFFF',
              borderColor: 'rgba(255,255,255,0.35)',
              duration: dur,
              ease: 'power3.out',
            });
          }
          if (thumb && !isMobile) {
            gsap.to(thumb, {
              maxWidth: 90,
              marginRight: 16,
              opacity: 1,
              scaleX: 1,
              duration: dur,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          }
          if (desc) {
            gsap.to(desc, { opacity: 1, x: 0, duration: dur, ease: 'power3.out', overwrite: 'auto' });
          }
        } else {
          if (bg) {
            gsap.to(bg, { scaleY: 0, opacity: 0, duration: dur, ease: 'power3.out', overwrite: 'auto' });
          }
          if (texts.length) {
            gsap.to(texts, { color: '#1A1A1A', duration: dur, ease: 'power3.out' });
          }
          if (mutedTexts.length) {
            gsap.to(mutedTexts, { color: '#7A675E', duration: dur, ease: 'power3.out' });
          }
          if (iconBox) {
            gsap.to(iconBox, {
              backgroundColor: 'rgba(242,106,27,0.1)',
              color: '#F26A1B',
              borderColor: 'rgba(242,106,27,0.22)',
              duration: dur,
              ease: 'power3.out',
            });
          }
          if (thumb && !isMobile) {
            gsap.to(thumb, {
              maxWidth: 0,
              marginRight: 0,
              opacity: 0,
              scaleX: 0.7,
              duration: dur,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          }
          if (desc) {
            gsap.to(desc, { opacity: 0, x: 20, duration: dur, ease: 'power3.out', overwrite: 'auto' });
          }
        }
      };

      // Initialize all rows inactive, then activate row 0 immediately
      rowRefs.current.forEach((_, i) => setRowActive(i, false, true));
      activeIndexRef.current = 0;
      setRowActive(0, true, true);

      // Update active row & distance-based opacity/scale based on viewport center
      const updateCenterHighlight = () => {
        const vpRect = viewportEl.getBoundingClientRect();
        const vpCenter = vpRect.top + vpRect.height / 2;
        const maxDist = vpRect.height * 0.55 || 280;

        let closestIdx = 0;
        let minDist = Infinity;
        const distances = [];

        rowRefs.current.forEach((row, idx) => {
          if (!row) return;
          const r = row.getBoundingClientRect();
          const rowCenter = r.top + r.height / 2;
          const dist = Math.abs(rowCenter - vpCenter);
          distances[idx] = dist;
          if (dist < minDist) {
            minDist = dist;
            closestIdx = idx;
          }
        });

        if (closestIdx !== activeIndexRef.current) {
          if (activeIndexRef.current !== -1) {
            setRowActive(activeIndexRef.current, false, false);
          }
          activeIndexRef.current = closestIdx;
          setRowActive(closestIdx, true, false);
        }

        // Apply distance-based opacity & scale to non-active rows
        rowRefs.current.forEach((row, idx) => {
          if (!row || idx === closestIdx) return;
          const ratio = Math.min(1, (distances[idx] || 0) / maxDist);
          const targetOpacity = 0.45 - ratio * 0.25;
          const targetScale = 0.96 - ratio * 0.04;
          gsap.set(row, { opacity: targetOpacity, scale: targetScale });
        });
      };

      // 2. PIN + SCRUB LIST SCROLL
      const getScrollDistance = () =>
        Math.max(0, listEl.scrollHeight - viewportEl.clientHeight);

      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance() + 240}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: updateCenterHighlight,
        },
      });

      scrubTl.to(
        listEl,
        {
          y: () => -getScrollDistance(),
          ease: 'none',
          duration: 1,
        },
        0
      );

      if (progressRef.current) {
        scrubTl.fromTo(
          progressRef.current,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', duration: 1 },
          0
        );
      }

      updateCenterHighlight();
    }, section);

    const handleRefresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(handleRefresh);
    }
    window.addEventListener('load', handleRefresh, { once: true });

    return () => {
      window.removeEventListener('load', handleRefresh);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      aria-label="Our Expertise — Optimizers Global"
      className="relative w-full py-14 sm:py-16 lg:py-20 overflow-hidden"
      style={{
        fontFamily: "'Poppins', sans-serif",
        background: 'linear-gradient(135deg, #FFF5EE 0%, #FFF1E8 55%, #FFE7D6 100%)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* LEFT COLUMN: Sticky Text + CTA */}
          <div ref={introRef} className="lg:col-span-5 flex flex-col items-start">
            <span
              data-exp-intro-fade
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F26A1B]/12 border border-[#F26A1B]/25 text-[#F26A1B] text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-5"
            >
              OUR EXPERTISE
            </span>

            <h2 className="text-[clamp(36px,4.2vw,68px)] font-extrabold text-[#1A1A1A] leading-[1.06] tracking-[-0.03em] mb-5">
              <span className="block overflow-hidden">
                <span data-exp-line className="block">
                  Specialized Digital
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-exp-line className="block">
                  Expertise for
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-exp-line className="block text-[#F26A1B]">
                  Scalable Growth.
                </span>
              </span>
            </h2>

            <p
              data-exp-intro-fade
              className="text-[#5E4D44] text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] max-w-md mb-7"
            >
              A focused range of digital, creative and performance services designed to build stronger brands and drive measurable results.
            </p>

            <a
              data-exp-intro-fade
              href="#contact"
              className="group inline-flex items-center gap-2.5 bg-[#F26A1B] hover:bg-[#DC580E] text-white font-semibold text-[15px] px-7 py-3.5 rounded-full shadow-[0_12px_28px_rgba(242,106,27,0.3)] hover:shadow-[0_16px_34px_rgba(242,106,27,0.42)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Explore Our Expertise</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* RIGHT COLUMN: Fixed-Height Scrollable Services List + Progress Bar */}
          <div className="lg:col-span-7 relative flex items-center gap-4">
            {/* Vertical Scroll Progress Indicator */}
            <div
              className="hidden sm:block w-[3px] h-[340px] md:h-[460px] rounded-full bg-[#F26A1B]/15 overflow-hidden shrink-0"
              aria-hidden="true"
            >
              <div
                ref={progressRef}
                className="w-full h-full bg-[#F26A1B] origin-top will-change-transform"
              />
            </div>

            {/* Viewport Container with Top & Bottom Peach Gradient Fade Masks */}
            <div
              ref={viewportRef}
              className="relative flex-1 h-[340px] md:h-[520px] overflow-hidden rounded-[24px] motion-reduce:h-auto motion-reduce:overflow-visible"
            >
              {/* Top Fade Mask */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-16 md:h-24 z-20 motion-reduce:hidden"
                style={{
                  background: 'linear-gradient(to bottom, #FFF3EA 10%, rgba(255,243,234,0) 100%)',
                }}
              />

              {/* Bottom Fade Mask */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 md:h-24 z-20 motion-reduce:hidden"
                style={{
                  background: 'linear-gradient(to top, #FFEADF 10%, rgba(255,234,223,0) 100%)',
                }}
              />

              {/* Inner Scrolling List */}
              <div
                ref={listRef}
                className="py-[130px] md:py-[205px] will-change-transform motion-reduce:py-0"
              >
                {expertiseItems.map((item, idx) => (
                  <div
                    key={item.number}
                    ref={(el) => (rowRefs.current[idx] = el)}
                    className="relative h-[80px] md:h-[110px] px-4 sm:px-6 flex items-center justify-between gap-3 md:gap-5 border-b will-change-transform"
                    style={{ borderColor: 'rgba(242, 106, 27, 0.2)' }}
                  >
                    {/* Active Orange Highlight Background Bar */}
                    <div
                      data-exp-bg
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[20px] md:rounded-[24px] bg-[#F26A1B] shadow-[0_14px_34px_rgba(242,106,27,0.28)] origin-center opacity-0 scale-y-0 pointer-events-none"
                    />

                    {/* Left: Number + Category */}
                    <div className="relative z-10 flex flex-col w-20 sm:w-28 shrink-0">
                      <span
                        data-exp-muted
                        className="text-[11px] font-bold tracking-widest text-[#7A675E]"
                      >
                        {item.number}
                      </span>
                      <span
                        data-exp-muted
                        className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#7A675E] truncate"
                      >
                        {item.category}
                      </span>
                    </div>

                    {/* Center: Expandable Thumbnail Pill (Desktop) + Service Title */}
                    <div className="relative z-10 flex items-center flex-1 min-w-0">
                      <div
                        data-exp-thumb
                        aria-hidden="true"
                        className="hidden md:flex items-center justify-center h-[48px] rounded-[14px] bg-white/20 border border-white/30 text-white overflow-hidden shrink-0 origin-left"
                        style={{ maxWidth: 0, opacity: 0 }}
                      >
                        <div className="w-[90px] flex items-center justify-center">
                          <ExpertiseIcon name={item.icon} className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      <h3
                        data-exp-text
                        className="text-[24px] sm:text-[28px] md:text-[36px] xl:text-[42px] font-semibold tracking-[-0.025em] leading-none text-[#1A1A1A] truncate"
                      >
                        {item.title}
                      </h3>
                    </div>

                    {/* Right: Description (Active Fade-In on Wide Screens) + Icon */}
                    <div className="relative z-10 flex items-center gap-4 shrink-0">
                      <p
                        data-exp-desc
                        data-exp-muted
                        className="hidden xl:block max-w-[210px] text-[12px] leading-[1.45] text-[#7A675E] opacity-0"
                      >
                        {item.description}
                      </p>

                      <div
                        data-exp-icon-box
                        className="w-9 h-9 md:w-11 md:h-11 rounded-full border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'rgba(242, 106, 27, 0.1)',
                          borderColor: 'rgba(242, 106, 27, 0.22)',
                          color: '#F26A1B',
                        }}
                      >
                        <ExpertiseIcon name={item.icon} className="w-4 h-4 md:w-5 md:h-5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
