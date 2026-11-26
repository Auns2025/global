import React from 'react';
import { ArrowRight } from 'lucide-react';
import LiquidButton from './LiquidButton';

// Data for exactly 3 Strategic Insights articles
const articles = [
  {
    id: 'whatsapp-marketing',
    title: 'Conversational Commerce: The High-Conversion Playbook for Modern Brands',
    description:
      'A strategic framework for deploying direct messaging and automated conversational sales funnels that increase qualification speed, retention, and customer lifetime value.',
    tags: [
      { label: 'Conversational Growth', isPrimary: true },
      { label: 'Strategy', isPrimary: false },
    ],
    image: '/images/insights/whatsapp-marketing.png',
    imageAlt: 'Conversational Marketing Strategy and Digital Conversion',
    link: '#contact',
    baseRotation: -2.2,
  },
  {
    id: 'tiktok-marketing',
    title: 'Performance-Led Short-Form Video: Converting Attention into Measurable Demand',
    description:
      'How modern brands transform organic attention into customer acquisition pipelines using native creative architecture, rapid hook testing, and performance paid media.',
    tags: [
      { label: 'Performance Media', isPrimary: true },
      { label: 'Paid Social', isPrimary: false },
    ],
    image: '/images/insights/tiktok-marketing.png',
    imageAlt: 'Performance Creative Studio Video Strategy',
    link: '#contact',
    baseRotation: 0,
  },
  {
    id: 'local-seo',
    title: 'Multi-Market Search Authority: Building Compounding Organic Traffic Pipelines',
    description:
      'The technical and content roadmap for securing dominant organic visibility across high-value commercial search terms in competitive regional and global markets.',
    tags: [
      { label: 'Search Authority', isPrimary: true },
      { label: 'Organic Growth', isPrimary: false },
    ],
    image: '/images/insights/local-seo.png',
    imageAlt: 'Search Authority and Organic Performance Dashboard',
    link: '#contact',
    baseRotation: -1.2,
  },
];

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
          <linearGradient id="wireDarkGrad" x1="0" y1="0" x2="1" y2="0">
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
          stroke="url(#wireDarkGrad)"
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

      {/* 2. Front clamp & prongs (Renders in FRONT of rope & clamping onto the paper card) */}
      <svg
        viewBox="0 0 65 115"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full z-30 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.22)]"
      >
        <defs>
          <linearGradient id="orangeBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF6622" />
            <stop offset="18%" stopColor="#FF4D0A" />
            <stop offset="78%" stopColor="#E63B00" />
            <stop offset="100%" stopColor="#BF2A00" />
          </linearGradient>
          <linearGradient id="rolledTabGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF7A3D" />
            <stop offset="35%" stopColor="#FF4D0A" />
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
            fill="url(#orangeBodyGrad)"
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
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="1"
          />
          <line
            x1="45"
            y1="67"
            x2="48"
            y2="88"
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="1"
          />

          {/* Left rolled cylinder tab */}
          <rect
            x="8"
            y="84"
            width="12"
            height="7.5"
            rx="3.5"
            fill="url(#rolledTabGrad)"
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
            fill="url(#rolledTabGrad)"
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

export default function HangingInsightsSection() {
  return (
    <section
      id="blog"
      aria-label="Strategic Insights and Growth Playbooks"
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-white overflow-hidden scroll-mt-20"
    >
      {/* Soft ambient peach/orange background gradients (subtle reference styling) */}
      <div
        className="absolute top-0 right-0 w-[350px] sm:w-[520px] h-[350px] sm:h-[520px] bg-gradient-to-bl from-[#FFE6DA]/45 via-[#FFF4EF]/25 to-transparent rounded-bl-full pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[350px] sm:w-[480px] h-[350px] sm:h-[480px] bg-gradient-to-tr from-[#FFEADB]/40 via-[#FFF6F0]/25 to-transparent rounded-tr-full pointer-events-none -z-0"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 sm:mb-16 lg:mb-20">
          {/* Left: Eyebrow + Main Heading */}
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-1.5 h-4 sm:h-4.5 bg-[#FF4D0A] rounded-full inline-block" />
              <span className="text-[#FF4D0A] font-extrabold text-[12px] sm:text-[13px] tracking-wider uppercase">
                STRATEGIC INSIGHTS
              </span>
            </div>

            {/* Title */}
            <h2 className="text-[#111111] font-extrabold text-3xl sm:text-4xl lg:text-[46px] leading-[1.14] tracking-tight">
              Perspectives on Strategy & <br className="hidden sm:inline" />
              Digital Growth<span className="text-[#FF4D0A]">.</span>
            </h2>
          </div>

          {/* Right: Vertical divider + Description */}
          <div className="mt-4 lg:mt-0 flex items-center max-w-lg">
            <div
              className="hidden lg:block w-[1.5px] h-14 bg-[#FFAE8A] mx-8 shrink-0"
              aria-hidden="true"
            />
            <p className="text-[#374151] text-sm sm:text-[15px] leading-relaxed">
              Actionable frameworks, performance playbooks, and strategic analysis curated by our senior brand and digital growth specialists.
            </p>
          </div>
        </div>

        {/* Rope & Hanging Cards Arena */}
        <div className="relative w-full pt-12 sm:pt-16 pb-8">
          {/* Continuous Rope spanning edge-to-edge */}
          <div
            className="absolute top-[48px] sm:top-[64px] left-[-8vw] right-[-8vw] h-[26px] z-20 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <img
              src="/images/insights/rope-continuous-sharp.png"
              alt="Hanging rope"
              className="w-full h-full object-cover filter drop-shadow-[0_8px_6px_rgba(0,0,0,0.12)]"
            />
          </div>

          {/* Cards Flex Container (Desktop: 3 hanging cards in row; Mobile/Tablet: responsive horizontal snap carousel) */}
          <div className="relative z-20 flex flex-nowrap md:flex-row items-center md:items-start justify-start md:justify-center gap-6 sm:gap-7 lg:gap-8 xl:gap-10 overflow-x-auto md:overflow-visible pb-6 pt-2 px-4 sm:px-2 no-scrollbar snap-x snap-mandatory md:snap-none">
            {articles.map((article) => {
              return (
                <div
                  key={article.id}
                  className="hanging-card-wrapper relative w-[85vw] sm:w-[350px] md:w-[31.5%] lg:w-[32%] shrink-0 group cursor-pointer snap-center"
                  style={{
                    '--base-rot': `${article.baseRotation}deg`,
                  }}
                >
                  {/* Left Clip */}
                  <div
                    className="absolute -top-[30px] sm:-top-[34px] left-[17%] z-30 pointer-events-none"
                    aria-hidden="true"
                  >
                    <BinderClip />
                  </div>

                  {/* Right Clip */}
                  <div
                    className="absolute -top-[30px] sm:-top-[34px] right-[17%] z-30 pointer-events-none"
                    aria-hidden="true"
                  >
                    <BinderClip />
                  </div>

                  {/* The Physical Paper Card */}
                  <article
                    className="hanging-card bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-4 pb-6 transition-all duration-300 border border-black/[0.04] shadow-[0_16px_36px_-6px_rgba(0,0,0,0.14),0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_50px_-8px_rgba(0,0,0,0.22),0_8px_20px_rgba(0,0,0,0.08)] flex flex-col justify-between"
                    style={{
                      transform: `rotate(${article.baseRotation}deg)`,
                    }}
                  >
                    <div>
                      {/* Article Image Container */}
                      <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-gray-100 shadow-inner">
                        <img
                          src={article.image}
                          alt={article.imageAlt}
                          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap items-center gap-2 mt-4">
                        {article.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold ${
                              tag.isPrimary
                                ? 'bg-[#FFF0EB] text-[#FF4D0A]'
                                : 'bg-[#FFF0EB] text-[#7A3212]'
                            }`}
                          >
                            {tag.label}
                          </span>
                        ))}
                      </div>

                      {/* Title */}
                      <h3 className="text-[#111111] font-extrabold text-[16px] sm:text-[17px] lg:text-[18px] xl:text-[19px] leading-[1.28] mt-3 min-h-[48px] sm:min-h-[52px]">
                        {article.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[#555555] text-xs sm:text-[13px] leading-relaxed mt-2.5">
                        {article.description}
                      </p>
                    </div>

                    {/* CTA Link */}
                    <div className="mt-5 pt-1">
                      <a
                        href={article.link}
                        className="inline-flex items-center gap-1.5 text-[#FF4D0A] hover:text-[#E03E00] font-bold text-xs sm:text-[13.5px] transition-colors duration-200"
                        aria-label={`Read article: ${article.title}`}
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div className="flex justify-center mt-12 sm:mt-16">
          <LiquidButton
            type="button"
            size="none"
            fillColor="#FF4D0A"
            textColor="#111111"
            activeTextColor="#FFFFFF"
            borderColor="#FF4D0A"
            className="px-10 py-3 border-2 bg-white font-extrabold text-[15px] tracking-wide shadow-sm hover:shadow-[0_8px_24px_rgba(255,77,10,0.35)]"
          >
            View More
          </LiquidButton>
        </div>
      </div>

      {/* Scoped CSS for natural pendulum sway kinematics & mobile styling */}
      <style>{`
        @keyframes swayPendulum {
          0% {
            transform: rotate(var(--base-rot));
          }
          20% {
            transform: rotate(calc(var(--base-rot) + 2.2deg));
          }
          40% {
            transform: rotate(calc(var(--base-rot) - 1.8deg));
          }
          60% {
            transform: rotate(calc(var(--base-rot) + 1.0deg));
          }
          80% {
            transform: rotate(calc(var(--base-rot) - 0.5deg));
          }
          100% {
            transform: rotate(var(--base-rot));
          }
        }

        .hanging-card-wrapper {
          transform-origin: 50% -20px;
        }

        .hanging-card-wrapper:hover {
          animation: swayPendulum 2.4s ease-in-out infinite alternate;
        }

        @media (prefers-reduced-motion: reduce) {
          .hanging-card-wrapper:hover {
            animation: none;
          }
        }

        /* Hide scrollbar for Chrome, Safari and Opera */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        /* Hide scrollbar for IE, Edge and Firefox */
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
