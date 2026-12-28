import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown, ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_ROUTE, navigateTo } from '../utils/navigation';

/**
 * Shared editorial layout for Optimizers Global legal documentation pages
 * (Privacy Policy, Terms and Conditions).
 */
export default function LegalDocumentLayout({
  eyebrow,
  title,
  description,
  companyLabel = 'Optimizers Global',
  lastUpdated = 'August 2026',
  routePath,
  tocItems,
  children,
}) {
  const heroRef = useRef(null);
  const tocRef = useRef(null);
  const [activeId, setActiveId] = useState(tocItems[0]?.id || '');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Restrained entrance animation for hero + TOC only; legal body stays immediately readable
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.children,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      if (tocRef.current) {
        gsap.fromTo(
          tocRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, delay: 0.15, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    });

    return () => ctx.revert();
  }, [routePath]);

  // Scroll directly to hash on initial load if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        setActiveId(targetId);
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } else {
      setActiveId(tocItems[0]?.id || '');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [routePath, tocItems]);

  // Lightweight IntersectionObserver + scroll fallback to highlight active section cleanly
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const sectionElements = tocItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: 0,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [tocItems]);

  const handleTocClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState({}, '', `${routePath}#${id}`);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FAF9F6] text-[#171717] pt-[112px] sm:pt-[124px] lg:pt-[136px] pb-20 sm:pb-24 lg:pb-28 selection:bg-[#E26D22] selection:text-white"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* PAGE HERO — EDITORIAL INTRODUCTION */}
        <header ref={heroRef} className="max-w-[880px] pb-10 sm:pb-12 lg:pb-14 border-b border-[#E8E5E0]">
          <p className="text-[#E26D22] font-bold text-[11px] sm:text-[12px] tracking-[0.22em] uppercase mb-4">
            {eyebrow}
          </p>

          <h1 className="text-[clamp(2.25rem,5.2vw,4.75rem)] font-extrabold text-[#171717] leading-[1.03] tracking-[-0.035em] mb-5">
            {title}<span className="text-[#E26D22]">.</span>
          </h1>

          <p className="text-[#626262] text-[15.5px] sm:text-[18px] lg:text-[19px] leading-[1.65] font-normal max-w-[700px] mb-7">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] sm:text-[14px] text-[#626262]">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF0E5] text-[#E26D22] font-semibold">
              {companyLabel}
            </span>
            <span className="text-[#D4CFC7]" aria-hidden="true">•</span>
            <span className="font-medium text-[#626262]">Last updated: {lastUpdated}</span>
          </div>
        </header>

        {/* MOBILE & TABLET EXPANDABLE TABLE OF CONTENTS (< 1024px) */}
        <div className="lg:hidden mt-8 mb-6">
          <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              aria-expanded={mobileTocOpen}
              aria-controls="mobile-legal-toc"
              className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E26D22]"
            >
              <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#171717]">
                On this page
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#E26D22] transition-transform duration-200 ${
                  mobileTocOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileTocOpen && (
              <nav
                id="mobile-legal-toc"
                aria-label={`${title} Table of Contents`}
                className="px-5 pb-4 pt-1 border-t border-[#E8E5E0]"
              >
                <ul className="space-y-1">
                  {tocItems.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => handleTocClick(e, item.id)}
                          className={`flex items-center gap-3 py-2 px-2.5 rounded-lg text-[14px] transition-colors ${
                            isActive
                              ? 'bg-[#FFF0E5] text-[#E26D22] font-semibold'
                              : 'text-[#626262] hover:text-[#171717]'
                          }`}
                        >
                          <span className="text-[12px] font-bold text-[#E26D22] w-6 shrink-0">
                            {item.number}
                          </span>
                          <span>{item.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </div>
        </div>

        {/* TWO-COLUMN EDITORIAL LAYOUT (DESKTOP >= 1024px) */}
        <div className="mt-8 lg:mt-14 flex flex-col lg:flex-row lg:items-start gap-10 xl:gap-16">
          {/* LEFT COLUMN — STICKY TABLE OF CONTENTS (approx 25-28%) */}
          <aside
            ref={tocRef}
            className="hidden lg:block lg:w-[27%] lg:max-w-[300px] shrink-0 lg:sticky lg:top-[116px] lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto pr-2"
            aria-label="Table of contents"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#626262] mb-4">
              On this page
            </p>
            <nav aria-label={`${title} Sections`}>
              <ul className="border-l border-[#E8E5E0] space-y-0.5">
                {tocItems.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleTocClick(e, item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`group flex items-baseline gap-2.5 pl-4 pr-2 py-1.5 text-[13px] xl:text-[13.5px] leading-[1.45] transition-colors border-l-2 -ml-[1px] ${
                          isActive
                            ? 'border-[#E26D22] text-[#E26D22] font-semibold'
                            : 'border-transparent text-[#626262] hover:text-[#171717] hover:border-[#D0C9BE]'
                        }`}
                      >
                        <span
                          className={`text-[11px] font-bold tabular-nums shrink-0 ${
                            isActive ? 'text-[#E26D22]' : 'text-[#9A948C] group-hover:text-[#E26D22]'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* RIGHT COLUMN — LEGAL CONTENT (approx 68-72%, max-w-800px) */}
          <article className="w-full lg:flex-1 max-w-[800px]">
            {children}
          </article>
        </div>
      </div>
    </div>
  );
}

/**
 * Shared Optimizers Global contact details block used on legal documentation pages.
 */
export function LegalContactCard() {
  return (
    <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-xl divide-y divide-[#E8E5E0]">
      <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#626262]">
          Brand
        </span>
        <span className="text-[15px] font-semibold text-[#171717]">
          Optimizers Global (Optimizers Global LLC)
        </span>
      </div>

      <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#626262] inline-flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
          Contact Page
        </span>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            navigateTo(CONTACT_ROUTE);
          }}
          className="text-[15px] font-semibold text-[#171717] hover:text-[#E26D22] transition-colors inline-flex items-center gap-1.5"
        >
          <span>Submit an Inquiry (/contact)</span>
        </a>
      </div>

      <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#626262] inline-flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
          UAE Business Hub
        </span>
        <span className="text-[15px] font-medium text-[#171717]">
          Office JVC, Dubai, United Arab Emirates
        </span>
      </div>

      <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#626262] inline-flex items-center gap-2">
          <Phone className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
          Phone (UAE Hub)
        </span>
        <a
          href="tel:+97141234567"
          className="text-[15px] font-semibold text-[#171717] hover:text-[#E26D22] transition-colors"
        >
          +971 4 123 4567
        </a>
      </div>

      <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#626262] inline-flex items-center gap-2">
          <Mail className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
          Email
        </span>
        <a
          href="mailto:info@optimizersglobal.com"
          className="text-[15px] font-semibold text-[#171717] hover:text-[#E26D22] transition-colors break-all"
        >
          info@optimizersglobal.com
        </a>
      </div>

      <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#626262] inline-flex items-center gap-2">
          <MessageCircle className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
          WhatsApp
        </span>
        <a
          href="https://wa.me/97141234567"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[15px] font-semibold text-[#171717] hover:text-[#E26D22] transition-colors inline-flex items-center gap-1.5"
        >
          <span>+971 4 123 4567</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#E26D22]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
