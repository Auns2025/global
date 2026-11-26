import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Optimizers Global — Industries Section
 * Refined alignment, typography, professional spacing, and smooth Image Mask Reveal.
 */

const industriesData = [
  // ROW 1 (Desktop Height: 257px)
  {
    id: '01-real-estate',
    title: 'Real\nEstate',
    description:
      'High-intent lead generation, investor marketing, and brand elevation for property developers, agencies, and international portfolios.',
    plate: '/images/industries/plate-01-real-estate.png',
    alt: 'Real Estate Portfolio & Property Development Marketing',
    bgColor: '#FB4E0B',
    titleColor: 'text-white',
    descColor: 'text-white/90',
    desktopFlex: 'flex-[350]',
    desktopHeight: 'h-[257px]',
    textMaxWidth: 'max-w-[55%]', // Text restricted to 55% of the card width
    titleSize: 'text-[26px] sm:text-[28px] lg:text-[28px] xl:text-[32px] leading-[1.05] font-black',
    descSize: 'text-[11px] xl:text-[12px] leading-[1.5]',
    isOversized: false,
    row: 1,
    imagePosition: 'object-right', // Image stays on the right
  },
  {
    id: '02-beauty-wellness',
    title: 'Beauty and\nWellness',
    description:
      'Brand positioning, direct bookings, and customer retention strategies tailored to discerning wellness and lifestyle audiences.',
    plate: '/images/industries/plate-02-beauty.png',
    alt: 'Beauty and Wellness Lifestyle Marketing',
    bgColor: '#F2E9E3',
    titleColor: 'text-[#111111]',
    descColor: 'text-[#444444]',
    desktopFlex: 'flex-[900]',
    desktopHeight: 'h-[257px]',
    textMaxWidth: 'max-w-[49%]',
    titleSize: 'text-[32px] sm:text-[36px] lg:text-[38px] xl:text-[44px] leading-[1.02] font-black',
    descSize: 'text-[12px] xl:text-[13px] leading-[1.5]',
    isOversized: false,
    row: 1,
    imagePosition: 'object-right',
  },
  {
    id: '03-automotive',
    title: 'Automotive',
    description:
      'Performance marketing and brand prestige campaigns for automotive retailers and luxury mobility brands.',
    plate: '/images/industries/plate-03-automotive.png',
    alt: 'Automotive Performance Marketing & Luxury Mobility',
    bgColor: '#050505',
    titleColor: 'text-white',
    descColor: 'text-[#9E9E9E]',
    desktopFlex: 'flex-[395]',
    desktopHeight: 'h-[257px]',
    textMaxWidth: 'max-w-[60%]',
    titleSize: 'text-[24px] sm:text-[26px] lg:text-[26px] xl:text-[28px] leading-[1.1] font-black',
    descSize: 'text-[11px] xl:text-[12px] leading-[1.45]',
    isOversized: false,
    row: 1,
    imagePosition: 'object-right', // Car on the right
  },

  // ROW 2 (Desktop Height: 179px)
  {
    id: '04-education',
    title: 'Education',
    description:
      'Strategic enrollment funnels, student recruitment campaigns, and institutional authority for global education leaders.',
    plate: '/images/industries/plate-04-education.png',
    alt: 'Global Education Enrollment & Institutional Marketing',
    bgColor: '#FC4C0C',
    titleColor: 'text-white',
    descColor: 'text-white/90',
    desktopFlex: 'flex-[1080]',
    desktopHeight: 'h-[179px]',
    textMaxWidth: 'max-w-[55%] xl:max-w-[50%]',
    titleSize: 'text-[44px] sm:text-[52px] lg:text-[54px] xl:text-[62px] tracking-tight font-black leading-none mb-1.5',
    descSize: 'text-[12px] xl:text-[13px] leading-[1.5]',
    isOversized: true,
    row: 2,
    imagePosition: 'object-right',
  },
  {
    id: '05-healthcare',
    title: 'Healthcare',
    description:
      'Patient acquisition and clinical brand authority for hospitals, specialized clinics, and medical health systems.',
    plate: '/images/industries/plate-05-healthcare.png',
    alt: 'Healthcare Clinical Branding & Patient Acquisition',
    bgColor: '#F2EAE4',
    titleColor: 'text-[#111111]',
    descColor: 'text-[#444444]',
    desktopFlex: 'flex-[572]',
    desktopHeight: 'h-[179px]',
    textMaxWidth: 'max-w-[48%]',
    titleSize: 'text-[24px] sm:text-[26px] lg:text-[25px] xl:text-[28px] leading-[1.1] font-black',
    descSize: 'text-[11.5px] xl:text-[12.5px] leading-[1.45]',
    isOversized: false,
    row: 2,
    imagePosition: 'object-right',
  },

  // ROW 3 (Desktop Height: 169px)
  {
    id: '06-hospitality',
    title: 'Hospitality',
    description:
      'Omnichannel performance marketing and experiential brand storytelling for premier hotels, resorts, and lifestyle destinations.',
    plate: '/images/industries/plate-06-hospitality.png',
    alt: 'Hospitality Marketing & Luxury Lifestyle Storytelling',
    bgColor: '#FEFEFE',
    titleColor: 'text-[#111111]',
    descColor: 'text-[#3E3E3E]',
    desktopFlex: 'flex-[660]',
    desktopHeight: 'h-[169px]',
    textMaxWidth: 'max-w-[50%]',
    titleSize: 'text-[24px] sm:text-[26px] lg:text-[25px] xl:text-[28px] leading-[1.1] font-black',
    descSize: 'text-[11.5px] xl:text-[12.5px] leading-[1.45]',
    isOversized: false,
    row: 3,
    imagePosition: 'object-right',
  },
  {
    id: '07-legal-accounting',
    title: 'Legal and\nAccounting',
    description:
      'High-trust client acquisition for corporate law firms, advisory practices, and financial consultancies.',
    plate: '/images/industries/plate-07-legal.png',
    alt: 'Legal & Accounting High-Trust Client Acquisition',
    bgColor: '#050505',
    titleColor: 'text-white',
    descColor: 'text-[#9E9E9E]',
    desktopFlex: 'flex-[542]',
    desktopHeight: 'h-[169px]',
    textMaxWidth: 'max-w-[50%]',
    titleSize: 'text-[21px] sm:text-[23px] lg:text-[22px] xl:text-[25px] leading-[1.08] font-black',
    descSize: 'text-[11px] xl:text-[12px] leading-[1.4]',
    isOversized: false,
    row: 3,
    imagePosition: 'object-right',
  },
  {
    id: '08-business-setup',
    title: 'Business Setup\nServices',
    description:
      'Cross-border corporate advisory, company formation, and international market entry marketing.',
    plate: '/images/industries/plate-08-business-setup.png',
    alt: 'Corporate Advisory & Cross-Border Market Entry',
    bgColor: '#F3ECE7',
    titleColor: 'text-[#111111]',
    descColor: 'text-[#444444]',
    desktopFlex: 'flex-[442]',
    desktopHeight: 'h-[169px]',
    textMaxWidth: 'max-w-[48.5%]',
    titleSize: 'text-[20px] sm:text-[22px] lg:text-[21px] xl:text-[23px] leading-[1.08] font-black',
    descSize: 'text-[11px] xl:text-[12px] leading-[1.4]',
    isOversized: false,
    row: 3,
    imagePosition: 'object-right',
  },

  // ROW 4 (Desktop Height: 147px)
  {
    id: '09-it-saas',
    title: 'IT and SaaS',
    description:
      'B2B demand generation, pipeline velocity, and go-to-market execution for high-growth software and tech enterprises.',
    plate: '/images/industries/plate-09-it-saas.png',
    alt: 'IT & SaaS Enterprise B2B Demand Generation',
    bgColor: '#FB4D0B',
    titleColor: 'text-white',
    descColor: 'text-white/90',
    desktopFlex: 'flex-[1125]',
    desktopHeight: 'h-[147px]',
    textMaxWidth: 'max-w-[55%] xl:max-w-[50%]',
    titleSize: 'text-[38px] sm:text-[44px] lg:text-[46px] xl:text-[54px] tracking-tight font-black leading-none mb-1.5',
    descSize: 'text-[11.5px] xl:text-[12.5px] leading-[1.45]',
    isOversized: true,
    row: 4,
    imagePosition: 'object-right',
  },
  {
    id: '10-ecommerce',
    title: 'E-commerce',
    description:
      'Full-funnel customer acquisition, lifetime value optimization, and international scale for modern direct-to-consumer brands.',
    plate: '/images/industries/plate-10-ecommerce.png',
    alt: 'E-commerce Scaling & Direct-to-Consumer Growth',
    bgColor: '#F3EBE6',
    titleColor: 'text-[#111111]',
    descColor: 'text-[#444444]',
    desktopFlex: 'flex-[527]',
    desktopHeight: 'h-[147px]',
    textMaxWidth: 'max-w-[55%]',
    titleSize: 'text-[22px] sm:text-[24px] lg:text-[24px] xl:text-[26px] leading-[1.1] font-black',
    descSize: 'text-[11px] xl:text-[12px] leading-[1.4]',
    isOversized: false,
    row: 4,
    imagePosition: 'object-right',
  },
];

// Helper to render an individual tile
function IndustryTile({ item, variant = 'desktop' }) {
  const isMobile = variant === 'mobile';
  const isTablet = variant === 'tablet';
  const isFeatured = item.id === '04-education' || item.id === '09-it-saas';

  return (
    <article
      className={`industry-tile group relative overflow-hidden flex flex-col justify-start ${
        isMobile
          ? 'w-full min-h-[220px] p-5 sm:p-6'
          : isTablet
            ? 'min-h-[220px] p-6'
            : `${item.desktopFlex} ${item.desktopHeight} min-w-0 p-5 xl:p-7`
      }`}
      style={{ backgroundColor: item.bgColor }}
      aria-label={`${item.title.replace('\n', ' ')} — Industry Expertise`}
    >
      {/* Image Mask Reveal Container - clips and reveals the artwork plate smoothly */}
      <div className="industry-mask-wrap absolute inset-0 pointer-events-none overflow-hidden select-none will-change-[clip-path]">
        <div className="industry-img-zoom w-full h-full will-change-transform">
          <img
            src={item.plate}
            alt={item.alt}
            loading="lazy"
            className={`w-full h-full object-cover ${item.imagePosition || 'object-right'} group-hover:scale-[1.04] transition-transform duration-700 ease-out will-change-transform`}
          />
        </div>
      </div>

      {/* Editorial Content Container - Restricted width so it doesn't overlap image */}
      <div className={`industry-content relative z-10 flex flex-col justify-start ${item.textMaxWidth}`}>
        {/* Industry Title */}
        <h3
          className={`font-extrabold tracking-[-0.02em] ${item.titleColor} ${
            isTablet
              ? isFeatured
                ? 'text-[32px] sm:text-[38px] leading-tight mb-2'
                : 'text-[22px] sm:text-[24px]'
              : item.titleSize
          }`}
        >
          {item.title.split('\n').map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </h3>

        {/* Supporting Description */}
        <p
          className={`font-normal ${item.descColor} ${
            isTablet
              ? 'text-[13px] leading-relaxed mt-2'
              : `${item.descSize} ${item.isOversized ? 'mt-2' : 'mt-3'}`
          } antialiased`}
        >
          {item.description}
        </p>
      </div>

      {/* Subtle edge highlight on hover */}
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 pointer-events-none transition-colors duration-300" />
    </article>
  );
}

export default function IndustriesSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  const row1 = industriesData.filter((i) => i.row === 1);
  const row2 = industriesData.filter((i) => i.row === 2);
  const row3 = industriesData.filter((i) => i.row === 3);
  const row4 = industriesData.filter((i) => i.row === 4);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    // Shared header reveal animation
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        const headerTargets = headerRef.current.querySelectorAll('.industry-header-anim');
        gsap.fromTo(
          headerTargets,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    // Helper to animate a set of tiles with smooth Image Mask Reveal
    const animateTiles = (tiles, triggerEl, staggerDelay = 0.12) => {
      const maskWraps = tiles.map((t) => t.querySelector('.industry-mask-wrap')).filter(Boolean);
      const imgZooms = tiles.map((t) => t.querySelector('.industry-img-zoom')).filter(Boolean);
      const contents = tiles.map((t) => t.querySelector('.industry-content')).filter(Boolean);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 92%',
          once: true,
        },
      });

      // Smooth upward curtain mask reveal (clip-path) + subtle inner zoom settle
      tl.fromTo(
        maskWraps,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          stagger: staggerDelay,
          ease: 'expo.out',
          clearProps: 'clipPath',
        },
        0
      )
        .fromTo(
          imgZooms,
          { scale: 1.16 },
          {
            scale: 1,
            duration: 1.35,
            stagger: staggerDelay,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0
        )
        .fromTo(
          contents,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: staggerDelay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.12
        );
    };

    // Desktop (>= 1024px): Row-by-row staggered Image Mask Reveal
    mm.add('(min-width: 1024px)', () => {
      const rows = gsap.utils.toArray('.industry-desktop-row', sectionRef.current);
      rows.forEach((row) => {
        const tiles = Array.from(row.querySelectorAll('.industry-tile'));
        if (tiles.length) {
          animateTiles(tiles, row, 0.12);
        }
      });
    });

    // Tablet (640px - 1023px): Individual tile Image Mask Reveal
    mm.add('(min-width: 640px) and (max-width: 1023px)', () => {
      const container = sectionRef.current.querySelector('.industry-tablet-grid');
      if (!container) return;

      const tiles = Array.from(container.querySelectorAll('.industry-tile'));
      tiles.forEach((tile) => {
        animateTiles([tile], tile, 0);
      });
    });

    // Mobile (< 640px): Individual tile Image Mask Reveal
    mm.add('(max-width: 639px)', () => {
      const container = sectionRef.current.querySelector('.industry-mobile-list');
      if (!container) return;

      const tiles = Array.from(container.querySelectorAll('.industry-tile'));
      tiles.forEach((tile) => {
        animateTiles([tile], tile, 0);
      });
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industries"
      aria-label="Industries We Serve — Optimizers Global"
      className="relative w-full bg-[#050505] text-white pt-8 sm:pt-10 lg:pt-14 pb-16 sm:pb-20 lg:pb-24 overflow-hidden selection:bg-[#FF4E16] selection:text-white"
    >
      {/* Inner Container: Edge-to-Edge Editorial Width */}
      <div className="max-w-[1680px] mx-auto px-3 sm:px-4 lg:px-6">
        {/* SECTION HEADER */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-6 sm:mb-8 px-2 sm:px-3"
        >
          {/* Left Column: Label + Headline */}
          <div className="max-w-3xl">
            {/* Section Eyebrow Label */}
            <div className="industry-header-anim flex items-center gap-2 mb-2.5">
              <span className="text-[#FF4E16] text-[13px] sm:text-[14px] font-black tracking-[0.2em] uppercase">
                — INDUSTRIES
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="industry-header-anim text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[58px] font-extrabold leading-[1.06] tracking-[-0.03em]">
              <span className="text-white block">Different industries.</span>
              <span className="text-[#FF4E16]">One commitment to growth.</span>
            </h2>
          </div>

          {/* Right Column: Narrative Paragraph */}
          <div className="industry-header-anim max-w-[520px] lg:pb-1">
            <p className="text-[#9E9E9E] text-[14.5px] sm:text-[15.5px] xl:text-[16px] leading-[1.7] font-normal">
              Every industry has its own audience, challenges, and opportunities.
              We develop tailored strategies around how each global market actually operates.
            </p>
          </div>
        </div>

        {/* EDITORIAL MOSAIC GRID */}
        {/* Desktop Layout: 1024px and above */}
        <div className="hidden lg:flex flex-col gap-2">
          <div className="industry-desktop-row flex gap-2 w-full">
            {row1.map((item) => (
              <IndustryTile key={item.id} item={item} variant="desktop" />
            ))}
          </div>
          <div className="industry-desktop-row flex gap-2 w-full">
            {row2.map((item) => (
              <IndustryTile key={item.id} item={item} variant="desktop" />
            ))}
          </div>
          <div className="industry-desktop-row flex gap-2 w-full">
            {row3.map((item) => (
              <IndustryTile key={item.id} item={item} variant="desktop" />
            ))}
          </div>
          <div className="industry-desktop-row flex gap-2 w-full">
            {row4.map((item) => (
              <IndustryTile key={item.id} item={item} variant="desktop" />
            ))}
          </div>
        </div>

        {/* Tablet Layout: 640px to 1023px */}
        <div className="industry-tablet-grid hidden sm:grid lg:hidden grid-cols-2 gap-2.5">
          {industriesData.map((item) => {
            const isFeatured = item.id === '04-education' || item.id === '09-it-saas';
            return (
              <div
                key={item.id}
                className={isFeatured ? 'col-span-2' : 'col-span-1'}
              >
                <IndustryTile item={item} variant="tablet" />
              </div>
            );
          })}
        </div>

        {/* Mobile Layout: Below 640px */}
        <div className="industry-mobile-list flex flex-col gap-3 sm:hidden">
          {industriesData.map((item) => (
            <IndustryTile key={item.id} item={item} variant="mobile" />
          ))}
        </div>
      </div>
    </section>
  );
}
