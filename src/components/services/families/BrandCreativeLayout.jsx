import React, { useRef, useState } from 'react';
import { ArrowRight, Compass, Palette, Sparkles } from 'lucide-react';
import { CONTACT_ROUTE, navigateTo } from '../../../utils/navigation';
import {
  ServiceBreadcrumb,
  ServiceFaqAccordion,
  ServiceFinalCta,
  ServiceRelatedLinks,
  useServicePageAnimations,
} from '../ServiceSharedPrimitives';

/**
 * Design Family C — Brand & Creative
 * Suitable for Brand Identity, Logo Design, Business Branding, Graphic Design, Social Media Creatives, Campaign Creative Design.
 */
export default function BrandCreativeLayout({ service }) {
  const pageRef = useRef(null);
  const [activeSpecimen, setActiveSpecimen] = useState(0);
  useServicePageAnimations(pageRef, service.route);

  const specimens = service.specimens || [
    { label: 'Visual Identity System', detail: 'Grid proportions, mark balance & brand color hierarchy' },
    { label: 'Typography & Layout', detail: 'Editorial scale, contrast & multi-channel legibility' },
    { label: 'Asset Deliverables', detail: 'Print-ready, digital & social-format production files' },
  ];

  return (
    <div ref={pageRef} className="bg-[#FAF9F6] text-[#171717] font-sans select-text">
      {/* ART-DIRECTED EDITORIAL HERO */}
      <section id="service-hero" className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceBreadcrumb categoryTitle={service.categoryTitle} serviceTitle={service.title} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p data-srv-hero-in className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-4">
                {service.eyebrow}
              </p>
              <h1 data-srv-hero-in className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#171717] mb-6">
                {service.h1}
              </h1>
              <p data-srv-hero-in className="text-[16px] sm:text-[17px] leading-[1.7] text-[#363636] font-medium mb-4 max-w-2xl">
                {service.heroLead}
              </p>
              <p data-srv-hero-in className="text-[15px] leading-[1.75] text-[#626262] mb-8 max-w-2xl">
                {service.heroDescription}
              </p>

              <div data-srv-hero-in className="flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(CONTACT_ROUTE);
                  }}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-colors shadow-[0_8px_24px_rgba(226,109,34,0.28)]"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#service-capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('service-capabilities')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center min-h-[50px] px-7 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[14.5px] font-bold transition-colors"
                >
                  <span>Creative Deliverables</span>
                </a>
              </div>
            </div>

            {/* Creative Studio Specimen */}
            <div data-srv-hero-vis className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl overflow-hidden shadow-[0_18px_50px_rgba(23,23,23,0.06)]">
                {service.heroImage && (
                  <img
                    src={service.heroImage}
                    alt={service.heroImageAlt || `${service.title} creative studio visual`}
                    width={1200}
                    height={800}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full h-56 sm:h-64 object-cover block border-b border-[#E8E5E0]"
                  />
                )}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                      <span className="text-[12px] font-bold uppercase tracking-wider text-[#171717]">
                        Brand System Specimen
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#626262]">
                      Illustrative Direction
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {specimens.map((sp, idx) => (
                      <button
                        key={sp.label}
                        type="button"
                        onClick={() => setActiveSpecimen(idx)}
                        className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                          activeSpecimen === idx
                            ? 'bg-[#E26D22] text-white'
                            : 'bg-[#FAF9F6] text-[#626262] border border-[#E8E5E0] hover:text-[#171717]'
                        }`}
                      >
                        {sp.label}
                      </button>
                    ))}
                  </div>

                  <p className="text-[13.5px] leading-[1.6] text-[#626262] bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4">
                    {specimens[activeSpecimen]?.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEFINITION & BRAND CHALLENGES */}
      <section id="service-definition" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              CREATIVE DIRECTION
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717] mb-5">
              Purposeful {service.title}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#626262] mb-4">{service.definition}</p>
            <p className="text-[15px] leading-[1.7] text-[#171717] font-medium">{service.offerSummary}</p>
          </div>

          <div className="lg:col-span-5 bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#E26D22]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>When Brands Need This</span>
            </div>
            <p className="text-[14px] leading-[1.65] text-[#363636]">{service.suitableFor}</p>
            <ul className="space-y-2 pt-3 border-t border-[#E8E5E0] text-[13.5px] text-[#626262]">
              {(service.challenges || []).map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#E26D22] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* DELIVERABLES GRID */}
      <section id="service-capabilities" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              CREATIVE SCOPE
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
              Deliverables &amp; Visual Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(service.capabilities || []).map((cap, idx) => (
              <div key={cap.title} className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#E26D22] mb-2">
                  Deliverable 0{idx + 1}
                </span>
                <h3 className="text-[17px] font-bold text-[#171717] mb-2">{cap.title}</h3>
                <p className="text-[14px] leading-[1.65] text-[#626262]">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATIVE PROCESS & SCOPE FACTORS */}
      <section id="service-process" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              DESIGN WORKFLOW
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
              From Discovery to Brand-Ready Assets
            </h2>
          </div>

          <div data-srv-line className="hidden lg:block h-[2px] bg-[#E26D22]/45 mb-8" aria-hidden="true" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {(service.process || []).map((step, idx) => (
              <div key={step.title} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
                <div className="text-[22px] font-extrabold text-[#E26D22] mb-2">0{idx + 1}</div>
                <h3 className="text-[16px] font-bold text-[#171717] mb-2">{step.title}</h3>
                <p className="text-[14px] leading-[1.6] text-[#626262]">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
              <h3 className="text-[18px] font-bold text-[#171717] mb-2">How This Differs From Adjacent Services</h3>
              <p className="text-[14.5px] leading-[1.7] text-[#626262]">{service.differentiation}</p>
            </div>
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
              <h3 className="text-[18px] font-bold text-[#171717] mb-3">What Affects Cost &amp; Timeline</h3>
              <ul className="space-y-2 text-[14px] text-[#626262]">
                {(service.pricingFactors || []).map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E26D22] mt-2 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ServiceRelatedLinks related={service.related} bgClass="bg-[#FFFFFF]" />

      <ServiceFaqAccordion faqs={service.faqs} heading={`${service.title} Questions, Answered Clearly.`} bgClass="bg-[#FAF9F6]" />
      <ServiceFinalCta serviceTitle={service.title} ctaHeading={service.ctaHeading} ctaDescription={service.ctaDescription} bgClass="bg-[#FAF9F6]" />
    </div>
  );
}
