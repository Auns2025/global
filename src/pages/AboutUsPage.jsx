import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, MessageCircle, Quote } from 'lucide-react';
import { navigateTo } from '../utils/navigation';

const GlobalDottedGlobe = lazy(() => import('../components/GlobalDottedGlobe'));

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CORE_VALUES = [
  {
    number: '01',
    title: 'Transparency',
    description:
      'We communicate openly about progress, challenges, decisions and performance.',
  },
  {
    number: '02',
    title: 'Accountability',
    description:
      'We take responsibility for the work we deliver and remain focused on meaningful outcomes.',
  },
  {
    number: '03',
    title: 'Evidence-Led Decisions',
    description:
      'We use research, measurement and continuous testing to guide improvements rather than relying on assumptions.',
  },
  {
    number: '04',
    title: 'Collaboration',
    description:
      'We work alongside clients, aligning creative ideas and channel execution with their wider business objectives.',
  },
  {
    number: '05',
    title: 'Continuous Improvement',
    description:
      'We question, learn, refine and adapt as audiences, markets and digital platforms evolve.',
  },
];

const EXPERTISE_GROUPS = [
  {
    number: '01',
    title: 'Growth Strategy',
    description: 'Research, positioning, campaign planning and digital growth direction.',
    href: '/#services',
  },
  {
    number: '02',
    title: 'Paid Media',
    description: 'Google Ads, Meta Ads, TikTok Ads, LinkedIn campaigns and performance optimization.',
    href: '/#services',
  },
  {
    number: '03',
    title: 'Search & Content',
    description: 'Technical SEO, local SEO, organic search strategy, content development and search visibility.',
    href: '/#services',
  },
  {
    number: '04',
    title: 'Brand & Creative',
    description: 'Brand identity, design, creative campaigns and content production.',
    href: '/#services',
  },
  {
    number: '05',
    title: 'Web Experiences',
    description: 'WordPress, Shopify, custom website development and digital experiences.',
    href: '/#website-development',
  },
  {
    number: '06',
    title: 'Marketing Automation',
    description: 'WhatsApp marketing, email journeys, lead capture and CRM-related workflows.',
    href: '/#services',
  },
  {
    number: '07',
    title: 'Video Production',
    description: 'Brand videos, short-form content, reels and creative production.',
    href: '/#services',
  },
  {
    number: '08',
    title: 'B2B Growth',
    description: 'LinkedIn marketing, lead generation and business-focused campaign strategy.',
    href: '/#contact',
  },
];

const APPROACH_STEPS = [
  {
    step: 'Step 01',
    title: 'Understand',
    description:
      'We study your business, audience, market and current digital performance to identify meaningful opportunities.',
  },
  {
    step: 'Step 02',
    title: 'Plan',
    description:
      'We develop a focused strategy that connects channels, creative direction, budgets and measurable goals.',
  },
  {
    step: 'Step 03',
    title: 'Execute',
    description:
      'Our specialists implement campaigns, content, digital experiences and technical solutions through a coordinated delivery process.',
  },
  {
    step: 'Step 04',
    title: 'Optimize',
    description:
      'We review performance, explain the results and refine strategies based on evidence, changing conditions and business priorities.',
  },
];

const WHY_OPTIMIZERS = [
  {
    number: '01',
    title: 'Strategic Thinking First',
    description:
      'We focus on understanding the commercial challenge before recommending a channel or solution.',
  },
  {
    number: '02',
    title: 'Connected Capabilities',
    description:
      'Our specialists work across paid media, search, content, design and web development, helping reduce fragmentation between disciplines.',
  },
  {
    number: '03',
    title: 'Transparent Communication',
    description:
      'We aim to make strategies, reports and decisions understandable so clients know where their resources are going.',
  },
  {
    number: '04',
    title: 'Flexible Recommendations',
    description:
      "We focus on the services that match the client's priorities instead of assuming every business needs the same package.",
  },
  {
    number: '05',
    title: 'Performance-Focused Execution',
    description:
      'We use measurement, testing and ongoing review to inform improvements.',
  },
  {
    number: '06',
    title: 'Long-Term Partnership Mindset',
    description:
      'We value collaboration, consistency and responsible growth rather than short-term activity for its own sake.',
  },
];

const TEAM_DISCIPLINES = [
  'Growth Strategists',
  'Paid Media Specialists',
  'SEO & Content Professionals',
  'Brand Designers',
  'Video Editors & Content Producers',
  'Website Developers',
  'Marketing Automation Specialists',
  'Client Relationship & Account Management',
];

const MISSION_PILLARS = [
  {
    number: '01',
    label: 'Our Mission',
    text: 'To help ambitious businesses grow through honest strategic thinking, creative execution, data-informed decisions and digital marketing that connects activity with meaningful commercial goals.',
  },
  {
    number: '02',
    label: 'Our Vision',
    text: 'To become a trusted international growth partner for brands seeking clarity, creativity and performance from one connected digital team.',
  },
  {
    number: '03',
    label: 'Our Promise',
    text: "Clear recommendations, transparent communication, specialist attention and a commitment to treating every client's business goals with care and accountability.",
  },
];

export default function AboutUsPage() {
  const pageRef = useRef(null);
  const [founderImgFailed, setFounderImgFailed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Animation A — Hero reveal
      gsap.fromTo(
        '[data-about-hero]',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '[data-about-hero-visual]',
        { opacity: 0, y: 20, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      // Animation B — Story section line drawing & chapters
      const storyLine = root.querySelector('[data-about-story-line]');
      if (storyLine) {
        gsap.fromTo(
          storyLine,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#our-story', start: 'top 78%', once: true },
          }
        );
      }

      // Animation C — Founder section
      gsap.fromTo(
        '[data-about-founder]',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#leadership', start: 'top 78%', once: true },
        }
      );

      // Animation D — Mission & Values staggered reveal
      gsap.fromTo(
        '[data-about-mission]',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#what-drives-us', start: 'top 80%', once: true },
        }
      );

      gsap.fromTo(
        '[data-about-value]',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#values', start: 'top 80%', once: true },
        }
      );

      // Animation E — Expertise rows sequential reveal
      gsap.fromTo(
        '[data-about-exp-row]',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#capabilities', start: 'top 80%', once: true },
        }
      );

      // Animation F — Approach connecting line & 4 stages
      const approachLine = root.querySelector('[data-about-approach-line]');
      if (approachLine) {
        gsap.fromTo(
          approachLine,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#approach', start: 'top 78%', once: true },
          }
        );
      }
      gsap.fromTo(
        '[data-about-approach-step]',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#approach', start: 'top 78%', once: true },
        }
      );

      // Animation G — Final CTA reveal
      gsap.fromTo(
        '[data-about-cta]',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#about-cta', start: 'top 82%', once: true },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleRouteLink = (e, target) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <div
      ref={pageRef}
      className="bg-[#FAF9F6] text-[#111111] selection:bg-[#E26D22] selection:text-white"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* =====================================================================
          SECTION 01 — HERO (Editorial Split Composition)
         ===================================================================== */}
      <section
        id="about-hero"
        aria-label="About Optimizers Global"
        className="pt-[118px] sm:pt-[132px] lg:pt-[148px] pb-16 sm:pb-20 lg:pb-24 border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* Left Column: Eyebrow, H1, Lead, Paragraph, CTAs */}
            <div className="lg:col-span-7">
              <p
                data-about-hero
                className="text-[#E26D22] font-bold text-[11.5px] sm:text-[12.5px] tracking-[0.22em] uppercase mb-4"
              >
                ABOUT OPTIMIZERS GLOBAL
              </p>

              <h1
                data-about-hero
                className="text-[clamp(2rem,4.1vw,3.65rem)] font-extrabold text-[#111111] leading-[1.08] tracking-[-0.03em] mb-4"
              >
                About Optimizers Global —{' '}
                <span className="text-[#E26D22]">An International Digital Marketing Agency</span>
              </h1>

              <p
                data-about-hero
                className="text-[19px] sm:text-[22px] lg:text-[24px] font-bold text-[#363636] leading-[1.3] tracking-[-0.015em] mb-5"
              >
                Built for Ambitious Brands. Driven by Meaningful Growth.
              </p>

              <p
                data-about-hero
                className="text-[#4A4A4A] text-[15.5px] sm:text-[17px] leading-[1.75] max-w-[630px] mb-8"
              >
                Optimizers Global is an international digital marketing agency bringing strategy, creativity, technology and performance together. We help businesses strengthen their digital presence, connect with the right audiences and turn marketing investment into measurable opportunities for growth.
              </p>

              <div data-about-hero className="flex flex-wrap items-center gap-4">
                <a
                  href="/#contact"
                  onClick={(e) => handleRouteLink(e, '/#contact')}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-all duration-200 shadow-[0_8px_24px_rgba(226,109,34,0.28)] hover:-translate-y-0.5"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/#services"
                  onClick={(e) => handleRouteLink(e, '/#services')}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#111111] text-[#111111] text-[14.5px] font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Our Services</span>
                </a>
              </div>
            </div>

            {/* Right Column: Restrained Editorial Agency Composition */}
            <div data-about-hero-visual className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-2xl p-7 sm:p-9 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="w-full h-[3px] bg-gradient-to-r from-[#E26D22] via-[#E26D22]/40 to-[#3DADEC] mb-7 rounded-full"
                />

                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
                  GLOBAL POSITIONING
                </p>

                <p className="text-[22px] sm:text-[26px] font-extrabold text-[#111111] leading-[1.25] tracking-[-0.02em] mb-6">
                  One connected team. Multiple disciplines. A global growth mindset.
                </p>

                <div className="border-t border-[#E5E2DC] pt-5 grid grid-cols-2 gap-5 text-[13px]">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#737373] mb-1">
                      Primary Hub
                    </span>
                    <span className="font-bold text-[#111111]">Dubai, UAE</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#737373] mb-1">
                      Focus
                    </span>
                    <span className="font-bold text-[#111111]">Strategy &amp; Performance</span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E2DC] flex items-center justify-between text-[12.5px] text-[#555555]">
                  <span>SEO • Paid Media • Creative • Web</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3DADEC]" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — WHO WE ARE (Asymmetric Editorial Typography)
         ===================================================================== */}
      <section
        id="who-we-are"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                WHO WE ARE
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-6">
                One Connected Team. Built Around Your Growth.
              </h2>
              <div className="hidden lg:block pt-4 border-t border-[#E5E2DC] max-w-[320px]">
                <p className="text-[13px] text-[#666666] leading-[1.65]">
                  An international digital marketing agency uniting strategic planning, specialist channel execution, and measurable commercial accountability.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A]">
              <p>
                Optimizers Global brings together strategists, performance marketers, SEO specialists, designers, content creators and developers under one connected approach.
              </p>
              <p>
                We believe effective digital marketing starts with understanding the business behind the brief. Before recommending channels, budgets or campaigns, we focus on the audience, competitive landscape, commercial objectives and opportunities that matter.
              </p>
              <p>
                Our approach combines clear strategic direction with hands-on execution across paid media, organic search, social media, branding, website development and digital experiences.
              </p>
              <p className="text-[#111111] font-medium">
                Instead of treating every service as a separate activity, we connect them around a common goal: helping clients make better marketing decisions and build sustainable business growth.
              </p>

              {/* Supporting Highlights — Editorial Horizontal Rules */}
              <div className="pt-8 mt-8 border-t border-[#E5E2DC] space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                  <h3 className="sm:col-span-5 text-[16px] font-bold text-[#111111]">
                    Strategy Before Spending
                  </h3>
                  <p className="sm:col-span-7 text-[14.5px] text-[#555555] leading-[1.65]">
                    Every recommendation should serve a defined business objective.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline pt-5 border-t border-[#F0EDE8]">
                  <h3 className="sm:col-span-5 text-[16px] font-bold text-[#111111]">
                    Creative With a Purpose
                  </h3>
                  <p className="sm:col-span-7 text-[14.5px] text-[#555555] leading-[1.65]">
                    Content and design should communicate clearly and support measurable action.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline pt-5 border-t border-[#F0EDE8]">
                  <h3 className="sm:col-span-5 text-[16px] font-bold text-[#111111]">
                    Transparent Performance
                  </h3>
                  <p className="sm:col-span-7 text-[14.5px] text-[#555555] leading-[1.65]">
                    Clients should understand what is being done, why it matters and what the results show.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — OUR STORY (Editorial Narrative + Orange Timeline Line)
         ===================================================================== */}
      <section
        id="our-story"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                OUR STORY
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-6">
                Built to Challenge the Way Agency Marketing Works.
              </h2>

              <div className="pt-4">
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#737373] mb-1">
                  Company Founding Milestone
                </span>
                <span className="text-[48px] sm:text-[56px] font-extrabold text-[#E26D22] leading-none tracking-[-0.03em]">
                  2022
                </span>
                <p className="text-[13.5px] text-[#555555] mt-2 max-w-[300px] leading-[1.6]">
                  Established with foundations in the UAE and Pakistan markets before expanding into Optimizers Global.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 relative pl-6 sm:pl-10">
              {/* Fine Animated Orange Timeline Line */}
              <div
                data-about-story-line
                aria-hidden="true"
                className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#E26D22]"
              />

              <div className="space-y-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block mb-2">
                    Chapter 01 — The Premise
                  </span>
                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A] mb-3">
                    Optimizers was founded on a straightforward belief: businesses deserve more than marketing activity, impressive presentations and reports filled with numbers that do not explain real progress.
                  </p>
                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A]">
                    Too often, brands invest in campaigns without a clear strategy, consistent ownership or meaningful visibility into performance.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E5E2DC]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block mb-2">
                    Chapter 02 — Regional Foundations
                  </span>
                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A] mb-3">
                    Our approach was shaped around doing things differently. We bring together strategic thinking, specialist execution and transparent communication so that each campaign has a purpose and every recommendation can be explained.
                  </p>
                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A]">
                    With foundations in the UAE and Pakistan markets, Optimizers has developed capabilities across performance marketing, search, social media, branding, website development and digital operations.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E5E2DC]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block mb-2">
                    Chapter 03 — Optimizers Global
                  </span>
                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A] mb-3">
                    Optimizers Global represents the next stage of that approach: bringing connected digital expertise to ambitious businesses working across markets.
                  </p>
                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#111111] font-medium">
                    Our focus remains consistent wherever we work — understand the business, recommend the right approach, execute with care and remain accountable to meaningful outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — FOUNDER AND LEADERSHIP
         ===================================================================== */}
      <section
        id="leadership"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[780px] mb-12">
            <p
              data-about-founder
              className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3"
            >
              LEADERSHIP
            </p>
            <h2
              data-about-founder
              className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em]"
            >
              Leadership Built on Clarity, Responsibility and Results.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Portrait Column */}
            <div data-about-founder className="lg:col-span-5">
              <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-2xl overflow-hidden">
                {!founderImgFailed ? (
                  <img
                    src="https://optimizers.ae/assets/images/team/owais-khan.png"
                    alt="Muhammad Owais Khan — Founder & CEO of Optimizers"
                    loading="lazy"
                    decoding="async"
                    onError={() => setFounderImgFailed(true)}
                    className="w-full aspect-[4/4.3] object-cover object-top block"
                  />
                ) : (
                  <div className="w-full aspect-[4/4.3] flex flex-col items-center justify-center p-8 text-center bg-[#F3F3F1]">
                    <span className="text-[44px] font-extrabold text-[#E26D22] tracking-tight mb-2">
                      MOK
                    </span>
                    <span className="text-[13px] font-semibold text-[#555555]">
                      Muhammad Owais Khan
                    </span>
                    <span className="text-[12px] text-[#737373] mt-1">
                      Founder &amp; CEO — Optimizers
                    </span>
                  </div>
                )}

                <div className="px-6 py-5 bg-[#FFFFFF] border-t border-[#E5E2DC]">
                  <h3 className="text-[19px] font-extrabold text-[#111111] tracking-tight">
                    Muhammad Owais Khan
                  </h3>
                  <p className="text-[13.5px] font-semibold text-[#E26D22] mt-0.5">
                    Founder &amp; CEO — Optimizers
                  </p>
                </div>
              </div>
            </div>

            {/* Pull Quote & Narrative Column */}
            <div data-about-founder className="lg:col-span-7 space-y-6">
              <blockquote className="bg-[#FAF9F6] border-l-4 border-[#E26D22] rounded-r-xl p-6 sm:p-8">
                <Quote className="w-6 h-6 text-[#E26D22] mb-3" aria-hidden="true" />
                <p className="text-[19px] sm:text-[22px] lg:text-[24px] font-bold text-[#111111] leading-[1.4] tracking-[-0.015em]">
                  “Our job isn’t to run your ads. It’s to understand your business well enough to tell you the truth — even when it’s not what you want to hear.”
                </p>
                <footer className="mt-4 text-[13.5px] font-semibold text-[#626262]">
                  — Muhammad Owais Khan
                </footer>
              </blockquote>

              <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A]">
                <p>
                  Muhammad Owais Khan founded Optimizers with the belief that digital marketing should begin with understanding a client&apos;s business, not with selling a predetermined package.
                </p>
                <p>
                  His approach emphasizes performance-focused strategy, practical consulting, transparent reporting and accountability throughout the client relationship.
                </p>
                <p>
                  Under this leadership philosophy, Optimizers has developed a multidisciplinary approach combining marketing strategy, creative services and digital technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — GLOBAL PERSPECTIVE (Distinct Editorial Meridian Graphic)
         ===================================================================== */}
      <section
        id="global-perspective"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase">
                OUR GLOBAL PERSPECTIVE
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em]">
                Rooted in the UAE. Focused on a World of Opportunity.
              </h2>

              <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A] pt-2">
                <p>
                  Our UAE primary hub connects regional market understanding with the wider opportunities of digital business.
                </p>
                <p>
                  Through integrated strategy, content, search, paid media and technology, we help organizations build digital experiences and marketing programs designed around the audiences they want to reach.
                </p>
                <p>
                  We recognize that effective international marketing requires more than translating a campaign or targeting another country. It requires understanding customer intent, cultural context, competitive dynamics, channel behavior and the way buyers make decisions.
                </p>
                <p className="text-[#111111] font-medium">
                  That is why our work starts with research and adapts to the realities of each market.
                </p>
              </div>
            </div>

            {/* Interactive 3D Dotted Globe & UAE Hub Composition */}
            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-2xl p-6 sm:p-8">
                <Suspense
                  fallback={
                    <div className="w-full h-[290px] sm:h-[340px] lg:h-[380px] flex items-center justify-center text-[13px] text-[#737373]">
                      Loading interactive globe...
                    </div>
                  }
                >
                  <GlobalDottedGlobe />
                </Suspense>

                <div className="mt-5 pt-4 border-t border-[#E5E2DC] flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#555555]">
                  <span>Global outlook grounded in research and market context</span>
                  <span className="font-semibold text-[#E26D22]">Dubai, UAE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — MISSION, VISION & PROMISE (Three Editorial Panels)
         ===================================================================== */}
      <section
        id="what-drives-us"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[720px] mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              WHAT DRIVES US
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em]">
              A Clear Purpose. A Bigger Perspective.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-[#E5E2DC]">
            {MISSION_PILLARS.map((item, idx) => (
              <div
                key={item.number}
                data-about-mission
                className={`py-8 lg:py-10 ${
                  idx < 2 ? 'lg:pr-10 lg:border-r lg:border-[#E5E2DC]' : ''
                } ${idx > 0 ? 'lg:pl-10 border-t lg:border-t-0 border-[#E5E2DC]' : ''}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[13px] font-bold text-[#E26D22] tabular-nums">
                    {item.number}
                  </span>
                  <span className="h-[2px] w-7 bg-[#E26D22]" aria-hidden="true" />
                </div>
                <h3 className="text-[22px] font-extrabold text-[#111111] tracking-tight mb-4">
                  {item.label}
                </h3>
                <p className="text-[15px] sm:text-[15.5px] leading-[1.78] text-[#4A4A4A]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — CORE VALUES (Numbered Editorial List)
         ===================================================================== */}
      <section
        id="values"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                OUR VALUES
              </p>
              <h2 className="text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em]">
                The Principles Behind Every Partnership.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.number}
                  data-about-value
                  tabIndex={0}
                  className="group py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline transition-colors focus:outline-none focus-visible:bg-[#FFFFFF] px-2 -mx-2 rounded-lg"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-4">
                    <span className="text-[14px] font-bold text-[#E26D22] tabular-nums transition-transform duration-200 group-hover:translate-x-1">
                      {val.number}
                    </span>
                    <h3 className="text-[18px] sm:text-[20px] font-bold text-[#111111] group-hover:text-[#E26D22] transition-colors">
                      {val.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-[15px] leading-[1.75] text-[#4A4A4A]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 — OUR EXPERTISE (Editorial Capability Index)
         ===================================================================== */}
      <section
        id="capabilities"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Large Typography + Contextual Internal Links */}
            <div className="lg:col-span-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                OUR CAPABILITIES
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-5">
                Specialists Across Every Stage of Digital Growth.
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#4A4A4A] mb-7">
                Our multidisciplinary team brings strategy, marketing, technology and creative production together, helping clients build a more connected digital presence.
              </p>

              <div className="flex flex-wrap gap-2.5 text-[13px]">
                <a
                  href="/#services"
                  onClick={(e) => handleRouteLink(e, '/#services')}
                  className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#E26D22] text-[#111111] font-semibold transition-colors"
                >
                  Digital Marketing Services
                </a>
                <a
                  href="/#website-development"
                  onClick={(e) => handleRouteLink(e, '/#website-development')}
                  className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#E26D22] text-[#111111] font-semibold transition-colors"
                >
                  Website Development
                </a>
                <a
                  href="/#portfolio"
                  onClick={(e) => handleRouteLink(e, '/#portfolio')}
                  className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#E26D22] text-[#111111] font-semibold transition-colors"
                >
                  Selected Work
                </a>
              </div>
            </div>

            {/* Right: Numbered Expertise Rows */}
            <div className="lg:col-span-7 divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
              {EXPERTISE_GROUPS.map((item) => (
                <a
                  key={item.number}
                  href={item.href}
                  onClick={(e) => handleRouteLink(e, item.href)}
                  data-about-exp-row
                  className="group py-5 flex items-start justify-between gap-4 hover:bg-[#FAF9F6] px-3 -mx-3 rounded-lg transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[13px] font-bold text-[#E26D22] tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="text-[17px] sm:text-[18px] font-bold text-[#111111] group-hover:text-[#E26D22] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] text-[#555555] leading-[1.65] mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#999999] group-hover:text-[#E26D22] shrink-0 mt-1 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 — OUR APPROACH (Four-Stage Horizontal Progression)
         ===================================================================== */}
      <section
        id="approach"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[760px] mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              HOW WE WORK
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-4">
              We Think Like Consultants. We Execute Like Specialists.
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#4A4A4A]">
              We believe stronger marketing starts with clear diagnosis, practical recommendations and a shared understanding of what success looks like.
            </p>
          </div>

          {/* Animated Connecting Line (Desktop) */}
          <div className="relative pt-4">
            <div
              data-about-approach-line
              aria-hidden="true"
              className="hidden lg:block h-[2px] bg-[#E26D22] mb-8"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {APPROACH_STEPS.map((stage) => (
                <div
                  key={stage.step}
                  data-about-approach-step
                  className="border-t-2 border-[#E26D22] lg:border-t-0 pt-5 lg:pt-0"
                >
                  <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block mb-2">
                    {stage.step}
                  </span>
                  <h3 className="text-[20px] font-extrabold text-[#111111] mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.75] text-[#4A4A4A]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — WHY OPTIMIZERS GLOBAL
         ===================================================================== */}
      <section
        id="why-us"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                WHY WORK WITH US
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-5">
                More Than a Service Provider. A Partner in Better Decisions.
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#4A4A4A]">
                Choosing a digital marketing partner should be about more than a long list of services. It should be about the quality of thinking, execution and accountability behind the work.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
              {WHY_OPTIMIZERS.map((item) => (
                <div key={item.number} className="py-6 flex items-baseline gap-4">
                  <span className="text-[13px] font-bold text-[#E26D22] tabular-nums shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-[17.5px] font-bold text-[#111111] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#4A4A4A]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 — OUR TEAM (Capabilities-Focused Editorial Section)
         ===================================================================== */}
      <section
        id="team"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                OUR PEOPLE
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-4">
                Different Disciplines. One Connected Team.
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#4A4A4A] mb-3">
                Our work brings together specialists across strategy, performance marketing, SEO, content, design, development and digital operations.
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#4A4A4A]">
                Each discipline contributes to a shared goal: helping clients plan, execute and improve their digital growth initiatives with clarity.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TEAM_DISCIPLINES.map((discipline, idx) => (
                <div
                  key={discipline}
                  className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-xl px-5 py-4 flex items-center gap-3.5"
                >
                  <span className="text-[12px] font-bold text-[#E26D22] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[15px] font-bold text-[#111111]">
                    {discipline}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12 — VERIFIED EXPERIENCE & CREDIBILITY
         ===================================================================== */}
      <section
        id="experience"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[820px]">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              OUR EXPERIENCE
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em] mb-5">
              Credibility Built Through Work, Not Claims.
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A] mb-4">
              Rather than relying on generic agency claims or borrowed metrics, Optimizers Global builds credibility through transparent reporting, disciplined campaign execution, and direct alignment with each client&apos;s commercial goals.
            </p>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#4A4A4A]">
              Explore our{' '}
              <a
                href="/#portfolio"
                onClick={(e) => handleRouteLink(e, '/#portfolio')}
                className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#111111] transition-colors"
              >
                selected case studies
              </a>{' '}
              or{' '}
              <a
                href="/#contact"
                onClick={(e) => handleRouteLink(e, '/#contact')}
                className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#111111] transition-colors"
              >
                schedule a consultation
              </a>{' '}
              to review how we structure strategy and delivery for your market.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13 — FINAL CALL TO ACTION
         ===================================================================== */}
      <section
        id="about-cta"
        className="py-20 sm:py-24 lg:py-28 bg-[#FAF9F6]"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <p
            data-about-cta
            className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-4"
          >
            LET&apos;S TALK GROWTH
          </p>

          <h2
            data-about-cta
            className="text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold text-[#111111] leading-[1.08] tracking-[-0.03em] mb-5"
          >
            Let&apos;s Build Your Next <span className="text-[#E26D22]">Growth Story.</span>
          </h2>

          <p
            data-about-cta
            className="text-[#4A4A4A] text-[15.5px] sm:text-[17.5px] leading-[1.75] max-w-[680px] mx-auto mb-9"
          >
            Whether you are refining your brand, launching a new digital experience or looking for a more connected marketing strategy, our team is ready to understand your goals and explore the next steps with you.
          </p>

          <div
            data-about-cta
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="/#contact"
              onClick={(e) => handleRouteLink(e, '/#contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[15px] font-bold tracking-wide shadow-[0_10px_28px_rgba(226,109,34,0.3)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="https://wa.me/97141234567?text=Hello%20Optimizers%20Global%20Team%2C%20I%20would%20like%20to%20discuss%20growth%20strategy%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#111111] text-[#111111] text-[15px] font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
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
