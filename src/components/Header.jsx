import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Accessibility: Respect prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (logoRef.current) {
        gsap.set(logoRef.current, { opacity: 1, scale: 1, y: 0 });
      }
      if (navRef.current) {
        gsap.set(navRef.current.children, { opacity: 1, y: 0 });
      }
      if (ctaRef.current) {
        gsap.set(ctaRef.current, { opacity: 1, y: 0 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const initialY = isMobile ? 8 : 12;

      // ==========================================================
      // PHASE 01 — INITIAL STATE
      // Logo opacity: 0, scale: 0.94, translateY: 12px (8px mobile)
      // Geometrically centered within its visual display area
      // ==========================================================
      if (logoRef.current) {
        gsap.set(logoRef.current, {
          opacity: 0,
          scale: 0.94,
          y: initialY,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
        });
      }

      // Initial state for coordinated header elements
      if (navRef.current && navRef.current.children.length > 0) {
        gsap.set(navRef.current.children, {
          opacity: 0,
          y: 6,
        });
      }
      if (ctaRef.current) {
        gsap.set(ctaRef.current, {
          opacity: 0,
          y: 6,
        });
      }

      // Master Timeline for Cinematic Reveal
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // ==========================================================
      // PHASE 02 — REVEAL
      // Animate to: opacity: 1, scale: 1, translateY: 0
      // Duration: 0.9s, Easing: power3.out
      // Gently settles into final position
      // ==========================================================
      if (logoRef.current) {
        tl.to(logoRef.current, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
        });
      }

      // ==========================================================
      // PHASE 03 — PREMIUM HOLD
      // Fully visible and perfectly centered
      // Hold duration: ~0.35s
      // No continuous movement
      // ==========================================================
      tl.to({}, { duration: 0.35 });

      // ==========================================================
      // PHASE 04 — REFERENCE-INSPIRED VISUAL TRANSITION
      // Coordinated subtle entrance for navbar links and CTA
      // ==========================================================
      if (navRef.current && navRef.current.children.length > 0) {
        tl.to(
          navRef.current.children,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.05,
            ease: 'power2.out',
          },
          '-=0.15'
        );
      }

      if (ctaRef.current) {
        tl.to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
          },
          '-=0.35'
        );
      }
    }, headerRef);

    return () => ctx.revert();
  }, []);

  const handleConsultationClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = '#contact';
    }
  };

  const navLinks = [
    { label: 'Home', href: '#home', active: true },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] border-b border-[#EAEAEA]/80'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-8 xl:px-12 h-[86px] lg:h-[92px] flex items-center justify-between">
        
        {/* LEFT: Logo & Wordmark (flex-1 to balance right side) */}
        <div className="flex-1 flex items-center justify-start min-w-0">
          <a
            ref={logoRef}
            href="#home"
            className="inline-flex items-center gap-2 sm:gap-2.5 xl:gap-3 group focus:outline-none flex-shrink-0 select-none"
            aria-label="Optimizers Global LLC Home"
          >
            {/* Official Logo Icon sampled from Optimizers Global LLC branding */}
            <div className="w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10 relative flex items-center justify-center flex-shrink-0 aspect-square">
              <svg viewBox="0 0 40 40" className="w-full h-full aspect-square" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer Cyan Loop */}
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  stroke="#00C4D6"
                  strokeWidth="3.2"
                  strokeDasharray="68 25"
                  strokeLinecap="round"
                  transform="rotate(-45 20 20)"
                />
                {/* Inner Orange Loop */}
                <circle
                  cx="20"
                  cy="20"
                  r="10.5"
                  stroke="#FF4D0A"
                  strokeWidth="3.2"
                  strokeDasharray="42 20"
                  strokeLinecap="round"
                  transform="rotate(135 20 20)"
                />
                {/* Center Accent Dot */}
                <circle cx="20" cy="20" r="3.5" fill="#111111" />
              </svg>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 text-[13px] min-[360px]:text-[15px] sm:text-[18px] xl:text-[21px] tracking-tight leading-none whitespace-nowrap">
              <span className="font-extrabold text-[#111111] group-hover:text-black transition-colors">
                OPTIMIZERS
              </span>
              <span className="font-extrabold text-[#FF4D0A]">
                GLOBAL
              </span>
              <span className="text-[8.5px] sm:text-[9px] xl:text-[10px] font-bold text-white bg-[#111111] px-1 sm:px-1.5 py-0.5 rounded tracking-wider uppercase ml-0.5">
                LLC
              </span>
            </div>
          </a>
        </div>

        {/* CENTER: Navigation (Visually & Mathematically centered in header) */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center justify-center space-x-4 xl:space-x-7 2xl:space-x-8 flex-shrink-0"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-[13px] xl:text-[15px] font-medium transition-colors relative py-1 inline-block whitespace-nowrap ${
                link.active
                  ? 'text-[#111111] after:content-[""] after:absolute after:-bottom-1.5 after:left-0 after:w-full after:h-[2px] after:bg-[#FF4D0A] after:rounded-full'
                  : 'text-[#666666] hover:text-[#FF4D0A]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* RIGHT: CTA Button & Mobile Toggle (flex-1 to balance the left side) */}
        <div ref={ctaRef} className="flex-1 flex items-center justify-end space-x-3.5">
          <button
            onClick={handleConsultationClick}
            className="hidden sm:inline-flex items-center justify-center h-[42px] xl:h-[48px] px-4 sm:px-5 xl:px-7 rounded-full bg-[#FF4D0A] hover:bg-[#E84305] text-white text-[12.5px] xl:text-[14px] font-semibold tracking-wide transition-all duration-300 shadow-[0_4px_14px_rgba(255,77,10,0.3)] hover:shadow-[0_6px_20px_rgba(255,77,10,0.42)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
          >
            <span>Get Free Consultation</span>
          </button>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#111111] text-white flex items-center justify-center hover:bg-[#FF4D0A] focus:outline-none transition-colors shadow-xs flex-shrink-0"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white stroke-[2.5]" /> : <Menu className="w-5 h-5 text-white stroke-[2.5]" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-b border-[#EAEAEA] ${
          mobileMenuOpen ? 'max-h-96 opacity-100 py-4 px-6 shadow-xl' : 'max-h-0 opacity-0 py-0 px-6 pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-3.5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[15px] font-medium py-1.5 transition-colors ${
                link.active ? 'text-[#FF4D0A] font-bold' : 'text-[#444444] hover:text-[#FF4D0A]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 sm:hidden">
            <button
              onClick={handleConsultationClick}
              className="w-full text-center py-3 rounded-full bg-[#FF4D0A] hover:bg-[#E84305] text-white text-[14px] font-semibold tracking-wide shadow-md transition-all active:scale-[0.98]"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
