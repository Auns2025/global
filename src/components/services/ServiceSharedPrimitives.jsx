import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, ChevronRight, MessageCircle } from 'lucide-react';
import { CONTACT_ROUTE, SERVICES_ROUTE, navigateTo } from '../../utils/navigation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useServicePageAnimations(containerRef, keyDep) {
  useEffect(() => {
    const bespokePaidRoutes = [
      '/services/youtube-ads',
      '/services/meta-ads',
      '/services/facebook-ads',
      '/services/instagram-ads',
      '/services/tiktok-ads',
      '/services/linkedin-ads',
      '/services/conversion-rate-optimization',
    ];
    const bespokeSocialRoutes = [
      '/services/facebook-marketing',
      '/services/instagram-marketing',
      '/services/tiktok-marketing',
      '/services/youtube-marketing',
      '/services/linkedin-marketing',
      '/services/snapchat-marketing',
      '/services/social-media-management',
      '/services/community-management',
    ];
    if (bespokePaidRoutes.includes(keyDep) || bespokeSocialRoutes.includes(keyDep)) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-srv-hero-in]', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-srv-hero-vis]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const sections = gsap.utils.toArray('[data-srv-reveal]');
      sections.forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.from('[data-srv-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '[data-srv-line]',
          start: 'top 86%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef, keyDep]);
}

export function ServiceBreadcrumb({ categoryTitle, serviceTitle }) {
  return (
    <nav
      aria-label="Breadcrumb"
      data-srv-hero-in
      className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#626262] mb-6"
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
        href="/services"
        onClick={(e) => {
          e.preventDefault();
          navigateTo(SERVICES_ROUTE);
        }}
        className="hover:text-[#E26D22] transition-colors"
      >
        Services
      </a>
      {categoryTitle && (
        <>
          <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
          <span className="text-[#626262]">{categoryTitle}</span>
        </>
      )}
      <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
      <span className="text-[#171717] font-semibold">{serviceTitle}</span>
    </nav>
  );
}

export function ServiceFaqAccordion({ faqs = [], heading = 'Frequently Asked Questions', bgClass = 'bg-[#FAF9F6]' }) {
  const [openIdx, setOpenIdx] = useState(0);

  if (!faqs.length) return null;

  return (
    <section id="service-faq" data-srv-reveal className={`py-16 sm:py-20 lg:py-24 ${bgClass} border-b border-[#E8E5E0]`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717]">
            {heading}
          </h2>
        </div>

        <div className="divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0] bg-[#FFFFFF] rounded-2xl px-5 sm:px-7">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const triggerId = `srv-faq-${idx}-trigger`;
            const panelId = `srv-faq-${idx}-panel`;
            return (
              <div key={faq.q} className="py-5">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#E26D22]' : 'text-[#626262]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="pt-3 pr-6 text-[14.5px] leading-[1.7] text-[#626262]"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceRelatedLinks({ related = [], bgClass = 'bg-[#FFFFFF]' }) {
  if (!related.length) return null;

  return (
    <section id="service-related" data-srv-reveal className={`py-16 sm:py-20 ${bgClass} border-b border-[#E8E5E0]`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
            CONNECTED CAPABILITIES
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
            Related Optimizers Global Services
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <a
              key={item.href + item.title}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(item.href);
              }}
              className="group bg-[#FAF9F6] border border-[#E8E5E0] hover:border-[#E26D22] rounded-2xl p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <h3 className="text-[16.5px] font-bold text-[#171717] group-hover:text-[#E26D22] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#626262] mb-4">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#171717] group-hover:text-[#E26D22] transition-colors">
                <span>Explore Service</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceFinalCta({ serviceTitle, ctaHeading, ctaDescription, bgClass = 'bg-[#FAF9F6]' }) {
  const whatsappHref = `https://wa.me/97141234567?text=${encodeURIComponent(
    `Hello Optimizers Global Team, I would like to discuss ${serviceTitle}.`
  )}`;

  return (
    <section id="service-cta" data-srv-reveal className={`py-20 sm:py-24 lg:py-28 ${bgClass}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-4">
          START THE CONVERSATION
        </p>
        <h2 className="text-[30px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] mb-5">
          {ctaHeading || `Ready to Plan ${serviceTitle}?`}
        </h2>
        <p className="text-[16px] leading-[1.7] text-[#626262] max-w-2xl mx-auto mb-8">
          {ctaDescription ||
            'Share your business objectives, current setup, and priorities with our team to explore a practical, structured approach.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo(CONTACT_ROUTE);
            }}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[15px] font-bold tracking-wide transition-colors shadow-[0_10px_28px_rgba(226,109,34,0.28)]"
          >
            <span>Get Free Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[15px] font-bold tracking-wide transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
            <span>Discuss on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
