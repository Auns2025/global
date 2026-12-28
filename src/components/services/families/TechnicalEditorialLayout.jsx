import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { CONTACT_ROUTE, navigateTo } from '../../../utils/navigation';
import {
  ServiceBreadcrumb,
  ServiceFaqAccordion,
  ServiceFinalCta,
  ServiceRelatedLinks,
  useServicePageAnimations,
} from '../ServiceSharedPrimitives';

/**
 * Design Family A — Technical Editorial
 * Suitable for Technical SEO, Website Speed, UI/UX Architecture, AI Search, Automation & CRM Systems.
 */
export default function TechnicalEditorialLayout({ service }) {
  const pageRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState(0);
  useServicePageAnimations(pageRef, service.route);

  const layers = service.architectureLayers || [
    { label: 'Audit & Diagnostics', detail: 'Baseline structure, bottlenecks & configuration review' },
    { label: 'Architecture & Rules', detail: 'Schema, routing, workflows & technical standards' },
    { label: 'Implementation & QA', detail: 'Verified deployment, monitoring & handover' },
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
                  <span>Explore Capabilities</span>
                </a>
              </div>
            </div>

            {/* Technical Blueprint Hero Visual */}
            <div data-srv-hero-vis className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl overflow-hidden shadow-[0_18px_50px_rgba(23,23,23,0.06)]">
                <div className="px-5 py-3.5 bg-[#FAF9F6] border-b border-[#E8E5E0] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#171717]">
                      {service.visualLabel || `${service.title} Architecture`}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#626262] bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-0.5 rounded-full">
                    Illustrative System View
                  </span>
                </div>

                {service.heroImage && (
                  <div className="border-b border-[#E8E5E0] bg-[#FAF9F6]">
                    <img
                      src={service.heroImage}
                      alt={service.heroImageAlt || `${service.title} visual overview`}
                      width={1200}
                      height={750}
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      className="w-full h-48 sm:h-56 object-cover block"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap gap-2 pb-2">
                    {layers.map((layer, idx) => (
                      <button
                        key={layer.label}
                        type="button"
                        onClick={() => setActiveLayer(idx)}
                        className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                          activeLayer === idx
                            ? 'bg-[#171717] text-white'
                            : 'bg-[#FAF9F6] text-[#626262] border border-[#E8E5E0] hover:text-[#171717]'
                        }`}
                      >
                        {layer.label}
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22] mb-1">
                      Layer 0{activeLayer + 1} Focus
                    </div>
                    <div className="text-[15px] font-bold text-[#171717] mb-1">
                      {layers[activeLayer]?.label}
                    </div>
                    <p className="text-[13.5px] leading-[1.6] text-[#626262]">
                      {layers[activeLayer]?.detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT THE SERVICE IS & WHO IT IS FOR */}
      <section id="service-definition" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              TECHNICAL OVERVIEW
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717] mb-5">
              What Is {service.title}?
            </h2>
            <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#626262]">
              <p>{service.definition}</p>
              <p className="text-[#171717] font-medium">{service.offerSummary}</p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#E26D22]">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Suitable For</span>
            </div>
            <p className="text-[14px] leading-[1.65] text-[#363636]">{service.suitableFor}</p>
            <div className="pt-3 border-t border-[#E8E5E0] space-y-2.5">
              {(service.challenges || []).map((c) => (
                <div key={c} className="flex items-start gap-2.5 text-[13.5px] text-[#626262]">
                  <CheckCircle2 className="w-4 h-4 text-[#E26D22] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES & DELIVERABLES */}
      <section id="service-capabilities" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              WHAT IS INCLUDED
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717] mb-3">
              Core Capabilities &amp; Technical Scope
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(service.capabilities || []).map((cap, idx) => (
              <div key={cap.title} className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 border-t-2 border-t-[#E26D22]">
                <div className="text-[12px] font-extrabold text-[#E26D22] mb-2">
                  0{idx + 1}
                </div>
                <h3 className="text-[17px] font-bold text-[#171717] mb-2">{cap.title}</h3>
                <p className="text-[14px] leading-[1.65] text-[#626262]">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW & PROCESS */}
      <section id="service-process" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              IMPLEMENTATION PROCESS
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
              How We Execute {service.title}
            </h2>
          </div>

          <div data-srv-line className="hidden lg:block h-[2px] bg-[#E26D22]/45 mb-8" aria-hidden="true" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(service.process || []).map((step, i) => (
              <div key={step.title} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
                <div className="text-[22px] font-extrabold text-[#E26D22] mb-2">0{i + 1}</div>
                <h3 className="text-[16.5px] font-bold text-[#171717] mb-2">{step.title}</h3>
                <p className="text-[14px] leading-[1.6] text-[#626262]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFFERENTIATION & SCOPE FACTORS */}
      <section id="service-differentiation" data-srv-reveal className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#E26D22] mb-3">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>How It Differs From Adjacent Services</span>
            </div>
            <h3 className="text-[20px] font-bold text-[#171717] mb-3">
              Choosing the Right Scope
            </h3>
            <p className="text-[14.5px] leading-[1.7] text-[#626262]">
              {service.differentiation}
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8">
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#E26D22] mb-3">
              COST &amp; DELIVERY FACTORS
            </p>
            <h3 className="text-[20px] font-bold text-[#171717] mb-4">
              What Affects Scope &amp; Timeline
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#626262]">
              {(service.pricingFactors || []).map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E26D22] mt-2 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

     <ServiceRelatedLinks related={service.related} bgClass="bg-[#FAF9F6]" />
<ServiceFaqAccordion faqs={service.faqs} heading={`${service.title} Questions, Answered Clearly.`} bgClass="bg-[#FFFFFF]" />
<ServiceFinalCta serviceTitle={service.title} ctaHeading={service.ctaHeading} ctaDescription={service.ctaDescription} bgClass="bg-[#FFFFFF]" />
    </div>
  );
}
