import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { expertiseItems } from '../data/expertise';

gsap.registerPlugin(ScrollTrigger);

function ExpertiseIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'layers':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="7" width="12" height="12" rx="3" fill="#1E1E24" />
          <rect x="6" y="4.5" width="12" height="12" rx="3" fill="#FF9500" />
          <rect x="9" y="2.5" width="12" height="12" rx="3" fill="#F26A1B" />
          <circle cx="15" cy="8.5" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case 'social':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M16.5 6.5L7.5 12l9 5.5"
            stroke="#1E293B"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="6" r="3.2" fill="#F26A1B" />
          <circle cx="7" cy="12" r="3.4" fill="#FF3B6B" />
          <circle cx="17" cy="18" r="3.2" fill="#FFB800" />
        </svg>
      );
    case 'googleAds':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M3.27 16.5L9.9 5.02a2.18 2.18 0 0 1 3.78 2.18L7.05 18.68a2.18 2.18 0 0 1-3.78-2.18Z"
            fill="#FBBC04"
          />
          <path
            d="M20.73 16.5L14.1 5.02a2.18 2.18 0 0 0-3.78 2.18l6.63 11.48a2.18 2.18 0 0 0 3.78-2.18Z"
            fill="#4285F4"
          />
          <circle cx="5.16" cy="17.59" r="2.22" fill="#34A853" />
        </svg>
      );
    case 'metaAds':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M6.8 6.5c-2.55 0-4.3 2.55-4.3 5.55 0 2.7 1.35 4.45 3.35 4.45 1.75 0 2.95-1.25 4.55-3.85l1.6-2.6 1.6 2.6c1.6 2.6 2.8 3.85 4.55 3.85 2 0 3.35-1.75 3.35-4.45 0-3-1.75-5.55-4.3-5.55-1.65 0-2.9 1-4.2 3.05l-1 1.6-1-1.6C9.7 7.5 8.45 6.5 6.8 6.5Z"
            stroke="#0081FB"
            strokeWidth="2.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'web':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3" fill="#EFF6FF" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M2.5 7a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3v2.2h-19V7Z" fill="#1E293B" />
          <circle cx="5.5" cy="6.6" r="0.85" fill="#FF5F56" />
          <circle cx="8" cy="6.6" r="0.85" fill="#FFBD2E" />
          <circle cx="10.5" cy="6.6" r="0.85" fill="#27C93F" />
          <rect x="5" y="11.5" width="7.5" height="5.5" rx="1.2" fill="#3B82F6" />
          <rect x="14" y="11.5" width="5" height="2.2" rx="0.8" fill="#F26A1B" />
          <rect x="14" y="14.8" width="5" height="2.2" rx="0.8" fill="#94A3B8" />
        </svg>
      );
    case 'seo':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="7" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.1" />
          <path d="M19.8 19.8l-4.2-4.2" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="7" y="11" width="1.8" height="3" rx="0.6" fill="#F59E0B" />
          <rect x="9.6" y="9" width="1.8" height="5" rx="0.6" fill="#F26A1B" />
          <rect x="12.2" y="7" width="1.8" height="7" rx="0.6" fill="#10B981" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5a9.3 9.3 0 0 0-8.02 14.01L2.75 21.25l4.88-1.28A9.3 9.3 0 1 0 12 2.5Z"
            fill="#25D366"
          />
          <path
            d="M9.45 7.95c-.22-.48-.45-.49-.66-.5h-.56c-.2 0-.51.07-.78.37-.27.3-1.02 1-1.02 2.43s1.05 2.82 1.19 3.01c.15.2 2.02 3.24 4.99 4.41 2.47.97 2.97.78 3.51.73.54-.05 1.73-.71 1.98-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.2-.56-.34-.29-.15-1.73-.85-2-.95-.27-.1-.46-.15-.66.15-.2.29-.76.95-.93 1.15-.17.2-.34.22-.63.07-.29-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.64-1.59-.9-2.15Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'videoAi':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="5.5" width="16" height="13.5" rx="3.2" fill="#F26A1B" />
          <polygon points="8.6 9.4 14 12.25 8.6 15.1" fill="#FFFFFF" />
          <path
            d="M19.5 2.5l.75 2.05 2.05.75-2.05.75-.75 2.05-.75-2.05-2.05-.75 2.05-.75.75-2.05Z"
            fill="#7C3AED"
          />
        </svg>
      );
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
              backgroundColor: '#FFFFFF',
              borderColor: '#FFFFFF',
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
              backgroundColor: '#FFFFFF',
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

      // 2. PIN + SCRUB LIST SCROLL (Disabled on short mobile landscape viewports < 560px height)
      const mm = gsap.matchMedia();

      mm.add('(min-height: 560px)', () => {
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
      });

      mm.add('(max-height: 559px)', () => {
        // Natural vertical flow without pinning or clipping on short landscape viewports
        gsap.set(viewportEl, { height: 'auto', overflow: 'visible' });
        gsap.set(listEl, { paddingTop: 0, paddingBottom: 0, y: 0 });
        const fadeMasks = viewportEl.querySelectorAll('[data-exp-fade-mask]');
        if (fadeMasks.length) gsap.set(fadeMasks, { display: 'none' });
        const progressWrap = section.querySelector('[data-exp-progress-wrap]');
        if (progressWrap) gsap.set(progressWrap, { display: 'none' });
        rowRefs.current.forEach((row) => {
          if (row) gsap.set(row, { opacity: 1, scale: 1 });
        });
      });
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
              data-exp-progress-wrap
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
                data-exp-fade-mask
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-16 md:h-24 z-20 motion-reduce:hidden"
                style={{
                  background: 'linear-gradient(to bottom, #FFF3EA 10%, rgba(255,243,234,0) 100%)',
                }}
              />

              {/* Bottom Fade Mask */}
              <div
                data-exp-fade-mask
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
                        className="hidden md:flex items-center justify-center h-[48px] rounded-[14px] bg-[#FFFFFF] border border-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] overflow-hidden shrink-0 origin-left"
                        style={{ maxWidth: 0, opacity: 0 }}
                      >
                        <div className="w-[90px] flex items-center justify-center">
                          <ExpertiseIcon name={item.icon} className="w-6 h-6" />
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
                        className="w-9 h-9 md:w-11 md:h-11 rounded-full border shadow-[0_2px_8px_rgba(0,0,0,0.05)] flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: '#FFFFFF',
                          borderColor: 'rgba(242, 106, 27, 0.22)',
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
