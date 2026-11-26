import React from 'react';
import { ArrowRight, Check, Star } from 'lucide-react';

export default function FinalCTASection() {
  return (
    <section
      id="final-cta"
      className="relative w-full overflow-hidden py-20 sm:py-24 lg:py-32 px-4 sm:px-6 md:px-10 lg:px-12 flex justify-center items-center bg-[#FAFAF8] text-[#111111]"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* ── Background Subtle Light Technical Grid ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #EAEAEA 1px, transparent 1px), linear-gradient(to bottom, #EAEAEA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* ── Background Grid Glowing Points ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-20 w-1.5 h-1.5 rounded-full bg-[#FF4D0A]/60 shadow-[0_0_8px_rgba(255,77,10,0.5)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-28 w-1.5 h-1.5 rounded-full bg-[#00C4D6]/60 shadow-[0_0_8px_rgba(0,196,214,0.5)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-32 w-1.5 h-1.5 rounded-full bg-[#00C4D6]/60 shadow-[0_0_8px_rgba(0,196,214,0.5)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 right-20 w-1.5 h-1.5 rounded-full bg-[#FF4D0A]/60 shadow-[0_0_8px_rgba(255,77,10,0.5)]"
      />

      {/* ── Atmospheric Radial Glows ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[650px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(255, 77, 10, 0.04) 0%, rgba(0, 196, 214, 0.02) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* ══════════════════════════════════════════════════════════════
          LARGE CENTERED FUTURISTIC LIGHT BORDER FRAME CONTAINER
         ══════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 w-full max-w-[1280px] min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] rounded-[32px] sm:rounded-[38px] bg-white border border-[#EAEAEA] overflow-hidden flex flex-col justify-between p-8 sm:p-12 md:p-16 lg:p-20 shadow-[0_24px_70px_rgba(0,0,0,0.06)] group">
        {/* Top-Right Soft Orange Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 77, 10, 0.12) 0%, transparent 70%)',
            filter: 'blur(35px)',
          }}
        />

        {/* Bottom-Left Soft Cyan Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-12 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 196, 214, 0.10) 0%, transparent 70%)',
            filter: 'blur(35px)',
          }}
        />

        {/* ── Futuristic SVG Vector Frame Detailing (Light Theme Refined) ── */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
          viewBox="0 0 1200 680"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Main Outline Path */}
          <path
            d="M 180 20 L 960 20 L 1020 38 L 1090 38 C 1125 50, 1145 70, 1150 100 L 1150 560 C 1145 595, 1120 625, 1080 635 L 200 635 L 140 610 C 105 598, 75 575, 60 535 L 60 120 C 65 75, 100 35, 140 22 Z"
            stroke="#EAEAEA"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />

          {/* Top-Right Orange Accent Bar */}
          <path
            d="M 1030 18 L 1095 35 L 1135 68"
            stroke="#FF4D0A"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Bottom-Left Cyan Floating Bracket */}
          <path
            d="M 60 575 L 105 635 L 165 640"
            stroke="#00C4D6"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Left Edge Small Vertical Dots */}
          <circle cx="42" cy="240" r="3" fill="#FF4D0A" />
          <circle cx="42" cy="265" r="2.2" fill="#00C4D6" fillOpacity="0.8" />
          <circle cx="42" cy="290" r="2.2" fill="#00C4D6" fillOpacity="0.5" />

          {/* Right Edge Small Vertical Dots */}
          <circle cx="1168" cy="435" r="2.2" fill="#00C4D6" fillOpacity="0.5" />
          <circle cx="1168" cy="460" r="3" fill="#FF4D0A" />
          <circle cx="1168" cy="485" r="2.2" fill="#00C4D6" fillOpacity="0.8" />
        </svg>

        {/* ── Content Container ── */}
        <div className="relative z-20 flex flex-col items-center justify-between text-center h-full my-auto">
          {/* Top Kicker Label */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <span className="w-8 sm:w-10 h-[2px] bg-[#FF4D0A] shrink-0 rounded-full" />
            <p className="text-[#FF4D0A] text-[12px] sm:text-[13px] font-bold tracking-[0.24em] uppercase font-neue">
              LET'S GROW TOGETHER
            </p>
            <span className="w-8 sm:w-10 h-[2px] bg-[#FF4D0A] shrink-0 rounded-full" />
          </div>

          {/* Main Heading */}
          <h2 className="font-neue font-black text-[36px] sm:text-[50px] md:text-[62px] lg:text-[72px] leading-[1.06] tracking-[-0.03em] text-center max-w-[1050px] mx-auto">
            <span className="block text-[#111111]">Your next stage of growth</span>
            <span className="block text-[#777777] mt-1 sm:mt-2">starts with a conversation.</span>
          </h2>

          {/* Supporting Paragraph */}
          <p className="text-[#555555] text-[15px] sm:text-[17px] md:text-[18px] leading-[1.7] font-normal font-poppins text-center max-w-[840px] mx-auto mt-6 sm:mt-7 mb-8 sm:mb-12">
            Tell us what you're building. Let's explore how the right strategy, creative thinking, and digital execution can help move your business forward with measurable precision.
          </p>

          {/* CTA Action Buttons Container */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-10 sm:mb-14">
            {/* Primary WhatsApp Button */}
            <a
              href="https://wa.me/97141234567?text=Hello%20Optimizers%20Team%2C%20I%20would%20like%20to%20book%20my%20free%2045-minute%20digital%20marketing%20consultancy%20session."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto min-w-[280px] sm:min-w-[320px] h-[58px] sm:h-[64px] px-8 rounded-full bg-gradient-to-r from-[#25D366] to-[#1EBE5D] hover:brightness-105 text-white font-bold text-[15.5px] sm:text-[16.5px] font-poppins shadow-[0_10px_28px_rgba(37,211,102,0.35)] hover:shadow-[0_14px_36px_rgba(37,211,102,0.5)] hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
            >
              {/* WhatsApp Logo SVG */}
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-10.416c-4.409 0-8 3.59-8 8 0 1.41.367 2.732 1.006 3.88l-1.069 3.91 4.026-1.055c1.107.604 2.375.946 3.725.946 4.409 0 8-3.591 8-8s-3.591-7.681-7.688-7.681z" />
              </svg>
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {/* Direct Consultation / Call Button */}
            <a
              href="tel:+97141234567"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[220px] h-[58px] sm:h-[64px] px-8 rounded-full bg-[#111111] hover:bg-[#FF4D0A] text-white font-bold text-[15.5px] sm:text-[16.5px] font-poppins shadow-[0_6px_22px_rgba(0,0,0,0.1)] hover:shadow-[0_12px_28px_rgba(255,77,10,0.3)] hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
            >
              <span>Call Us Directly</span>
              <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* ── Bottom Credibility Information Row ── */}
          <div className="w-full pt-8 sm:pt-10 border-t border-[#EAEAEA] flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-14">
            {/* Google Premier Partner */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#00C4D6]/10 text-[#00C4D6] flex items-center justify-center border border-[#00C4D6]/30 shadow-sm">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <span className="text-[#111111] text-[14px] sm:text-[14.5px] font-semibold font-poppins tracking-tight">
                Google Premier Partner
              </span>
            </div>

            {/* Divider 1 */}
            <div className="h-6 w-[1.5px] bg-[#EAEAEA] hidden sm:block" />

            {/* Meta Business Partner */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#0081FB]/10 text-[#0081FB] flex items-center justify-center border border-[#0081FB]/30 shadow-sm">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <span className="text-[#111111] text-[14px] sm:text-[14.5px] font-semibold font-poppins tracking-tight">
                Meta Business Partner
              </span>
            </div>

            {/* Divider 2 */}
            <div className="h-6 w-[1.5px] bg-[#EAEAEA] hidden sm:block" />

            {/* 5.0 Google Reviews (80+) */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FF9900]/10 text-[#FF9900] flex items-center justify-center border border-[#FF9900]/30 shadow-sm">
                <Star className="w-4 h-4 fill-[#FF9900] text-[#FF9900]" />
              </div>
              <span className="text-[#111111] text-[14px] sm:text-[14.5px] font-semibold font-poppins tracking-tight">
                5.0 Google Reviews (80+)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
