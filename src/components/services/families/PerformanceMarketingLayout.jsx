import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, BarChart3, Target, TrendingUp } from 'lucide-react';
import { CONTACT_ROUTE, navigateTo } from '../../../utils/navigation';
import {
  ServiceBreadcrumb,
  ServiceFaqAccordion,
  ServiceFinalCta,
  ServiceRelatedLinks,
  useServicePageAnimations,
} from '../ServiceSharedPrimitives';
import AdvertisingServiceExperience from '../AdvertisingServiceExperience';

function GoogleAdsPremiumVisual({ route }) {
  const visualRef = useRef(null);
  const [activeKeyword, setActiveKeyword] = useState('Dubai SEO');
  const [activeChannel, setActiveChannel] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      if (route === '/services/google-ads') {
        gsap.from('[data-ads-panel]', { y: 18, rotateX: 4, opacity: 0, duration: 0.75, stagger: 0.08, ease: 'power3.out' });
        gsap.fromTo('[data-ads-bar]', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.9, stagger: 0.07, ease: 'power3.out' });
        gsap.from('[data-ads-status]', { scale: 0.7, opacity: 0, duration: 0.45, stagger: 0.1, delay: 0.45, ease: 'back.out(1.6)' });
      }
      if (route === '/services/google-search-ads') {
        gsap.from('[data-search-stage]', { y: 12, opacity: 0, duration: 0.55, stagger: 0.12, ease: 'power2.out' });
        gsap.fromTo('[data-search-path]', { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 1, ease: 'power2.out' });
      }
      if (route === '/services/performance-max') {
        gsap.from('[data-pmax-channel]', { scale: 0.92, opacity: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out' });
        gsap.fromTo('[data-pmax-path]', { strokeDashoffset: 160 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.06, ease: 'power2.out' });
      }
    }, visualRef);

    return () => ctx.revert();
  }, [route]);

  if (route === '/services/google-search-ads') {
    const keywords = ['Dubai SEO', 'SEO agency', 'local search'];
    return (
      <div ref={visualRef} className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-5 sm:p-6 shadow-[0_18px_50px_rgba(23,23,23,0.06)]">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#626262] mb-3">Illustrative search journey</div>
        <div data-search-stage className="border border-[#D8D4CC] rounded-full px-4 py-3 flex items-center gap-3">
          <span className="w-4 h-4 border-2 border-[#626262] rounded-full" />
          <span className="text-[14px] font-semibold text-[#171717]">{activeKeyword}</span>
        </div>
        <div data-search-stage className="mt-4 border-t border-[#E8E5E0] pt-4">
          <div className="text-[12px] text-[#626262] mb-2">Sponsored result preview</div>
          <div className="border-l-4 border-[#E26D22] pl-4 py-2">
            <div className="text-[#4285F4] text-[15px] font-bold">Optimizers Global | Digital Growth</div>
            <div className="text-[12.5px] text-[#626262] mt-1">Strategic search campaigns aligned with high-intent queries.</div>
          </div>
        </div>
        <div data-search-stage className="mt-4 flex flex-wrap gap-2">
          {keywords.map((keyword) => (
            <button key={keyword} type="button" onClick={() => setActiveKeyword(keyword)} className={`px-3 py-2 rounded-full border text-[12px] font-bold transition-colors ${activeKeyword === keyword ? 'bg-[#171717] text-white border-[#171717]' : 'bg-[#FAF9F6] text-[#626262] border-[#E8E5E0]'}`}>{keyword}</button>
          ))}
        </div>
        <svg data-search-stage className="w-full h-16 mt-3" viewBox="0 0 500 70" fill="none" aria-hidden="true">
          <path data-search-path="true" d="M20 35 C140 35, 150 35, 250 35 S360 35, 480 35" stroke="#E26D22" strokeWidth="2" strokeDasharray="120" />
          <circle cx="20" cy="35" r="4" fill="#E26D22" /><circle cx="480" cy="35" r="4" fill="#171717" />
        </svg>
        <div data-search-stage className="grid grid-cols-3 gap-2 text-center">
          {['Search intent', 'Ad relevance', 'Conversion'].map((stage, index) => (
            <div key={stage} className="rounded-lg border border-[#E8E5E0] bg-[#FAF9F6] p-2 text-[11.5px] font-bold text-[#626262]">{index + 1}. {stage}</div>
          ))}
        </div>
      </div>
    );
  }

  if (route === '/services/performance-max') {
    const channels = ['Search', 'YouTube', 'Display', 'Shopping', 'Gmail', 'Discover', 'Maps'];
    return (
      <div ref={visualRef} className="relative overflow-hidden bg-[#171717] text-white border border-[#303030] rounded-2xl p-5 sm:p-6 shadow-[0_18px_50px_rgba(23,23,23,0.12)]">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFAD78] mb-5">Illustrative PMax ecosystem</div>
        <div className="relative min-h-[250px]">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 250" fill="none" aria-hidden="true">
            {channels.map((_, index) => (
              <path key={index} data-pmax-path="true" d={`M250 125 C ${120 + index * 22} ${50 + (index % 3) * 38}, ${170 + index * 18} ${20 + (index % 2) * 160}, ${70 + (index % 4) * 120} ${40 + (index % 3) * 68}`} stroke="#E26D22" strokeOpacity={index === activeChannel ? '1' : '.35'} strokeWidth={index === activeChannel ? '2.5' : '1.5'} strokeDasharray="160" />
            ))}
          </svg>
          <button type="button" data-pmax-channel className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-2 border-[#E26D22] bg-[#242424] text-[12px] font-extrabold shadow-[0_0_40px_rgba(226,109,34,.18)]">Campaign<br />Hub</button>
          {channels.map((channel, index) => (
            <button
              key={channel}
              type="button"
              data-pmax-channel
              onClick={() => setActiveChannel(index)}
              className={`absolute px-2.5 py-2 rounded-lg border text-[10.5px] font-bold transition-colors ${activeChannel === index ? 'bg-[#E26D22] border-[#E26D22] text-white' : 'bg-[#242424] border-[#484848] text-[#D8D4CC]'}`}
              style={{ left: `${12 + (index % 4) * 26}%`, top: `${8 + Math.floor(index / 4) * 68}%` }}
            >
              {channel}
            </button>
          ))}
        </div>
        <div className="mt-2 rounded-xl border border-[#484848] bg-[#242424] px-4 py-3 text-[12px] text-[#D8D4CC]">Automated distribution preview: <span className="font-bold text-white">{channels[activeChannel]}</span>. Placement is illustrative, not guaranteed.</div>
      </div>
    );
  }

  return (
    <div ref={visualRef} className="bg-[#171717] text-white border border-[#303030] rounded-2xl p-5 sm:p-6 shadow-[0_18px_50px_rgba(23,23,23,0.12)]">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#303030]">
        <span className="text-[12px] font-bold">Campaign Performance</span>
        <span data-ads-status className="text-[10.5px] text-[#8BE09A] border border-[#3C6F46] rounded-full px-2.5 py-1">Active · Demo data</span>
      </div>
      <div data-ads-panel className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {[['Clicks', '12.4K'], ['Impressions', '284K'], ['Conversions', '684'], ['Conv. rate', '5.5%']].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-[#242424] border border-[#3A3A3A] p-3">
            <div className="text-[10.5px] text-[#AAA]">{label}</div>
            <div className="text-[16px] font-extrabold mt-1">{value}</div>
          </div>
        ))}
      </div>
      <div data-ads-panel className="rounded-xl bg-[#242424] border border-[#3A3A3A] p-4">
        <div className="flex items-end gap-2 h-24">
          {[52, 68, 61, 82, 74, 91, 78, 96].map((height, index) => (
            <div key={index} data-ads-bar className="flex-1 rounded-t-sm bg-[#E26D22]" style={{ height: `${height}%`, opacity: 0.45 + index * 0.07 }} />
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[10.5px] text-[#AAA]"><span>Conversion trend</span><span>Illustrative 30-day view</span></div>
      </div>
      <div data-ads-panel className="mt-3 grid grid-cols-3 gap-2">
        {['Search', 'Shopping', 'PMax'].map((channel, index) => (
          <div key={channel} className="rounded-lg border border-[#3A3A3A] bg-[#242424] px-2 py-2.5 text-[11px] text-center"><span data-ads-status className="inline-block w-1.5 h-1.5 rounded-full bg-[#8BE09A] mr-1.5" />{channel}</div>
        ))}
      </div>
    </div>
  );
}

/**
 * Design Family B — Performance Marketing
 * Suitable for Paid Search, Performance Max, YouTube, Meta, TikTok, LinkedIn Ads, CRO & Catalog Ads.
 */
export default function PerformanceMarketingLayout({ service }) {
  const pageRef = useRef(null);
  const [selectedStage, setSelectedStage] = useState(0);
  useServicePageAnimations(pageRef, service.route);

  const bespokeRoutes = new Set([
    '/services/youtube-ads',
    '/services/meta-ads',
    '/services/facebook-ads',
    '/services/instagram-ads',
    '/services/tiktok-ads',
    '/services/linkedin-ads',
    '/services/conversion-rate-optimization',
  ]);
  if (bespokeRoutes.has(service.route)) {
    return <AdvertisingServiceExperience service={service} />;
  }

  const campaignStages = service.campaignStages || [
    { label: 'Targeting & Intent', detail: 'Audience segmentation, query mapping & placement selection' },
    { label: 'Creative & Ad Copy', detail: 'Format-native messaging, hooks & landing page alignment' },
    { label: 'Tracking & Optimization', detail: 'Conversion event verification, pacing & iterative testing' },
  ];

  return (
    <div ref={pageRef} className="bg-[#FFFFFF] text-[#171717] font-sans select-text">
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
                  <span>Campaign Scope</span>
                </a>
              </div>
            </div>

            {/* Interactive Campaign Workflow Visual */}
            <div data-srv-hero-vis className="lg:col-span-6">
              {['/services/google-ads', '/services/google-search-ads', '/services/performance-max'].includes(service.route) ? (
                <GoogleAdsPremiumVisual route={service.route} />
              ) : (
                <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center gap-2 pb-4 mb-4 border-b border-[#E8E5E0]">
                    <BarChart3 className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#171717]">
                      {service.visualLabel || `${service.title} Workflow`}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {campaignStages.map((stage, index) => (
                      <button
                        key={stage.label}
                        type="button"
                        onClick={() => setSelectedStage(index)}
                        className={`text-left p-3 rounded-xl border ${selectedStage === index ? 'border-[#E26D22] bg-[#FFF7F1]' : 'border-[#E8E5E0] bg-[#FAF9F6]'}`}
                      >
                        <div className="text-[11px] font-extrabold text-[#E26D22]">0{index + 1}</div>
                        <div className="text-[12.5px] font-bold mt-1">{stage.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* DEFINITION & STRATEGIC FIT */}
      <section id="service-definition" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              PERFORMANCE OVERVIEW
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717] mb-5">
              How {service.title} Works
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#626262] mb-4">{service.definition}</p>
            <p className="text-[15px] leading-[1.7] text-[#171717] font-medium">{service.offerSummary}</p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
              <Target className="w-5 h-5 text-[#E26D22] mb-3" aria-hidden="true" />
              <h3 className="text-[16px] font-bold text-[#171717] mb-2">Who It Is For</h3>
              <p className="text-[13.5px] leading-[1.65] text-[#626262]">{service.suitableFor}</p>
            </div>
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
              <TrendingUp className="w-5 h-5 text-[#3DADEC] mb-3" aria-hidden="true" />
              <h3 className="text-[16px] font-bold text-[#171717] mb-2">Challenges Addressed</h3>
              <ul className="space-y-1.5 text-[13.5px] text-[#626262]">
                {(service.challenges || []).map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E26D22] mt-1.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="service-capabilities" data-srv-reveal className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              CAMPAIGN EXECUTION
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
              What Is Included in {service.title}
            </h2>
          </div>

          <div className="divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0] bg-[#FFFFFF] rounded-2xl px-6">
            {(service.capabilities || []).map((cap, i) => (
              <div key={cap.title} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="text-[13px] font-extrabold text-[#E26D22]">0{i + 1}</span>
                  <h3 className="text-[16.5px] font-bold text-[#171717]">{cap.title}</h3>
                </div>
                <p className="md:col-span-8 text-[14.5px] leading-[1.65] text-[#626262]">
                  {cap.description}
                </p>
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
              OPTIMIZATION CADENCE
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#171717]">
              Structured Launch &amp; Measurement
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
              <h3 className="text-[18px] font-bold text-[#171717] mb-2">Channel Differentiation</h3>
              <p className="text-[14.5px] leading-[1.7] text-[#626262]">{service.differentiation}</p>
            </div>
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
              <h3 className="text-[18px] font-bold text-[#171717] mb-3">Budget, Scope &amp; Delivery Factors</h3>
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
           <ServiceFaqAccordion faqs={service.faqs} heading={`${service.title} FAQs`} bgClass="bg-[#FAF9F6]" />
      
      <ServiceFinalCta serviceTitle={service.title} ctaHeading={service.ctaHeading} ctaDescription={service.ctaDescription} bgClass="bg-[#FAF9F6]" />
    </div>
  );
}
