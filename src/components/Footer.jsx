import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { ABOUT_ROUTE, CONTACT_ROUTE, PRIVACY_ROUTE, TERMS_ROUTE, isLegalRoute, navigateTo } from '../utils/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSectionLink = (e, hash) => {
    if (typeof window !== 'undefined' && isLegalRoute(window.location.pathname)) {
      e.preventDefault();
      navigateTo(`/${hash}`);
    }
  };

  const handlePrivacyClick = (e) => {
    e.preventDefault();
    navigateTo(PRIVACY_ROUTE);
  };

  const handleTermsClick = (e) => {
    e.preventDefault();
    navigateTo(TERMS_ROUTE);
  };

  return (
    <footer
      id="site-footer"
      className="relative w-full overflow-hidden bg-white text-[#111111] pt-16 sm:pt-20 lg:pt-24 pb-8 px-4 sm:px-6 md:px-10 lg:px-14 border-t border-[#EAEAEA]"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* ── Background Subtle Light Grid ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #EAEAEA 1px, transparent 1px), linear-gradient(to bottom, #EAEAEA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* ── Soft Ambient Background Illumination ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[750px] h-[380px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(255, 77, 10, 0.05) 0%, transparent 70%)',
          filter: 'blur(75px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -right-20 w-[450px] h-[450px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 196, 214, 0.04) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* ── Main Footer Canvas Container (1480px Max) ── */}
      <div className="relative z-10 max-w-[1480px] mx-auto">
        {/* ══════════════════════════════════════════════════════════════
            1. TOP BRANDING AREA (CENTERED LOGO + TAGLINE)
           ══════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
          <a
            href="#home"
            onClick={(e) => handleSectionLink(e, '#home')}
            className="inline-flex items-center group focus:outline-none"
            aria-label="Optimizers Global LLC Home"
          >
            <img
              src="/images/logo_global.png"
              alt="Optimizers Global LLC"
              className="h-9 sm:h-11 w-auto object-contain block transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
          </a>

          <p className="text-[#666666] text-[14px] sm:text-[15px] leading-[1.65] font-normal font-poppins max-w-[680px] mx-auto mt-4 sm:mt-5">
            Strategy, creative execution, and performance marketing for ambitious businesses worldwide. Rooted in the UAE with a global outlook.
          </p>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            2. SOCIAL MEDIA ROW WITH REFINED HORIZONTAL ACCENTS
           ══════════════════════════════════════════════════════════════ */}
        <div className="w-full flex items-center justify-center gap-4 sm:gap-6 my-8 sm:my-10">
          {/* Left Divider with Angled Orange Accent */}
          <div className="flex-1 hidden md:flex items-center justify-end">
            <svg
              className="w-full max-w-[460px] h-8 overflow-visible"
              viewBox="0 0 460 32"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 16 L 250 16 L 275 28 L 365 28 L 390 16 L 460 16"
                stroke="#EAEAEA"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 250 16 L 275 28"
                stroke="#FF4D0A"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Centered Social Media Buttons Row */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#EAEAEA] bg-[#FAFAF8] flex items-center justify-center text-[#111111] hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(10,102,194,0.3)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <span className="font-bold text-[14px] sm:text-[15px] font-poppins">in</span>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#EAEAEA] bg-[#FAFAF8] flex items-center justify-center text-[#111111] hover:text-white hover:bg-gradient-to-tr hover:from-[#FD1D1D] hover:to-[#E1306C] hover:border-transparent shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(225,48,108,0.3)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <svg className="w-5 h-5 fill-none stroke-current stroke-[1.8]" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#EAEAEA] bg-[#FAFAF8] flex items-center justify-center text-[#111111] hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(24,119,242,0.3)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <span className="font-bold text-[16px] sm:text-[17px] font-serif">f</span>
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#EAEAEA] bg-[#FAFAF8] flex items-center justify-center text-[#111111] hover:text-white hover:bg-[#FF0000] hover:border-[#FF0000] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(255,0,0,0.3)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>

          {/* Right Divider */}
          <div className="flex-1 hidden md:flex items-center justify-start">
            <svg
              className="w-full max-w-[460px] h-8 overflow-visible"
              viewBox="0 0 460 32"
              fill="none"
              preserveAspectRatio="none"
              style={{ transform: 'scaleX(-1)' }}
            >
              <path
                d="M 0 16 L 250 16 L 275 28 L 365 28 L 390 16 L 460 16"
                stroke="#EAEAEA"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 250 16 L 275 28"
                stroke="#FF4D0A"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            3. MAIN FOOTER CONTENT — FOUR COLUMNS
           ══════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 sm:mt-16 mb-16 sm:mb-20 gap-8 lg:gap-0">
          {/* ── Column 1: COMPANY ── */}
          <div className="relative flex flex-col pr-0 sm:pr-8 lg:pr-10 pb-4 lg:pb-0">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-4 h-[2px] bg-[#FF4D0A] rounded-full" />
              <h3 className="text-[#FF4D0A] text-[12px] font-bold tracking-[0.2em] uppercase font-neue">
                COMPANY
              </h3>
            </div>
            <ul className="space-y-3.5 font-poppins text-[13.5px] sm:text-[14px]">
              <li>
                <a href="#home" onClick={(e) => handleSectionLink(e, '#home')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(ABOUT_ROUTE);
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  About Us
                </a>
              </li>
              <li>
                <a href="#case-studies" onClick={(e) => handleSectionLink(e, '#case-studies')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#blog" onClick={(e) => handleSectionLink(e, '#blog')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Blog & Insights
                </a>
              </li>
              <li>
                <a href="#trusted-clients" onClick={(e) => handleSectionLink(e, '#trusted-clients')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(CONTACT_ROUTE);
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  Contact Us
                </a>
              </li>
            </ul>

            <div
              aria-hidden="true"
              className="hidden lg:block absolute right-0 top-1 bottom-1 w-[1px] bg-[#EAEAEA]"
            />
          </div>

          {/* ── Column 2: SERVICES ── */}
          <div className="relative flex flex-col px-0 sm:px-8 lg:px-10 pb-4 lg:pb-0">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-4 h-[2px] bg-[#FF4D0A] rounded-full" />
              <h3 className="text-[#FF4D0A] text-[12px] font-bold tracking-[0.2em] uppercase font-neue">
                SERVICES
              </h3>
            </div>
            <ul className="space-y-3.5 font-poppins text-[13.5px] sm:text-[14px]">
              <li>
                <a
                  href="/services#seo"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/services#seo');
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  Search Engine Optimization
                </a>
              </li>
              <li>
                <a
                  href="/services#google-ads"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/services#google-ads');
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  Google Ads Marketing
                </a>
              </li>
              <li>
                <a
                  href="/services#social-media-marketing"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/services#social-media-marketing');
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  Social Media Marketing
                </a>
              </li>
              <li>
                <a
                  href="/services#content-marketing"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/services#content-marketing');
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  Content Marketing
                </a>
              </li>
              <li>
                <a
                  href="/services#video-production"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/services#video-production');
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  Video Marketing
                </a>
              </li>
              <li>
                <a
                  href="/services#website-development"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/services#website-development');
                  }}
                  className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium"
                >
                  Web Development
                </a>
              </li>
            </ul>

            <div
              aria-hidden="true"
              className="hidden lg:block absolute right-0 top-1 bottom-1 w-[1px] bg-[#EAEAEA]"
            />
          </div>

          {/* ── Column 3: INDUSTRIES ── */}
          <div className="relative flex flex-col px-0 sm:px-8 lg:px-10 pb-4 lg:pb-0">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-4 h-[2px] bg-[#FF4D0A] rounded-full" />
              <h3 className="text-[#FF4D0A] text-[12px] font-bold tracking-[0.2em] uppercase font-neue">
                INDUSTRIES
              </h3>
            </div>
            <ul className="space-y-3.5 font-poppins text-[13.5px] sm:text-[14px]">
              <li>
                <a href="#industries" onClick={(e) => handleSectionLink(e, '#industries')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium leading-[1.4]">
                  Professional Services &<br />Real Estate
                </a>
              </li>
              <li>
                <a href="#industries" onClick={(e) => handleSectionLink(e, '#industries')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Retail & E-commerce
                </a>
              </li>
              <li>
                <a href="#industries" onClick={(e) => handleSectionLink(e, '#industries')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Construction & Manufacturing
                </a>
              </li>
              <li>
                <a href="#industries" onClick={(e) => handleSectionLink(e, '#industries')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Healthcare & Clinics
                </a>
              </li>
              <li>
                <a href="#industries" onClick={(e) => handleSectionLink(e, '#industries')} className="text-[#555555] hover:text-[#FF4D0A] transition-all duration-200 inline-block hover:translate-x-1 font-medium">
                  Education & Training
                </a>
              </li>
            </ul>

            <div
              aria-hidden="true"
              className="hidden lg:block absolute right-0 top-1 bottom-1 w-[1px] bg-[#EAEAEA]"
            />
          </div>

          {/* ── Column 4: CONTACT US ── */}
          <div className="flex flex-col pl-0 sm:pl-8 lg:pl-10">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-4 h-[2px] bg-[#FF4D0A] rounded-full" />
              <h3 className="text-[#FF4D0A] text-[12px] font-bold tracking-[0.2em] uppercase font-neue">
                CONTACT US
              </h3>
            </div>

            <div className="flex flex-col space-y-3.5">
              {/* Card 1: PHONE */}
              <a
                href="tel:+97141234567"
                className="group relative rounded-[16px] border border-[#EAEAEA] hover:border-[#FF4D0A] bg-[#FAFAF8] hover:bg-white px-4 py-3.5 flex items-center gap-3.5 shadow-sm hover:shadow-[0_8px_24px_rgba(255,77,10,0.12)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-full bg-[#FF4D0A]/10 text-[#FF4D0A] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#FF4D0A] group-hover:text-white transition-all">
                  <Phone className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[#888888] text-[10.5px] font-semibold tracking-[0.18em] uppercase font-neue">
                    PHONE
                  </span>
                  <span className="text-[#111111] text-[14px] sm:text-[14.5px] font-bold font-neue tracking-wide group-hover:text-[#FF4D0A] transition-colors">
                    +971 4 123 4567
                  </span>
                </div>
              </a>

              {/* Card 2: EMAIL */}
              <a
                href="mailto:info@optimizersglobal.com"
                className="group relative rounded-[16px] border border-[#EAEAEA] hover:border-[#FF4D0A] bg-[#FAFAF8] hover:bg-white px-4 py-3.5 flex items-center gap-3.5 shadow-sm hover:shadow-[0_8px_24px_rgba(255,77,10,0.12)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-full bg-[#FF4D0A]/10 text-[#FF4D0A] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#FF4D0A] group-hover:text-white transition-all">
                  <Mail className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[#888888] text-[10.5px] font-semibold tracking-[0.18em] uppercase font-neue">
                    EMAIL
                  </span>
                  <span className="text-[#111111] text-[13.5px] sm:text-[14px] font-bold font-neue tracking-tight group-hover:text-[#FF4D0A] transition-colors">
                    info@optimizersglobal.com
                  </span>
                </div>
              </a>

              {/* Card 3: ADDRESS */}
              <a
                href="https://maps.google.com/?q=Dubai,+United+Arab+Emirates"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-[16px] border border-[#EAEAEA] hover:border-[#FF4D0A] bg-[#FAFAF8] hover:bg-white px-4 py-3.5 flex items-center gap-3.5 shadow-sm hover:shadow-[0_8px_24px_rgba(255,77,10,0.12)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-full bg-[#FF4D0A]/10 text-[#FF4D0A] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#FF4D0A] group-hover:text-white transition-all">
                  <MapPin className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[#888888] text-[10.5px] font-semibold tracking-[0.18em] uppercase font-neue">
                    ADDRESS
                  </span>
                  <span className="text-[#111111] text-[13.5px] sm:text-[14px] font-bold font-neue tracking-tight group-hover:text-[#FF4D0A] transition-colors">
                    Dubai, United Arab Emirates
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            4. BOTTOM LEGAL AND COPYRIGHT BAR
           ══════════════════════════════════════════════════════════════ */}
        <div className="relative w-full pt-6 border-t border-[#EAEAEA]">
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] sm:text-[13px] text-[#666666] font-poppins">
            <div className="flex items-center gap-3">
              <a
                href="/privacy-policy"
                onClick={handlePrivacyClick}
                className="hover:text-[#FF4D0A] transition-colors"
              >
                Privacy Policy
              </a>
              <span className="text-[#CCCCCC]">|</span>
              <a
                href="/terms-and-conditions"
                onClick={handleTermsClick}
                className="hover:text-[#FF4D0A] transition-colors"
              >
                Terms & Conditions
              </a>
            </div>

            <div>
              © {currentYear} <strong className="text-[#111111] font-bold">Optimizers Global LLC</strong>. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
