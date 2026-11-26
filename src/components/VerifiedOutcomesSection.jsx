import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Optimizers Global LLC — Verified Outcomes / Case Studies Section
 * Faithfully reproduces the "Proof Over Promises — Results You Can Measure"
 * rope-hanging case study design from reference.png with pixel-accurate fidelity.
 * 
 * Key Features:
 * - One continuous horizontal textured braided rope spanning the section
 * - 6 physical 3D binder clips (2 per card) with realistic front/back wire depth
 * - 3 hanging case study cards:
 *     1. META ADS (Dubai Restaurant Reservation Restructure)
 *     2. SEO (Business Setup Services Page 3 to Page 1)
 *     3. PERFORMANCE MARKETING (GOOGLE ADS) (Automotive Service Cost Per Lead)
 * - Exact starting rotations: Card 1 (-1.5deg), Card 2 (0.5deg), Card 3 (-1.0deg)
 * - Natural pendulum hover sway with transform-origin at top attachment point
 * - Montserrat typography hierarchy matching reference.png
 * - Centered "View More" pill button with black outline and orange right arrow
 * - Soft ambient peach gradients in top-right and bottom-left
 * - Fully responsive with horizontal snap carousel on mobile/tablet
 */

// Single Binder Clip component with realistic 3D physical layers
function BinderClip() {
  return (
    <div className="relative w-[34px] sm:w-[40px] h-[64px] sm:h-[74px] pointer-events-none select-none">
      {/* 1. Back wire handle loop (Renders behind the continuous rope) */}
      <svg
        viewBox="0 0 65 115"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full z-10 drop-shadow-[0_2px_3px_rgba(0,0,0,0.2)]"
      >
        <defs>
          <linearGradient id="outcomesClipWireGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#121212" />
            <stop offset="35%" stopColor="#444444" />
            <stop offset="70%" stopColor="#252525" />
            <stop offset="100%" stopColor="#0D0D0D" />
          </linearGradient>
        </defs>
        {/* Back wire loop arching above and behind the rope */}
        <path
          d="M 23 58 
             L 25 36 
             C 25 30, 23 27, 21 23 
             C 17.5 17, 20.5 8, 32.5 8 
             C 44.5 8, 47.5 17, 44 23 
             C 42 27, 40 30, 40 36 
             L 42 58"
          stroke="url(#outcomesClipWireGrad)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 23.5 58 
             L 25.5 36 
             C 25.5 30.5, 23.5 27.5, 21.5 23.5 
             C 18.5 18, 21 9.5, 32.5 9.5 
             C 44 9.5, 46.5 18, 43.5 23.5 
             C 41.5 27.5, 39.5 30.5, 39.5 36 
             L 41.5 58"
          stroke="#777777"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>

      {/* 2. Front clamp & prongs (Renders in FRONT of rope & clamping onto the card) */}
      <svg
        viewBox="0 0 65 115"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full z-30 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.22)]"
      >
        <defs>
          <linearGradient id="outcomesOrangeBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF6622" />
            <stop offset="18%" stopColor="#FF4E16" />
            <stop offset="78%" stopColor="#E63B00" />
            <stop offset="100%" stopColor="#BF2A00" />
          </linearGradient>
          <linearGradient id="outcomesRolledTabGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF7A3D" />
            <stop offset="35%" stopColor="#FF4E16" />
            <stop offset="75%" stopColor="#D03000" />
            <stop offset="100%" stopColor="#991F00" />
          </linearGradient>
        </defs>

        {/* Front wire prongs extending down over the rope and into the clamp barrels */}
        <path
          d="M 23 46 L 16.5 87"
          stroke="#1F1F1F"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M 23.5 46 L 17 87"
          stroke="#666666"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M 42 46 L 48.5 87"
          stroke="#1F1F1F"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M 42.5 46 L 49 87"
          stroke="#666666"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Orange clamp body */}
        <g>
          {/* Main folded trapezoid metal body */}
          <path
            d="M 11 88 
               L 14 66 
               C 14.5 65, 15.5 64.5, 17 64.5 
               L 48 64.5 
               C 49.5 64.5, 50.5 65, 51 66 
               L 54 88 
               C 54.5 89.5, 53.5 90.5, 52 90.5 
               L 13 90.5 
               C 11.5 90.5, 10.5 89.5, 11 88 Z"
            fill="url(#outcomesOrangeBodyGrad)"
            stroke="#BF2A00"
            strokeWidth="0.5"
          />

          {/* Top chamfer / specular highlight */}
          <line
            x1="17"
            y1="65.5"
            x2="48"
            y2="65.5"
            stroke="#FFA57A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Vertical subtle face indentation lines */}
          <line
            x1="20"
            y1="67"
            x2="17"
            y2="88"
            stroke="#E03000"
            strokeWidth="0.8"
            opacity="0.6"
          />
          <line
            x1="45"
            y1="67"
            x2="48"
            y2="88"
            stroke="#E03000"
            strokeWidth="0.8"
            opacity="0.6"
          />

          {/* Bottom clamping lip with soft ambient reflection */}
          <line
            x1="13"
            y1="89.5"
            x2="52"
            y2="89.5"
            stroke="#FFB294"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          {/* Left rolled cylinder tab */}
          <rect
            x="8"
            y="84"
            width="12"
            height="7.5"
            rx="3.5"
            fill="url(#outcomesRolledTabGrad)"
            stroke="#991F00"
            strokeWidth="0.5"
          />
          <line
            x1="10"
            y1="86"
            x2="18"
            y2="86"
            stroke="#FFBCA0"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <ellipse cx="14" cy="88" rx="2.2" ry="1.3" fill="#151515" />

          {/* Right rolled cylinder tab */}
          <rect
            x="45"
            y="84"
            width="12"
            height="7.5"
            rx="3.5"
            fill="url(#outcomesRolledTabGrad)"
            stroke="#991F00"
            strokeWidth="0.5"
          />
          <line
            x1="47"
            y1="86"
            x2="55"
            y2="86"
            stroke="#FFBCA0"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <ellipse cx="51" cy="88" rx="2.2" ry="1.3" fill="#151515" />
        </g>
      </svg>
    </div>
  );
}

// Data for exactly 3 Case Study Cards matching reference.png
const caseStudiesData = [
  {
    id: 'meta-ads',
    title: 'META ADS',
    description:
      'CASE STUDY 1 — Meta Ads Dubai Lower Cost Per Reservation for a Multi-Outlet Restaurant Brand. A 4-month Meta Ads restructure that turned the campaign toward more efficient reservations.',
    tags: ['Meta Ads', 'Facebook Ads', 'Instagram Ads'],
    image: '/images/case-studies/meta-ads.png',
    imageAlt: 'Meta Ads Dubai Case Study - Restaurant reservation dashboard with Dubai night skyline',
    link: '#consultation',
    baseRotation: -1.5,
  },
  {
    id: 'seo-growth',
    title: 'SEO',
    description:
      'CASE STUDY 2 — Business Setup Services Dubai From Page 3 to Page 1 for High-Intent Company Formation Keywords. A 4-month SEO strategy focused on improving organic search visibility.',
    tags: ['Performance Marketing', 'Google Ads'],
    image: '/images/case-studies/seo-growth.png',
    imageAlt: 'SEO Dubai Case Study - Company formation Page 3 to Page 1 analytics with Dubai skyline',
    link: '#consultation',
    baseRotation: 0.5,
  },
  {
    id: 'performance-marketing',
    title: 'PERFORMANCE MARKETING (GOOGLE ADS)',
    description:
      'CASE STUDY 3 — Automotive Dubai Cutting Cost Per Lead Nearly in Half for a Car Service Center. A 4-month optimization strategy focused on high-intent automotive leads.',
    tags: ['Paid Search', 'Performance Marketing', 'Automotive'],
    image: '/images/case-studies/performance-marketing.png',
    imageAlt: 'Google Ads Dubai Case Study - Automotive workshop with modern car and performance dashboard',
    link: '#consultation',
    baseRotation: -1.0,
  },
];

export default function VerifiedOutcomesSection() {
  return (
    <section
      id="case-studies"
      aria-label="Verified Outcomes and Case Studies for UAE Businesses"
      className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-8 sm:pb-10 lg:pb-12 bg-white overflow-hidden selection:bg-[#FF4E16] selection:text-white"
    >
      {/* Soft ambient peach background gradients (matching reference corner glows) */}
      <div
        className="absolute top-0 right-0 w-[420px] sm:w-[580px] h-[420px] sm:h-[580px] bg-gradient-to-bl from-[#FFE6DA]/60 via-[#FFF4EF]/35 to-transparent rounded-bl-full pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[420px] sm:w-[540px] h-[420px] sm:h-[540px] bg-gradient-to-tr from-[#FFEADB]/55 via-[#FFF6F0]/30 to-transparent rounded-tr-full pointer-events-none -z-0"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative max-w-[1580px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 z-10">
        {/* TOP SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-4 sm:mb-5 lg:mb-6">
          {/* Left Column: Eyebrow + Two-tone Headline (Unconstrained width so lines never wrap awkwardly) */}
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
              <span className="text-[#FF4E16] text-[13px] sm:text-[14px] font-black tracking-[0.2em] uppercase">
                VERIFIED OUTCOMES
              </span>
            </div>

            {/* Main & Secondary Headline */}
            <h2 className="tracking-[-0.03em] leading-[1.04]">
              <span className="block text-[34px] sm:text-[44px] md:text-[50px] lg:text-[54px] xl:text-[58px] font-extrabold text-[#111111] whitespace-nowrap">
                Proof Over Promises.
              </span>
              <span className="block text-[34px] sm:text-[44px] md:text-[50px] lg:text-[54px] xl:text-[58px] font-extrabold text-[#898989] mt-0.5 sm:mt-1 whitespace-nowrap">
                Results You Can Measure.
              </span>
            </h2>
          </div>

          {/* Right Column: Supporting Description */}
          <div className="max-w-[480px] lg:pb-1">
            <p className="text-[#555555] text-[15px] sm:text-[16px] xl:text-[16.5px] leading-[1.6] font-normal">
              Our case studies speak louder than any promise. Here&apos;s what we&apos;ve achieved
              for UAE businesses like yours.
            </p>
          </div>
        </div>

        {/* ROPE & HANGING CARDS ARENA */}
        <div className="relative w-full pt-4 sm:pt-6 lg:pt-8 pb-4">
          {/* Continuous Natural Braided Rope spanning edge-to-edge */}
          <div
            className="absolute top-[32px] sm:top-[38px] lg:top-[42px] left-[-8vw] right-[-8vw] h-[26px] z-20 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <img
              src="/images/insights/rope-continuous-sharp.png"
              alt="Hanging braided rope"
              className="w-full h-full object-cover filter drop-shadow-[0_8px_6px_rgba(0,0,0,0.12)]"
            />
          </div>

          {/* Cards Flex Container (Desktop: 3 hanging cards in a row; Mobile/Tablet: responsive horizontal snap carousel) */}
          <div className="relative z-20 flex flex-nowrap md:flex-row items-center md:items-start justify-start md:justify-center gap-6 sm:gap-7 lg:gap-8 xl:gap-11 overflow-x-auto md:overflow-visible pb-4 pt-1 px-4 sm:px-2 no-scrollbar snap-x snap-mandatory md:snap-none">
            {caseStudiesData.map((caseStudy) => {
              return (
                <div
                  key={caseStudy.id}
                  className="hanging-card-wrapper relative w-[85vw] sm:w-[350px] md:w-[31.5%] lg:w-[32%] xl:w-[465px] shrink-0 group cursor-pointer snap-center"
                  style={{
                    '--base-rot': `${caseStudy.baseRotation}deg`,
                  }}
                >
                  {/* Left Binder Clip */}
                  <div
                    className="absolute -top-[28px] sm:-top-[32px] lg:-top-[34px] left-[17%] z-30 pointer-events-none"
                    aria-hidden="true"
                  >
                    <BinderClip />
                  </div>

                  {/* Right Binder Clip */}
                  <div
                    className="absolute -top-[28px] sm:-top-[32px] lg:-top-[34px] right-[17%] z-30 pointer-events-none"
                    aria-hidden="true"
                  >
                    <BinderClip />
                  </div>

                  {/* Physical Printed Paper Card */}
                  <article
                    className="hanging-card bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 pb-5 transition-all duration-300 border border-black/[0.04] shadow-[0_16px_36px_-6px_rgba(0,0,0,0.14),0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_50px_-8px_rgba(0,0,0,0.22),0_8px_20px_rgba(0,0,0,0.08)] flex flex-col justify-between"
                    style={{
                      transform: `rotate(${caseStudy.baseRotation}deg)`,
                      transformOrigin: '50% 0%',
                    }}
                  >
                    <div>
                      {/* Large Thumbnail Image with rounded corners */}
                      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9.6] rounded-lg sm:rounded-xl overflow-hidden bg-[#F5F5F5] shadow-inner">
                        <img
                          src={caseStudy.image}
                          alt={caseStudy.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out will-change-transform"
                        />
                      </div>

                      {/* Case Study Title */}
                      <h3 className="text-[#111111] font-extrabold text-[17px] sm:text-[19px] lg:text-[20px] xl:text-[21px] leading-[1.25] tracking-tight mt-4 sm:mt-5 min-h-[26px]">
                        {caseStudy.title}
                      </h3>

                      {/* Supporting Description */}
                      <p className="text-[#555555] text-[13px] sm:text-[13.5px] lg:text-[14px] leading-relaxed mt-2.5 min-h-[64px]">
                        {caseStudy.description}
                      </p>

                      {/* Category Tags */}
                      <div className="flex flex-wrap items-center gap-2 mt-4 pt-1">
                        {caseStudy.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-[#FFF0EB] text-[#7A3212]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA with Thin Separator Divider */}
                    <div className="mt-5 pt-3.5 border-t border-[#F0ECE9]">
                      <a
                        href={caseStudy.link}
                        className="inline-flex items-center gap-1.5 text-[#FF4E16] hover:text-[#D43D0E] font-bold text-xs sm:text-[13.5px] transition-colors duration-200 group-hover:translate-x-0.5"
                        aria-label={`View Case Study: ${caseStudy.title}`}
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM VIEW MORE BUTTON */}
        <div className="flex justify-center mt-6 sm:mt-8 lg:mt-9">
          <a
            href="#consultation"
            className="inline-flex items-center gap-2.5 px-10 py-3.5 rounded-full border border-[#111111] bg-white hover:bg-[#111111] text-[#111111] hover:text-white font-bold text-[14px] sm:text-[15px] tracking-wide transition-all duration-300 shadow-sm hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)] group cursor-pointer"
          >
            <span>View More</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5] text-[#FF4E16] group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
          </a>
        </div>
      </div>

      {/* Scoped CSS for natural pendulum hover physics */}
      <style>{`
        .hanging-card-wrapper {
          perspective: 1200px;
        }
        .hanging-card {
          transform-origin: 50% 0%;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease;
        }
        .hanging-card-wrapper:hover .hanging-card {
          transform: rotate(calc(var(--base-rot) + 1.2deg)) translateY(2px) !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .hanging-card,
          .hanging-card-wrapper:hover .hanging-card {
            transition: none !important;
            transform: rotate(var(--base-rot)) !important;
          }
        }
      `}</style>
    </section>
  );
}
