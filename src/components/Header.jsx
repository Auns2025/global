import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import {
  ABOUT_ROUTE,
  CONTACT_ROUTE,
  PROJECTS_ROUTE,
  SERVICES_ROUTE,
  navigateTo,
  normalizePath,
} from '../utils/navigation';
import { SERVICE_CATEGORIES } from '../data/servicesData';

export default function Header({ isSubPage = false, currentPath = '/' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [activeMegaCatId, setActiveMegaCatId] = useState(SERVICE_CATEGORIES[0].id);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const ctaRef = useRef(null);
  const servicesTriggerRef = useRef(null);
  const megaMenuWrapRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Desktop mega menu outside-click & Escape handling
  useEffect(() => {
    const onMouseDown = (e) => {
      if (megaMenuWrapRef.current && !megaMenuWrapRef.current.contains(e.target)) {
        setServicesMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && servicesMenuOpen) {
        setServicesMenuOpen(false);
        servicesTriggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [servicesMenuOpen]);

  // Lock body scroll when mobile drawer is open and restore cleanly
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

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
    if (normalizePath(currentPath) === CONTACT_ROUTE) {
      const inquiryEl = document.getElementById('inquiry-form');
      if (inquiryEl) {
        inquiryEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (isSubPage) {
      navigateTo('/#contact');
      return;
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = '#contact';
    }
  };

  const handleNavClick = (e, link) => {
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
    if (link.route) {
      e.preventDefault();
      navigateTo(link.route);
      return;
    }
    if (isSubPage) {
      e.preventDefault();
      navigateTo(`/${link.href}`);
    }
  };

  const openMegaMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setServicesMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setServicesMenuOpen(false);
    }, 160);
  };

  const normalizedCurrent = normalizePath(currentPath);

  useEffect(() => {
    const matchedCat = SERVICE_CATEGORIES.find((cat) =>
      cat.subcategories.some((sub) => sub.route === normalizedCurrent)
    );
    if (matchedCat) {
      setActiveMegaCatId(matchedCat.id);
    }
  }, [normalizedCurrent]);

  const activeMegaCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeMegaCatId) || SERVICE_CATEGORIES[0];

  const navLinks = [
    { label: 'Home', href: '#home', active: !isSubPage },
    {
      label: 'Services',
      href: SERVICES_ROUTE,
      route: SERVICES_ROUTE,
      isMega: true,
      active: normalizedCurrent === SERVICES_ROUTE || normalizedCurrent.startsWith(`${SERVICES_ROUTE}/`),
    },
    { label: 'About', href: ABOUT_ROUTE, route: ABOUT_ROUTE, active: normalizedCurrent === ABOUT_ROUTE },
    { label: 'Case Studies', href: '#case-studies' },
    {
      label: 'Projects',
      href: PROJECTS_ROUTE,
      route: PROJECTS_ROUTE,
      active: normalizedCurrent === PROJECTS_ROUTE || normalizedCurrent.startsWith(`${PROJECTS_ROUTE}/`),
    },
    { label: 'Contact', href: CONTACT_ROUTE, route: CONTACT_ROUTE, active: normalizedCurrent === CONTACT_ROUTE },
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
            href={isSubPage ? '/#home' : '#home'}
            onClick={(e) => handleNavClick(e, { href: '#home' })}
            className="inline-flex items-center group focus:outline-none flex-shrink-0 select-none"
            aria-label="Optimizers Global LLC Home"
          >
            <img
              src="/images/logo_global.png"
              alt="Optimizers Global LLC"
              className="h-9 min-[360px]:h-10 sm:h-11 xl:h-12 w-auto object-contain block"
              loading="eager"
              decoding="async"
            />
          </a>
        </div>

        {/* CENTER: Navigation (Visually & Mathematically centered in header) */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center justify-center space-x-4 xl:space-x-7 2xl:space-x-8 flex-shrink-0"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) =>
            link.isMega ? (
              <div
                key={link.label}
                ref={megaMenuWrapRef}
                className="relative"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <button
                  ref={servicesTriggerRef}
                  type="button"
                  aria-expanded={servicesMenuOpen}
                  aria-controls="services-mega-menu"
                  onClick={() => setServicesMenuOpen((prev) => !prev)}
                  className={`text-[13px] xl:text-[15px] font-medium transition-colors relative py-2.5 min-h-[44px] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                    link.active || servicesMenuOpen
                      ? 'text-[#111111] after:content-[""] after:absolute after:bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#FF4D0A] after:rounded-full'
                      : 'text-[#666666] hover:text-[#FF4D0A]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesMenuOpen ? 'rotate-180 text-[#FF4D0A]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Desktop Editorial Mega Menu */}
                {servicesMenuOpen && (
                  <div
                    id="services-mega-menu"
                    role="region"
                    aria-label="Services categories"
                    className="fixed left-1/2 -translate-x-1/2 top-[88px] lg:top-[92px] w-[calc(100vw-48px)] max-w-[920px] bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.09)] overflow-hidden z-50"
                  >
                    <div className="grid grid-cols-12 max-h-[min(460px,calc(100vh-150px))]">
                      {/* Left: 10 Primary Categories */}
                      <div className="col-span-5 border-r border-[#E8E5E0] bg-[#FAF9F6] p-3 overflow-y-auto max-h-[min(460px,calc(100vh-150px))]">
                        <ul className="space-y-0.5">
                          {SERVICE_CATEGORIES.map((cat) => {
                            const isActive = cat.id === activeMegaCategory.id;
                            return (
                              <li key={cat.id}>
                                <div
                                  onMouseEnter={() => setActiveMegaCatId(cat.id)}
                                  className={`w-full px-3.5 py-2.5 rounded-xl text-left flex items-center justify-between gap-2 text-[13px] cursor-default ${
                                    isActive
                                      ? 'bg-[#FFFFFF] text-[#E26D22] font-bold shadow-2xs border border-[#E8E5E0]'
                                      : 'text-[#363636] font-medium border border-transparent'
                                  }`}
                                >
                                  <span className="flex items-baseline gap-2.5 truncate">
                                    <span className="text-[11px] font-bold tabular-nums text-[#E26D22]">
                                      {cat.number}
                                    </span>
                                    <span className="truncate">{cat.title}</span>
                                  </span>
                                  <ArrowRight
                                    className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                                      isActive ? 'opacity-100 text-[#E26D22]' : 'opacity-0'
                                    }`}
                                    aria-hidden="true"
                                  />
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {/* Right: Subcategories of Active Category */}
                      <div className="col-span-7 p-6 overflow-y-auto max-h-[min(460px,calc(100vh-150px))] flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-[#E8E5E0]">
                            <div>
                              <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block">
                                CATEGORY {activeMegaCategory.number}
                              </span>
                              <span className="text-[17px] font-extrabold text-[#171717]">
                                {activeMegaCategory.title}
                              </span>
                            </div>
                          </div>

                          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                            {activeMegaCategory.subcategories.map((sub) => {
                              const isCurrentSub = sub.route === normalizedCurrent;
                              return (
                                <li key={sub.id} className="py-1 leading-[1.4]">
                                  {sub.isPublished ? (
                                    <a
                                      href={sub.route}
                                      aria-current={isCurrentSub ? 'page' : undefined}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        setServicesMenuOpen(false);
                                        navigateTo(sub.route);
                                      }}
                                      className={`text-[13px] font-bold inline-flex items-center gap-1 transition-colors ${
                                        isCurrentSub
                                          ? 'text-[#171717] underline decoration-[#E26D22] decoration-2 underline-offset-4'
                                          : 'text-[#E26D22] hover:text-[#171717]'
                                      }`}
                                    >
                                      <span>{sub.title}</span>
                                      <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                                    </a>
                                  ) : (
                                    <span className="text-[13px] font-medium text-[#363636]">
                                      {sub.title}
                                    </span>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Bar: View All Services */}
                    <div className="px-6 py-3 bg-[#FAF9F6] border-t border-[#E8E5E0] flex items-center justify-between text-[13px]">
                      <a
                        href="/services"
                        onClick={(e) => {
                          e.preventDefault();
                          setServicesMenuOpen(false);
                          navigateTo(SERVICES_ROUTE);
                        }}
                        className="font-bold text-[#E26D22] hover:text-[#171717] inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      <a
                        href="/contact"
                        onClick={(e) => {
                          e.preventDefault();
                          setServicesMenuOpen(false);
                          navigateTo(CONTACT_ROUTE);
                        }}
                        className="font-semibold text-[#626262] hover:text-[#171717] transition-colors"
                      >
                        Request Free Consultation
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.label}
                href={link.route ? link.route : isSubPage ? `/${link.href}` : link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`text-[13px] xl:text-[15px] font-medium transition-colors relative py-2.5 min-h-[44px] inline-flex items-center whitespace-nowrap ${
                  link.active
                    ? 'text-[#111111] after:content-[""] after:absolute after:bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#FF4D0A] after:rounded-full'
                    : 'text-[#666666] hover:text-[#FF4D0A]'
                }`}
              >
                {link.label}
              </a>
            )
          )}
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
        className={`lg:hidden overflow-y-auto transition-all duration-300 ease-in-out bg-white border-b border-[#EAEAEA] ${
          mobileMenuOpen
            ? 'max-h-[calc(100vh-86px)] opacity-100 py-4 px-6 shadow-xl'
            : 'max-h-0 opacity-0 py-0 px-6 pointer-events-none overflow-hidden'
        }`}
      >
        <div className="flex flex-col space-y-2.5">
          {navLinks.map((link) =>
            link.isMega ? (
              <div key={link.label} className="border-b border-[#F1EFEA] pb-2">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-accordion"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between text-[15px] font-medium py-2 min-h-[44px] ${
                    link.active ? 'text-[#FF4D0A] font-bold' : 'text-[#444444]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180 text-[#FF4D0A]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileServicesOpen && (
                  <div id="mobile-services-accordion" className="pl-3 pt-1 pb-2 space-y-1.5">
                    <a
                      href="/services"
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        navigateTo(SERVICES_ROUTE);
                      }}
                      className="block py-2 text-[13.5px] font-bold text-[#E26D22]"
                    >
                      View All Services →
                    </a>

                    {SERVICE_CATEGORIES.map((cat) => (
                      <div key={cat.id} className="border-t border-[#F4F2EE] py-2">
                        <div className="py-1 text-[13.5px] font-semibold text-[#171717] cursor-default">
                          <span className="text-[#E26D22] mr-2 font-bold">{cat.number}</span>
                          {cat.title}
                        </div>
                        <ul className="pl-5 space-y-1">
                          {cat.subcategories.map((sub) => {
                            const isCurrentSub = sub.route === normalizedCurrent;
                            return (
                              <li key={sub.id} className="py-0.5">
                                {sub.isPublished ? (
                                  <a
                                    href={sub.route}
                                    aria-current={isCurrentSub ? 'page' : undefined}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setMobileMenuOpen(false);
                                      navigateTo(sub.route);
                                    }}
                                    className={`text-[12.5px] font-bold inline-flex items-center gap-1 ${
                                      isCurrentSub
                                        ? 'text-[#171717] underline decoration-[#E26D22] decoration-2 underline-offset-4'
                                        : 'text-[#E26D22]'
                                    }`}
                                  >
                                    <span>{sub.title}</span>
                                    <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                                  </a>
                                ) : (
                                  <span className="text-[12.5px] text-[#555555]">{sub.title}</span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.label}
                href={link.route ? link.route : isSubPage ? `/${link.href}` : link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`text-[15px] font-medium py-1.5 transition-colors ${
                  link.active ? 'text-[#FF4D0A] font-bold' : 'text-[#444444] hover:text-[#FF4D0A]'
                }`}
              >
                {link.label}
              </a>
            )
          )}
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