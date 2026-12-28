import React from 'react';
import { Play } from 'lucide-react';

export default function Hero() {
  const handleConsultationClick = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = '#contact';
    }
  };

  return (
    <section
      id="home"
      className="relative pt-[92px] sm:pt-[98px] md:pt-[106px] lg:pt-[112px] pb-10 sm:pb-12 lg:pb-16 min-h-[calc(100vh-88px)] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-white via-[#FAFAF8] to-white font-['Montserrat',sans-serif]"
    >
      {/* Background Decorative Ambient Warm Glow */}
      <div
        className="absolute top-10 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_70%_30%,_rgba(255,120,40,0.10),_rgba(255,180,80,0.03)_45%,_transparent_70%)] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 left-[-100px] w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(240,240,245,0.7),_transparent_70%)] pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* ============================================================== */}
      {/* MOBILE HERO LAYOUT (Screen width < 768px)                       */}
      {/* Pixel-perfect reproduction of reference.png                    */}
      {/* ============================================================== */}
      <div className="block md:hidden w-full px-5 sm:px-6">
        <div className="max-w-[440px] mx-auto">
          {/* Eyebrow: STRATEGY • CREATIVITY • PERFORMANCE */}
          <div className="mb-2">
            <span className="text-[11px] min-[360px]:text-[12.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.12em] min-[360px]:tracking-[0.16em] text-[#FF4D0A] inline-block">
              STRATEGY • CREATIVITY • PERFORMANCE
            </span>
            {/* Small orange decorative line beneath eyebrow */}
            <div className="w-14 sm:w-16 h-[3.5px] bg-[#FF4D0A] rounded-full mt-2 mb-6" />
          </div>

          {/* Main Hero Heading: 4 lines */}
          <h1 className="tracking-[-0.035em] mb-7">
            <span className="block text-[46px] sm:text-[52px] font-extrabold text-[#111111] leading-[0.96]">
              Digital
            </span>
            <span className="block text-[46px] sm:text-[52px] font-extrabold text-[#FF4D0A] leading-[0.96] my-1">
              Marketing
            </span>
            <span className="block text-[46px] sm:text-[52px] font-extrabold text-[#111111] leading-[0.96] mb-1">
              & Growth
            </span>
            <span className="block text-[46px] sm:text-[52px] font-extrabold text-[#111111] leading-[0.96]">
              Consultancy.
            </span>
          </h1>

          {/* Creative Split Image Section (67% Left, 33% Right) */}
          <div className="w-full flex items-stretch overflow-hidden mb-6 aspect-[1/1.05] max-h-[460px] shadow-sm">
            {/* Left Section: approx 67% width with double-exposure portrait */}
            <div className="w-[67%] relative overflow-hidden bg-[#F0F0F2]">
              <picture>
                <source
                  srcSet="/images/hero-mobile-optimized.webp 760w, /images/hero-optimized.webp 1448w"
                  sizes="(max-width: 767px) 67vw, 740px"
                  type="image/webp"
                />
                <img
                  src="/images/hero.png"
                  alt="Optimizers Global LLC - Digital Marketing Consultancy in Dubai"
                  width={1448}
                  height={1086}
                  className="w-full h-full object-cover object-[center_12%] scale-[1.04] select-none block"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>

            {/* Right Section: approx 33% width dark charcoal panel (#242424) */}
            <div className="w-[33%] bg-[#242424] flex flex-col justify-between items-center py-7 sm:py-8 relative overflow-hidden select-none">
              {/* Vertical white text: IDEAS INTO IMPACT */}
              <div className="flex-1 flex items-center justify-center w-full">
                <span
                  className="text-white font-bold text-[14px] sm:text-[16px] uppercase tracking-[0.22em] whitespace-nowrap transform rotate-90 origin-center select-none"
                  style={{ letterSpacing: '0.22em' }}
                >
                  IDEAS INTO IMPACT
                </span>
              </div>

              {/* Small solid orange circular element toward the lower part */}
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#FF4D0A] flex-shrink-0 mb-3 shadow-xs" />
            </div>
          </div>

          {/* Supporting Heading */}
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#111111] tracking-tight mb-3">
            Strategic. Creative. Results-Driven.
          </h2>

          {/* Description */}
          <p className="text-[#444444] text-[15px] sm:text-[16px] leading-[1.6] font-normal mb-7 max-w-[440px]">
            We bring strategy, creative thinking, and performance marketing together to help ambitious businesses scale across international markets.
          </p>

          {/* Call-To-Action Buttons: Single row (wraps gracefully on screens < 370px) */}
          <div className="flex flex-wrap min-[370px]:flex-nowrap items-center gap-3.5 sm:gap-5 pb-2">
            {/* Primary Action Button */}
            <button
              onClick={handleConsultationClick}
              className="h-[52px] px-6 sm:px-7 rounded-full bg-[#FF4D0A] hover:bg-[#E84305] text-white text-[14px] sm:text-[15px] font-bold tracking-wide transition-all shadow-[0_4px_16px_rgba(255,77,10,0.32)] hover:shadow-[0_8px_24px_rgba(255,77,10,0.45)] active:scale-[0.98] cursor-pointer inline-flex items-center justify-center whitespace-nowrap flex-shrink-0"
            >
              <span>Get Free Consultation</span>
            </button>

            {/* Secondary Action: Watch Intro */}
            <button
              type="button"
              disabled
              title="Video preview coming soon"
              aria-label="Watch Introduction video"
              className="inline-flex items-center gap-2.5 sm:gap-3 group opacity-95 hover:opacity-100 transition-opacity cursor-pointer focus:outline-none whitespace-nowrap"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#111111] text-white flex items-center justify-center shadow-md transition-transform group-hover:scale-105 group-active:scale-95 flex-shrink-0">
                <Play className="w-4 h-4 fill-white ml-0.5 text-white" />
              </div>
              <span className="text-[14px] sm:text-[15px] font-bold text-[#111111] tracking-tight">
                Watch Intro
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* TABLET & DESKTOP HERO LAYOUT (Screen width >= 768px)           */}
      {/* Exact preservation of existing desktop/tablet implementation   */}
      {/* ============================================================== */}
      <div className="hidden md:block max-w-[1440px] xl:max-w-[1480px] mx-auto px-6 sm:px-8 lg:px-12 w-full my-auto">
        {/* Two-Column Composition: Left (approx 49%) & Right (approx 51%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* LEFT COLUMN: Text Content (lg:col-span-7 xl:col-span-6) */}
          <div className="lg:col-span-7 xl:col-span-6 z-20 pb-4 lg:pb-6">
            {/* Eyebrow */}
            <div className="mb-5">
              <span className="text-[13px] sm:text-[14px] font-bold uppercase tracking-[2px] text-[#FF4D0A] inline-block">
                STRATEGY • CREATIVITY • PERFORMANCE
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[34px] sm:text-[44px] md:text-[48px] lg:text-[48px] xl:text-[56px] 2xl:text-[62px] font-extrabold text-[#111111] leading-[1.09] tracking-[-0.03em] mb-6">
              <span className="block whitespace-normal sm:whitespace-nowrap">Digital Marketing</span>
              <span className="block whitespace-normal sm:whitespace-nowrap">
                & Growth Consultancy.
              </span>
            </h1>

            {/* Supporting Heading */}
            <h2 className="text-[20px] sm:text-[22px] lg:text-[23px] xl:text-[25px] font-bold text-[#111111] tracking-tight mb-5">
              Strategic. Creative. Results-Driven.
            </h2>

            {/* Description */}
            <p className="text-[#666666] text-[15px] sm:text-[16px] leading-[1.65] font-normal max-w-[520px] xl:max-w-[550px] mb-9">
              We bring strategy, creative thinking, and performance marketing together to help ambitious businesses scale with precision across global markets.
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              {/* Primary CTA */}
              <button
                onClick={handleConsultationClick}
                className="h-[52px] sm:h-[56px] px-8 sm:px-9 rounded-full bg-[#FF4D0A] hover:bg-[#E84305] text-white text-[15px] font-semibold tracking-wide transition-all duration-300 shadow-[0_4px_16px_rgba(255,77,10,0.32)] hover:shadow-[0_8px_24px_rgba(255,77,10,0.45)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer inline-flex items-center justify-center whitespace-nowrap"
              >
                <span>Get Free Consultation</span>
              </button>

              {/* Secondary Action: Watch Introduction */}
              <button
                type="button"
                disabled
                title="Video preview coming soon"
                aria-label="Watch Introduction video (coming soon)"
                className="inline-flex items-center gap-3.5 group opacity-90 hover:opacity-100 transition-opacity cursor-not-allowed focus:outline-none whitespace-nowrap"
              >
                <div className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center shadow-md transition-transform group-hover:scale-105 group-active:scale-95 flex-shrink-0">
                  <Play className="w-4 h-4 fill-white ml-0.5 text-white" />
                </div>
                <span className="text-[15px] font-semibold text-[#111111] tracking-tight">
                  Watch Introduction
                </span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Main Hero Artwork (lg:col-span-5 xl:col-span-6) */}
          <div className="lg:col-span-5 xl:col-span-6 relative flex justify-center lg:justify-start items-end lg:pl-6 xl:pl-10">
            {/* Visual Container */}
            <div className="relative w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[580px] xl:max-w-[650px] 2xl:max-w-[700px] flex items-end justify-center lg:justify-start">
              {/* Circular Rotating Badge */}
              <div className="hidden xl:block absolute -top-4 right-4 xl:right-8 z-20 pointer-events-none select-none">
                <div className="relative w-24 h-24 xl:w-26 xl:h-26">
                  <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow opacity-85">
                    <path
                      id="circlePathHero"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text className="text-[8.5px] font-bold uppercase tracking-[0.22em] fill-[#111111]">
                      <textPath href="#circlePathHero" startOffset="0%">
                        • GLOBAL • STRATEGY • PERFORMANCE • GROWTH
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#FF4D0A] shadow-sm" />
                </div>
              </div>

              {/* Editorial Script Text */}
              <div className="hidden xl:block absolute top-[52%] -right-2 xl:-right-6 z-20 pointer-events-none select-none transform -rotate-12">
                <span className="font-script text-[32px] xl:text-[38px] font-bold text-[#222222] leading-[0.95] drop-shadow-sm block">
                  Turn
                  <br />
                  Ideas into
                  <br />
                  Impact
                </span>
              </div>

              {/* Ambient Glow */}
              <div
                className="absolute inset-x-6 top-8 bottom-4 rounded-full bg-gradient-to-tr from-[#FF4D0A]/12 via-amber-200/25 to-transparent blur-3xl -z-10 pointer-events-none"
                aria-hidden="true"
              />

              {/* Hero Model Image */}
              <div className="relative z-10 w-[105%] lg:w-[115%] flex justify-center lg:justify-start lg:-ml-48 xl:-ml-64 2xl:-ml-72">
                <picture className="w-full block">
                  <source
                    srcSet="/images/hero-optimized.webp 1448w"
                    sizes="(max-width: 1024px) 540px, 740px"
                    type="image/webp"
                  />
                  <img
                    src="/images/hero.png"
                    alt="Optimizers Global LLC - Digital Marketing Consultancy in Dubai"
                    width={1448}
                    height={1086}
                    className="w-full h-auto object-contain select-none block drop-shadow-[0_12px_28px_rgba(0,0,0,0.06)] scale-105 origin-left"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
