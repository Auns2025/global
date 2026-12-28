import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { PRIMARY_SERVICES, SERVICE_CATEGORIES } from '../data/servicesData';
import { ABOUT_ROUTE, CONTACT_ROUTE, PRIVACY_ROUTE, navigateTo } from '../utils/navigation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const GLOBAL_WHATSAPP_URL =
  'https://wa.me/97141234567?text=Hello%20Optimizers%20Global%20Team%2C%20I%20would%20like%20to%20discuss%20digital%20marketing%20services%20for%20my%20business.';

const CONNECTED_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We begin with your business goals, target audiences and existing digital presence.',
  },
  {
    number: '02',
    title: 'Prioritize',
    description:
      'We identify the services and channels that best match your objectives, resources and opportunities.',
  },
  {
    number: '03',
    title: 'Execute',
    description:
      'Our specialists coordinate the agreed marketing, creative and technical work.',
  },
  {
    number: '04',
    title: 'Improve',
    description:
      'We review performance, share insights and make informed adjustments over time.',
  },
];

const BUSINESS_NEEDS = [
  {
    number: '01',
    title: 'Improve Search Visibility',
    description: 'SEO, local search, content strategy and website improvements.',
    anchor: 'seo',
  },
  {
    number: '02',
    title: 'Generate More Qualified Inquiries',
    description: 'Google Ads, Meta Ads, landing pages, conversion tracking and lead follow-up.',
    anchor: 'lead-generation',
  },
  {
    number: '03',
    title: 'Build a Stronger Brand',
    description: 'Brand identity, social media strategy, creative design and video content.',
    anchor: 'branding-design',
  },
  {
    number: '04',
    title: 'Improve Your Website Experience',
    description: 'Website development, UI/UX, performance optimization and conversion-focused design.',
    anchor: 'website-development',
  },
  {
    number: '05',
    title: 'Reach Business Decision-Makers',
    description: 'LinkedIn B2B marketing, targeted campaigns and relevant professional content.',
    anchor: 'linkedin-b2b',
  },
  {
    number: '06',
    title: 'Support E-commerce Growth',
    description: 'Shopify, product SEO, paid advertising, email marketing and conversion optimization.',
    anchor: 'ecommerce-marketing',
  },
];

const WHY_REASONS = [
  {
    number: '01',
    title: 'Strategy Before Activity',
    description:
      'We focus on understanding your business before recommending campaigns or platforms.',
  },
  {
    number: '02',
    title: 'Connected Digital Capabilities',
    description:
      'Our work brings marketing, creative and technical disciplines into one coordinated approach.',
  },
  {
    number: '03',
    title: 'Transparent Communication',
    description:
      'We believe clients should understand the reasoning behind recommendations and the work being delivered.',
  },
  {
    number: '04',
    title: 'Evidence-Led Improvement',
    description:
      'Tracking, testing and review help guide ongoing decisions.',
  },
  {
    number: '05',
    title: 'Flexible Service Planning',
    description:
      'Individual services or integrated engagements can be scoped around your priorities.',
  },
  {
    number: '06',
    title: 'Long-Term Growth Mindset',
    description:
      'We focus on building useful digital foundations and sustainable working relationships.',
  },
];

const SERVICES_FAQS = [
  {
    id: 'srv-faq-01',
    question: 'What digital marketing services does Optimizers Global provide?',
    answer:
      'Optimizers Global provides SEO, Google Ads, Meta Ads, TikTok Ads, social media marketing, website development, branding, content marketing, lead generation, WhatsApp marketing, email marketing, e-commerce marketing and video production services.',
  },
  {
    id: 'srv-faq-02',
    question: 'Can I hire Optimizers Global for one service only?',
    answer:
      'Yes. Businesses can discuss an individual service or a broader combination of services. The recommended scope depends on their goals, requirements and available resources.',
  },
  {
    id: 'srv-faq-03',
    question: 'Does Optimizers Global provide international SEO services?',
    answer:
      "International SEO is among the agency's stated capabilities. The appropriate strategy depends on the target markets, website structure, languages, search demand and competitive conditions.",
  },
  {
    id: 'srv-faq-04',
    question: 'Can SEO and paid advertising work together?',
    answer:
      'Yes. SEO and paid advertising can support different parts of the customer journey. A coordinated strategy can align search intent, landing pages, messaging and measurement.',
  },
  {
    id: 'srv-faq-05',
    question: 'Does Optimizers Global develop WordPress and Shopify websites?',
    answer:
      "Yes. WordPress, Shopify and custom website development are included in the agency's web development capabilities, with the exact project scope agreed before work begins.",
  },
  {
    id: 'srv-faq-06',
    question: 'Can I request a digital marketing consultation?',
    answer:
      "Yes. You can use the website's consultation or contact page to share your business goals and discuss which services may be relevant.",
  },
  {
    id: 'srv-faq-07',
    question: 'How do I know which services my business needs?',
    answer:
      'The starting point is to understand your objectives, audience, current digital presence and available budget. From there, the team can discuss relevant channels and possible next steps.',
  },
  {
    id: 'srv-faq-08',
    question: 'Do you guarantee Google rankings or advertising results?',
    answer:
      'No specific ranking, lead volume or revenue outcome should be assumed unless explicitly defined in a written agreement. Digital performance depends on competition, market conditions, platform behavior, budgets and execution.',
  },
];

export default function ServicesPage() {
  const pageRef = useRef(null);
  const [activeDirId, setActiveDirId] = useState(SERVICE_CATEGORIES[0].id);
  const [openFaqId, setOpenFaqId] = useState('srv-faq-01');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-srv-hero]',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '[data-srv-hero-img]',
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      const approachLine = root.querySelector('[data-srv-approach-line]');
      if (approachLine) {
        gsap.fromTo(
          approachLine,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#connected-growth', start: 'top 80%', once: true },
          }
        );
      }

      gsap.fromTo(
        '[data-srv-step]',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#connected-growth', start: 'top 80%', once: true },
        }
      );

      gsap.fromTo(
        '[data-srv-cta]',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#services-cta', start: 'top 85%', once: true },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (e, id) => {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeDirCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeDirId) || SERVICE_CATEGORIES[0];

  return (
    <div
      ref={pageRef}
      className="bg-[#FAF9F6] text-[#171717] selection:bg-[#E26D22] selection:text-white"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* =====================================================================
          SECTION 01 — HERO
         ===================================================================== */}
      <section
        id="services-hero"
        aria-label="Digital Marketing Services by Optimizers Global"
        className="pt-[118px] sm:pt-[132px] lg:pt-[148px] pb-16 sm:pb-20 lg:pb-24 border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            <div className="lg:col-span-7">
              <p
                data-srv-hero
                className="text-[#E26D22] font-bold text-[11.5px] sm:text-[12.5px] tracking-[0.22em] uppercase mb-4"
              >
                OUR SERVICES
              </p>

              <h1
                data-srv-hero
                className="text-[14px] sm:text-[15px] font-bold text-[#363636] tracking-tight mb-3"
              >
                Digital Marketing Services by Optimizers Global
              </h1>

              <p
                data-srv-hero
                className="text-[clamp(2rem,4.3vw,3.85rem)] font-extrabold text-[#171717] leading-[1.06] tracking-[-0.03em] mb-6"
              >
                Digital Expertise.{' '}
                <span className="text-[#E26D22]">Connected for Growth.</span>
              </p>

              <p
                data-srv-hero
                className="text-[#626262] text-[15.5px] sm:text-[17px] leading-[1.75] max-w-[640px] mb-4"
              >
                From SEO and paid advertising to social media, branding, web development and marketing automation, Optimizers Global brings the digital capabilities your business needs into one coordinated approach.
              </p>

              <p
                data-srv-hero
                className="text-[#171717] text-[14.5px] sm:text-[15.5px] font-semibold mb-8"
              >
                One connected team. Multiple disciplines. A strategy shaped around your business goals.
              </p>

              <div data-srv-hero className="flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(CONTACT_ROUTE);
                  }}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-all duration-200 shadow-[0_8px_24px_rgba(226,109,34,0.28)] hover:-translate-y-0.5"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#what-we-do"
                  onClick={(e) => scrollToSection(e, 'what-we-do')}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[14.5px] font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Our Services</span>
                </a>
              </div>
            </div>

            {/* Right Column: Editorial Studio Visual */}
            <div data-srv-hero-img className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl overflow-hidden">
                <img
                  src="/images/services/gallery/service-01-strategy.webp"
                  alt="Optimizers Global digital marketing strategy and multidisciplinary planning"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover block"
                />
                <div className="px-6 py-4 border-t border-[#E8E5E0] flex items-center justify-between text-[13px]">
                  <span className="font-bold text-[#171717]">15 Core Digital Disciplines</span>
                  <span className="font-semibold text-[#E26D22]">Global Positioning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — WHAT WE DO (15 Core Services Editorial Index)
         ===================================================================== */}
      <section
        id="what-we-do"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0] scroll-mt-[100px] lg:scroll-mt-[112px]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[780px] mb-12 sm:mb-16">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              WHAT WE DO
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-5">
              The Right Expertise. Working Together.
            </h2>
            <div className="space-y-3 text-[15.5px] sm:text-[16.5px] leading-[1.78] text-[#626262]">
              <p>
                Every business has different audiences, challenges and opportunities. Some need stronger search visibility. Others need more effective advertising, a better website or a connected system for turning inquiries into customers.
              </p>
              <p className="text-[#171717] font-medium">
                Our services can be delivered individually or combined into a broader digital growth strategy, based on what your business actually needs.
              </p>
            </div>
          </div>

          {/* All 15 Services — Responsive Editorial Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
            {PRIMARY_SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.anchor}
                className="group bg-[#FAF9F6] border border-[#E8E5E0] hover:border-[#E26D22]/45 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_14px_34px_rgba(226,109,34,0.08)] scroll-mt-[108px] lg:scroll-mt-[120px]"
              >
                {/* Card Top Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F0EDE8] border-b border-[#E8E5E0]">
                  <img
                    src={service.imageWebp}
                    alt={service.imageAlt}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-[#FFFFFF]/95 border border-[#E8E5E0] text-[#E26D22] text-[12px] font-extrabold tabular-nums shadow-2xs">
                    {service.number}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="h-[2px] w-6 bg-[#E26D22] rounded-full" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#626262]">
                      Service {service.number}
                    </span>
                  </div>

                  <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[#171717] group-hover:text-[#E26D22] tracking-[-0.02em] leading-[1.24] mb-3 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-[14.5px] leading-[1.7] text-[#626262] mb-5">
                    {service.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="mt-auto pt-5 border-t border-[#E8E5E0]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#626262] mb-3">
                      Core Capabilities
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-[#363636] font-medium">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-baseline gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#E26D22] shrink-0 translate-y-[-1px]"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    {service.ctaLabel && (
                      <div className="mt-5 pt-4 border-t border-[#E8E5E0] flex flex-wrap items-center justify-between gap-3">
                        <a
                          href="#capability-directory"
                          onClick={(e) => {
                            setActiveDirId(service.directoryCategoryId || SERVICE_CATEGORIES[0].id);
                            scrollToSection(e, 'capability-directory');
                          }}
                          className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#E26D22] hover:text-[#171717] transition-colors"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>

                        {service.id === 'website-development' && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <a
                              href="/services/wordpress-development"
                              onClick={(e) => {
                                e.preventDefault();
                                navigateTo('/services/wordpress-development');
                              }}
                              className="inline-flex items-center gap-1 text-[13px] font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
                            >
                              <span>WordPress Development</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                            <a
                              href="/services/shopify-development"
                              onClick={(e) => {
                                e.preventDefault();
                                navigateTo('/services/shopify-development');
                              }}
                              className="inline-flex items-center gap-1 text-[13px] font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
                            >
                              <span>Shopify Development</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                            <a
                              href="/services/custom-web-development"
                              onClick={(e) => {
                                e.preventDefault();
                                navigateTo('/services/custom-web-development');
                              }}
                              className="inline-flex items-center gap-1 text-[13px] font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
                            >
                              <span>Custom Web Development</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — FULL CAPABILITY DIRECTORY (10 Categories)
         ===================================================================== */}
      <section
        id="capability-directory"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0] scroll-mt-[100px] lg:scroll-mt-[112px]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[780px] mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              OUR CAPABILITIES
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em] mb-4">
              One Connected Team. A Complete Digital Toolkit.
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#626262]">
              Explore the capabilities behind our work—from strategy and technical implementation to creative production, advertising and customer engagement.
            </p>
          </div>

          {/* Desktop Tabbed Directory (>= 1024px) */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-8">
            <div aria-label="Service capability categories" className="lg:col-span-4 border-r border-[#E8E5E0] pr-6 space-y-1">
              {SERVICE_CATEGORIES.map((cat) => {
                const isSelected = activeDirId === cat.id;
                return (
                  <div
                    key={cat.id}
                    onMouseEnter={() => setActiveDirId(cat.id)}
                    className={`w-full px-4 py-3 rounded-xl text-left flex items-center justify-between gap-3 cursor-default ${
                      isSelected
                        ? 'bg-[#FFF0E5] text-[#E26D22] font-bold'
                        : 'text-[#363636] font-medium'
                    }`}
                  >
                    <span className="flex items-baseline gap-3 text-[14px]">
                      <span className="text-[11.5px] font-bold tabular-nums text-[#E26D22]">
                        {cat.number}
                      </span>
                      <span>{cat.title}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              id={`dir-panel-${activeDirCategory.id}`}
              role="tabpanel"
              className="lg:col-span-8 pl-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E8E5E0]">
                <div>
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block mb-1">
                    CATEGORY {activeDirCategory.number}
                  </span>
                  <h3 className="text-[24px] font-extrabold text-[#171717]">
                    {activeDirCategory.title}
                  </h3>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeDirCategory.subcategories.map((sub) => (
                  <li key={sub.id}>
                    {sub.isPublished ? (
                      <a
                        href={sub.route}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(sub.route);
                        }}
                        className="px-4 py-3.5 rounded-xl bg-[#FFF0E5] border border-[#E26D22]/40 text-[14.5px] font-bold text-[#E26D22] hover:text-[#171717] flex items-center justify-between gap-2 transition-colors"
                      >
                        <span>{sub.title}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="px-4 py-3.5 rounded-xl bg-[#FAF9F6] border border-[#E8E5E0] text-[14.5px] font-semibold text-[#171717]">
                        {sub.title}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mobile & Tablet Accordion Directory (< 1024px) */}
          <div className="lg:hidden divide-y divide-[#E8E5E0] border border-[#E8E5E0] bg-[#FFFFFF] rounded-2xl overflow-hidden">
            {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.id} className="px-5 py-4">
                  <div className="flex items-baseline gap-3 mb-3 cursor-default">
                    <span className="text-[12px] font-bold text-[#E26D22] tabular-nums">
                      {cat.number}
                    </span>
                    <h3 className="text-[15.5px] font-bold text-[#171717]">{cat.title}</h3>
                  </div>
                  <div id={`mob-dir-${cat.id}`} className="space-y-2.5">
                      <ul className="space-y-2">
                        {cat.subcategories.map((sub) => (
                          <li key={sub.id}>
                            {sub.isPublished ? (
                              <a
                                href={sub.route}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateTo(sub.route);
                                }}
                                className="px-3.5 py-2.5 rounded-lg bg-[#FFF0E5] border border-[#E26D22]/40 text-[14px] font-bold text-[#E26D22] flex items-center justify-between gap-2"
                              >
                                <span>{sub.title}</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              </a>
                            ) : (
                              <div className="px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E8E5E0] text-[14px] font-medium text-[#171717]">
                                {sub.title}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — CONNECTED GROWTH APPROACH
         ===================================================================== */}
      <section
        id="connected-growth"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[760px] mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              HOW OUR SERVICES WORK TOGETHER
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em] mb-4">
              One Strategy. Every Channel Connected.
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#626262]">
              A website, an advertising campaign or an SEO strategy can create value on its own. But stronger opportunities often emerge when digital channels share a clear business objective and support the same customer journey.
            </p>
          </div>

          <div className="relative pt-4">
            <div
              data-srv-approach-line
              aria-hidden="true"
              className="hidden lg:block h-[2px] bg-[#E26D22] mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {CONNECTED_STEPS.map((step) => (
                <div
                  key={step.number}
                  data-srv-step
                  className="border-t-2 border-[#E26D22] lg:border-t-0 pt-5 lg:pt-0"
                >
                  <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block mb-2">
                    {step.number}
                  </span>
                  <h3 className="text-[20px] font-extrabold text-[#171717] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.75] text-[#626262]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — BUSINESS NEEDS
         ===================================================================== */}
      <section
        id="business-needs"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[760px] mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              SOLUTIONS BUILT AROUND YOUR GOALS
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em] mb-4">
              Different Challenges. The Right Combination of Expertise.
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#626262]">
              Your priorities determine the approach. Our team helps identify which digital capabilities may be most useful at your current stage of growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E8E5E0]">
            {BUSINESS_NEEDS.map((goal) => (
              <a
                key={goal.number}
                href={`#${goal.anchor}`}
                onClick={(e) => scrollToSection(e, goal.anchor)}
                className="group p-7 sm:p-8 bg-[#FFFFFF] border-r border-b border-[#E8E5E0] hover:bg-[#FAF9F6] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[12px] font-bold text-[#E26D22] tabular-nums block mb-3">
                    {goal.number}
                  </span>
                  <h3 className="text-[19px] font-extrabold text-[#171717] group-hover:text-[#E26D22] transition-colors mb-2.5">
                    {goal.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.7] text-[#626262]">
                    {goal.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#171717] group-hover:text-[#E26D22] transition-colors">
                  <span>Explore Relevant Service</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — INTERNATIONAL DIGITAL MARKETING
         ===================================================================== */}
      <section
        id="global-marketing"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase">
                A GLOBAL PERSPECTIVE
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em]">
                Strategies Shaped Around Your Market and Audience.
              </h2>
              <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#626262] pt-2">
                <p>
                  Digital marketing is not one-size-fits-all. Customer behavior, competition, search intent, platform preferences and business priorities vary between markets.
                </p>
                <p>
                  Optimizers Global approaches each project with research-led planning and connected specialist capabilities. Whether your business is focused on a local audience, regional expansion or international opportunities, we work to understand the market before recommending a strategy.
                </p>
                <p className="text-[#171717] font-medium">
                  Our UAE business foundation and multidisciplinary experience inform how we approach digital marketing challenges across different business environments.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8">
                <svg
                  viewBox="0 0 560 230"
                  className="w-full h-auto"
                  fill="none"
                  role="img"
                  aria-label="Editorial global meridian diagram representing research-led market adaptation"
                >
                  <line x1="24" y1="115" x2="536" y2="115" stroke="#E8E5E0" strokeWidth="1.2" />
                  <ellipse cx="280" cy="115" rx="225" ry="90" stroke="#E8E5E0" strokeWidth="1.2" />
                  <ellipse cx="280" cy="115" rx="140" ry="90" stroke="#E8E5E0" strokeWidth="1.2" />
                  <path d="M 304 115 Q 220 55 125 82" stroke="#E26D22" strokeWidth="1.8" strokeDasharray="4 4" />
                  <path d="M 304 115 Q 385 60 462 88" stroke="#3DADEC" strokeWidth="1.8" strokeDasharray="4 4" />
                  <circle cx="304" cy="115" r="12" fill="#E26D22" fillOpacity="0.16" />
                  <circle cx="304" cy="115" r="5" fill="#E26D22" />
                </svg>

                <div className="mt-4 pt-4 border-t border-[#E8E5E0] flex flex-wrap gap-4 text-[13px]">
                  <a
                    href="/about-us"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(ABOUT_ROUTE);
                    }}
                    className="font-semibold text-[#171717] hover:text-[#E26D22] underline underline-offset-4 transition-colors"
                  >
                    About Optimizers Global
                  </a>
                  <span className="text-[#D0C9BE]" aria-hidden="true">•</span>
                  <a
                    href="/#portfolio"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#portfolio');
                    }}
                    className="font-semibold text-[#171717] hover:text-[#E26D22] underline underline-offset-4 transition-colors"
                  >
                    Case Studies
                  </a>
                  <span className="text-[#D0C9BE]" aria-hidden="true">•</span>
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(PRIVACY_ROUTE);
                    }}
                    className="font-semibold text-[#171717] hover:text-[#E26D22] underline underline-offset-4 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — WHY OPTIMIZERS GLOBAL
         ===================================================================== */}
      <section
        id="why-services"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                WHY OPTIMIZERS GLOBAL
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em] mb-5">
                Specialist Thinking. Connected Execution.
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#626262]">
                A strong digital marketing partner should bring clarity to decisions, consistency to execution and meaningful visibility into performance.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
              {WHY_REASONS.map((reason) => (
                <div
                  key={reason.number}
                  className="group py-6 flex items-baseline gap-4 transition-colors"
                >
                  <span className="text-[13px] font-bold text-[#E26D22] tabular-nums shrink-0">
                    {reason.number}
                  </span>
                  <div>
                    <h3 className="text-[17.5px] font-bold text-[#171717] group-hover:text-[#E26D22] transition-colors mb-1.5">
                      {reason.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#626262]">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 — SERVICES FAQ
         ===================================================================== */}
      <section
        id="services-faq"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[720px] mb-10 sm:mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em]">
              Questions About Our Digital Marketing Services.
            </h2>
          </div>

          <div className="divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
            {SERVICES_FAQS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    id={`${faq.id}-trigger`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E26D22] rounded-lg cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[13px] font-bold text-[#E26D22] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[16.5px] sm:text-[18px] font-bold transition-colors ${
                          isOpen ? 'text-[#E26D22]' : 'text-[#171717]'
                        }`}
                      >
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E26D22]' : 'text-[#626262]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`${faq.id}-panel`}
                    role="region"
                    aria-labelledby={`${faq.id}-trigger`}
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="pl-8 sm:pl-9 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#626262] max-w-[780px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 — FINAL CTA
         ===================================================================== */}
      <section
        id="services-cta"
        className="py-20 sm:py-24 lg:py-28 bg-[#FAF9F6]"
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <p
            data-srv-cta
            className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-4"
          >
            LET&apos;S TALK STRATEGY
          </p>

          <h2
            data-srv-cta
            className="text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.03em] mb-5"
          >
            Not Sure Where to Start?{' '}
            <span className="text-[#E26D22]">Let&apos;s Find the Right Direction.</span>
          </h2>

          <p
            data-srv-cta
            className="text-[#626262] text-[15.5px] sm:text-[17.5px] leading-[1.75] max-w-[660px] mx-auto mb-9"
          >
            Tell us about your business, your goals and the challenges you want to solve. We&apos;ll help you explore which digital marketing capabilities may be the right fit.
          </p>

          <div
            data-srv-cta
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(CONTACT_ROUTE);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[15px] font-bold tracking-wide shadow-[0_10px_28px_rgba(226,109,34,0.3)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={GLOBAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[15px] font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
