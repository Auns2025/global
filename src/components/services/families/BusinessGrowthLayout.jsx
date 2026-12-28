import React, { useRef, useState } from 'react';
import { ArrowRight, GitMerge, MailCheck, Users } from 'lucide-react';
import { CONTACT_ROUTE, navigateTo } from '../../../utils/navigation';
import {
  ServiceBreadcrumb,
  ServiceFaqAccordion,
  ServiceFinalCta,
  ServiceRelatedLinks,
  useServicePageAnimations,
} from '../ServiceSharedPrimitives';

/**
 * Design Family E — Business Growth
 * Suitable for Lead Generation, B2B Marketing, E-commerce Marketing, WhatsApp Marketing & Email Marketing.
 */
export default function BusinessGrowthLayout({ service }) {
  const pageRef = useRef(null);
  const [activeJourney, setActiveJourney] = useState(0);
  useServicePageAnimations(pageRef, service.route);

  const journeySteps = service.journeySteps || [
    { stage: 'Discovery & Capture', detail: 'Clear entry points, opt-in consent & intent qualification' },
    { stage: 'Nurture & Qualification', detail: 'Structured follow-ups, segmentation & value communication' },
    { stage: 'Conversion & Retention', detail: 'Handover to sales/checkout & lifecycle continuity' },
  ];

  return (
    <div ref={pageRef} className="bg-[#FAF9F6] text-[#171717] font-sans select-text">
      {/* HERO */}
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
                  <span>See Funnel Scope</span>
                </a>
              </div>
            </div>

            {/* Customer Journey & Lifecycle Panel */}
            <div data-srv-hero-vis className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-5 sm:p-6 shadow-[0_18px_50px_rgba(23,23,23,0.06)]">
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E8E5E0]">
                  <div className="flex items-center gap-2">
                    <GitMerge className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#171717]">
                      {service.visualLabel || `${service.title} Journey`}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#626262]">
                    Illustrative Funnel Flow
                  </span>
                </div>

                {service.heroImage && (
                  <div className="rounded-xl overflow-hidden border border-[#E8E5E0] mb-4">
                    <img
                      src={service.heroImage}
                      alt={service.heroImageAlt || `${service.title} customer journey`}
                      width={1200}
                      height={750}
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      className="w-full h-44 sm:h-52 object-cover block"
                    />
                  </div>
                )}

                <div className="space-y-2.5">
                  {journeySteps.map((js, idx) => (
                    <button
                      key={js.stage}
                      type="button"
                      onClick={() => setActiveJourney(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        activeJourney === idx
                          ? 'bg-[#FAF9F6] border-[#E26D22]'
                          : 'bg-[#FFFFFF] border-[#E8E5E0] hover:border-[#171717]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[13.5px] font-bold text-[#171717]">{js.stage}</span>
                        <span className="text-[11px] font-bold text-[#E26D22]">Stage 0{idx + 1}</span>
                      </div>
                      <p className="text-[12.5px] text-[#626262] mt-1">{js.detail}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEFINITION & FIT */}
      <section id="service-definition" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              GROWTH STRATEGY
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717] mb-5">
              Understanding {service.title}
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#626262] mb-4">{service.definition}</p>
            <p className="text-[15px] leading-[1.7] text-[#171717] font-medium">{service.offerSummary}</p>
          </div>

          <div className="lg:col-span-5 bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#E26D22]">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Who It Serves</span>
            </div>
            <p className="text-[14px] leading-[1.65] text-[#363636]">{service.suitableFor}</p>
            <ul className="space-y-2 pt-3 border-t border-[#E8E5E0] text-[13.5px] text-[#626262]">
              {(service.challenges || []).map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <MailCheck className="w-4 h-4 text-[#E26D22] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="service-capabilities" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              FUNNEL &amp; RETENTION SCOPE
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
              Core Capabilities &amp; Deliverables
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(service.capabilities || []).map((cap, idx) => (
              <div key={cap.title} className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6">
                <div className="text-[12px] font-extrabold text-[#E26D22] mb-2">0{idx + 1}</div>
                <h3 className="text-[17px] font-bold text-[#171717] mb-2">{cap.title}</h3>
                <p className="text-[14px] leading-[1.65] text-[#626262]">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS & DIFFERENTIATION */}
      <section id="service-process" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              DELIVERY PROCESS
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
              Structured Planning &amp; Execution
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
              <h3 className="text-[18px] font-bold text-[#171717] mb-2">Adjacent Service Distinction</h3>
              <p className="text-[14.5px] leading-[1.7] text-[#626262]">{service.differentiation}</p>
            </div>
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
              <h3 className="text-[18px] font-bold text-[#171717] mb-3">Cost &amp; Delivery Considerations</h3>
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
