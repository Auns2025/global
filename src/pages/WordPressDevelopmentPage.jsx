import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Globe,
  Layers,
  Lock,
  MessageCircle,
  Minus,
  Monitor,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Tablet,
  Zap,
} from 'lucide-react';
import { CONTACT_ROUTE, SERVICES_ROUTE, navigateTo } from '../utils/navigation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const GLOBAL_WHATSAPP_URL =
  'https://wa.me/97141234567?text=Hello%20Optimizers%20Global%20Team%2C%20I%20would%20like%20to%20discuss%20WordPress%20development%20services%20in%20Dubai.';

const WHY_WORDPRESS = [
  {
    number: '01',
    title: 'Complete Content Control',
    note: 'Edit pages, media, and articles intuitively without developer bottlenecks.',
  },
  {
    number: '02',
    title: 'Flexible Development',
    note: 'Extend layouts, integrations, and custom post types as your business evolves.',
  },
  {
    number: '03',
    title: 'Search-Ready Architecture',
    note: 'Clean permalinks, semantic headings, metadata controls, and XML sitemaps.',
  },
  {
    number: '04',
    title: 'Responsive Performance',
    note: 'Lean themes and optimized assets built for fast mobile and desktop browsing.',
  },
];

const WP_SERVICES = [
  {
    id: 'custom-wp',
    number: '01',
    title: 'Custom WordPress Development',
    description:
      'Bespoke WordPress websites engineered around your brand identity, user journeys, and commercial goals—never bloated multipurpose templates.',
    badge: 'Architecture',
  },
  {
    id: 'theme-dev',
    number: '02',
    title: 'WordPress Theme Development',
    description:
      'Clean, maintainable custom themes and reusable Gutenberg block patterns that keep your design consistent across every new page.',
    badge: 'Design Systems',
  },
  {
    id: 'woocommerce',
    number: '03',
    title: 'WooCommerce Development',
    description:
      'Flexible WordPress online stores featuring organized product catalogs, UAE & international payment gateways, and streamlined checkout flows.',
    badge: 'E-Commerce',
  },
  {
    id: 'cms-plugins',
    number: '04',
    title: 'WordPress CMS & Plugin Integration',
    description:
      'Structured custom fields, role permissions, and carefully vetted plugins connecting forms, analytics, booking tools, and CRM pipelines.',
    badge: 'CMS & CRM',
  },
  {
    id: 'seo-speed',
    number: '05',
    title: 'WordPress SEO & Speed Optimization',
    description:
      'Core Web Vitals awareness, WebP/AVIF media handling, caching configuration, and technical SEO markup built into the theme foundation.',
    badge: 'Performance',
  },
  {
    id: 'redesign-migration',
    number: '06',
    title: 'Website Redesign & Migration',
    description:
      'Modernize outdated websites or migrate cleanly to WordPress while preserving URL equity, 301 redirects, and content integrity.',
    badge: 'Continuity',
  },
];

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description: 'We align site structure, target keywords, and conversion goals around your buyers.',
  },
  {
    step: '02',
    title: 'UI/UX Design',
    description: 'We craft bespoke editorial layouts and mobile-first wireframes for clear navigation.',
  },
  {
    step: '03',
    title: 'WordPress Development',
    description: 'We build lean custom themes, Gutenberg blocks, and clean CMS workflows.',
  },
  {
    step: '04',
    title: 'Testing & Optimization',
    description: 'We verify cross-device responsiveness, speed, security hardening, and technical SEO.',
  },
  {
    step: '05',
    title: 'Launch & Handover',
    description: 'We deploy smoothly, configure backups, and train your team on content updates.',
  },
];

const DIFFERENTIATORS = [
  {
    title: 'Business-Focused Design',
    detail: 'Every layout is structured to clarify your offer and encourage qualified inquiries.',
  },
  {
    title: 'SEO Integrated From the Start',
    detail: 'Semantic HTML, clean URLs, and schema foundations are built in—never bolted on later.',
  },
  {
    title: 'Scalable Technical Architecture',
    detail: 'Minimal plugin bloat and modular blocks make future expansion straightforward.',
  },
  {
    title: 'Clear Communication & Handover',
    detail: 'Structured milestones, staging previews, and practical CMS training at launch.',
  },
];

const WP_FAQS = [
  {
    q: 'How much does WordPress development cost in Dubai?',
    a: 'Pricing depends on page count, custom UI/UX design, WooCommerce or CRM integrations, and content scope. We prepare a transparent proposal after a brief discovery call.',
  },
  {
    q: 'How long does it take to build a WordPress website?',
    a: 'Focused business websites typically launch within a few weeks, while custom multi-language platforms or WooCommerce stores take longer based on approvals and integrations.',
  },
  {
    q: 'Can you develop a fully custom WordPress website?',
    a: 'Yes. We build custom themes, tailored Gutenberg blocks, and custom post types without relying on heavy, restrictive page-builder templates.',
  },
  {
    q: 'Will my WordPress website be SEO-friendly?',
    a: 'Yes. We build clean heading hierarchy, fast mobile performance, XML sitemaps, metadata controls, and structured data foundations.',
  },
  {
    q: 'Can I manage my website without coding?',
    a: 'Yes. We configure intuitive Gutenberg editing blocks and custom fields so your team can update text, images, and blog posts safely without touching code.',
  },
  {
    q: 'Do you develop WooCommerce stores?',
    a: 'Yes. We build WooCommerce storefronts with organized product taxonomies, UAE and international payment gateways, shipping rules, and clean checkout UX.',
  },
  {
    q: 'Can you redesign or migrate my existing website?',
    a: 'Yes. We plan 301 redirects, preserve existing search equity, migrate approved content cleanly, and test thoroughly on staging before launch.',
  },
  {
    q: 'Do you provide WordPress maintenance and support?',
    a: 'Yes. Ongoing updates, security monitoring, backups, and iterative enhancements are available under agreed post-launch support plans.',
  },
];

const RELATED_SERVICES = [
  {
    title: 'SEO Services',
    description: 'Pair your WordPress build with technical audits, keyword strategy, and organic growth.',
    href: '/services/technical-seo',
  },
  {
    title: 'Content Marketing',
    description: 'Fill your new WordPress CMS with search-intent guides and conversion copy.',
    href: '/services/content-marketing',
  },
  {
    title: 'Google Ads',
    description: 'Drive high-intent Dubai and international search traffic to fast landing pages.',
    href: '/services/google-ads',
  },
];

function WordPressLogoMark({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.5 10c0-1.232.266-2.401.737-3.457l4.06 11.124A8.504 8.504 0 0 1 3.5 12zm8.5 8.5c-.833 0-1.637-.124-2.398-.348l2.548-7.402 2.61 7.152c.017.042.038.08.061.116A8.463 8.463 0 0 1 12 20.5zm1.168-12.467c.511-.027.971-.081.971-.081.458-.054.404-.727-.054-.7 0 0-1.375.108-2.263.108-.834 0-2.237-.108-2.237-.108-.458-.027-.512.673-.054.7 0 0 .433.054.89.081l1.323 3.626-1.859 5.573-3.093-9.199c.511-.027.971-.081.971-.081.458-.054.404-.727-.054-.7 0 0-1.375.108-2.263.108-.159 0-.347-.004-.545-.011A8.49 8.49 0 0 1 12 3.5c2.212 0 4.225.847 5.736 2.232-.037-.002-.072-.007-.11-.007-.834 0-1.426.727-1.426 1.508 0 .7.404 1.292.834 1.992.323.565.7 1.292.7 2.342 0 .727-.28 1.571-.646 2.747l-.848 2.832-3.072-9.113zm4.826 10.678l2.633-7.611c.492-1.23.655-2.213.655-3.088 0-.317-.021-.612-.058-.889A8.47 8.47 0 0 1 20.5 12a8.49 8.49 0 0 1-2.506 6.711z" />
    </svg>
  );
}

function ServiceVisualDemo({ serviceId }) {
  switch (serviceId) {
    case 'custom-wp':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E5E0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
              Bespoke Theme Architecture
            </span>
            <span className="text-[11px] font-semibold text-[#626262]">Zero Builder Bloat</span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3 space-y-2">
              <div className="text-[10.5px] font-bold uppercase text-[#626262]">Custom Post Types</div>
              {['Services', 'Case Studies', 'Insights', 'Locations'].map((cpt, i) => (
                <div
                  key={cpt}
                  className={`px-2.5 py-1.5 rounded-lg text-[12px] font-semibold ${
                    i === 0 ? 'bg-[#FFFFFF] border border-[#E26D22]/40 text-[#171717]' : 'text-[#626262]'
                  }`}
                >
                  {cpt}
                </div>
              ))}
            </div>
            <div className="col-span-8 bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4 space-y-3">
              <div className="h-3 w-24 rounded bg-[#E26D22]/25" />
              <div className="text-[15px] font-extrabold text-[#171717] leading-snug">
                Tailored Template Hierarchy
              </div>
              <p className="text-[12.5px] text-[#626262] leading-relaxed">
                Clean PHP/block templates mapped directly to your commercial conversion journeys.
              </p>
              <div className="flex gap-2 pt-1">
                <span className="px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E8E5E0] text-[11px] font-semibold text-[#171717]">
                  theme.json
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E8E5E0] text-[11px] font-semibold text-[#159AC4]">
                  ACF / Native Blocks
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    case 'theme-dev':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E5E0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
              Theme Design System
            </span>
            <span className="text-[11px] font-semibold text-[#626262]">Global Style Tokens</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Primary Accent', hex: '#E26D22', swatch: 'bg-[#E26D22]' },
              { label: 'Secondary Blue', hex: '#159AC4', swatch: 'bg-[#159AC4]' },
              { label: 'Editorial Cream', hex: '#FAF9F6', swatch: 'bg-[#FAF9F6] border border-[#E8E5E0]' },
            ].map((t) => (
              <div key={t.label} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3">
                <div className={`w-full h-8 rounded-lg mb-2 ${t.swatch}`} />
                <div className="text-[11.5px] font-bold text-[#171717]">{t.label}</div>
                <div className="text-[10.5px] text-[#626262]">{t.hex}</div>
              </div>
            ))}
          </div>
          <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase text-[#626262]">Typography Scale</div>
              <div className="text-[16px] font-extrabold text-[#171717]">Montserrat ExtraBold · 1.12</div>
            </div>
            <span className="text-[11px] font-bold text-[#E26D22] bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-1 rounded-full">
              Reusable Patterns
            </span>
          </div>
        </div>
      );
    case 'woocommerce':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E5E0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
              WooCommerce Storefront
            </span>
            <span className="text-[11px] font-semibold text-[#626262]">Catalog &amp; Checkout</span>
          </div>
          <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-5 h-28 rounded-lg bg-[#FFFFFF] border border-[#E8E5E0] flex flex-col items-center justify-center p-2">
              <div className="w-10 h-10 rounded-full bg-[#E26D22]/15 flex items-center justify-center mb-1.5">
                <span className="w-4 h-4 rounded-full bg-[#E26D22]" />
              </div>
              <span className="text-[10.5px] font-bold text-[#626262]">Product Demo</span>
            </div>
            <div className="col-span-7 space-y-2">
              <div className="text-[14px] font-extrabold text-[#171717]">Variable Product Layout</div>
              <p className="text-[12px] text-[#626262]">
                Clear variant selection, shipping clarity, and UAE/global gateway support.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="px-3 py-1 rounded-full bg-[#E26D22] text-white text-[11px] font-bold">
                  Add to Cart
                </span>
                <span className="text-[11px] font-semibold text-[#159AC4]">Express Checkout</span>
              </div>
            </div>
          </div>
        </div>
      );
    case 'cms-plugins':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E5E0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
              Gutenberg &amp; CRM Integration
            </span>
            <span className="text-[11px] font-semibold text-[#626262]">Vetted Stack</span>
          </div>
          <div className="space-y-2.5">
            {[
              { name: 'Gutenberg Block Library', status: 'Native Core', ok: true },
              { name: 'CRM & Lead Routing Webhook', status: 'Synced', ok: true },
              { name: 'SEO & Schema Controls', status: 'Configured', ok: true },
              { name: 'Role-Based Editor Access', status: 'Least Privilege', ok: true },
            ].map((row) => (
              <div
                key={row.name}
                className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl px-4 py-2.5 flex items-center justify-between"
              >
                <span className="text-[13px] font-semibold text-[#171717]">{row.name}</span>
                <span className="text-[11px] font-bold text-[#E26D22] bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-0.5 rounded-full">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'seo-speed':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E5E0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
              Technical SEO &amp; Speed Hygiene
            </span>
            <span className="text-[11px] font-semibold text-[#626262]">Core Web Vitals</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Media Delivery', val: 'WebP / AVIF + Lazy' },
              { label: 'Asset Caching', val: 'Page + Object Cache' },
              { label: 'URL & Schema', val: 'Clean JSON-LD' },
              { label: 'Script Footprint', val: 'Deferred Non-Critical' },
            ].map((item) => (
              <div key={item.label} className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3.5">
                <div className="text-[11px] font-bold text-[#626262]">{item.label}</div>
                <div className="text-[13.5px] font-extrabold text-[#171717] mt-1">{item.val}</div>
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E5E0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
              Redesign &amp; Migration Continuity
            </span>
            <span className="text-[11px] font-semibold text-[#626262]">Zero Lost URLs</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4">
              <div className="text-[11px] font-bold uppercase text-[#626262] mb-2">Before</div>
              <ul className="space-y-1.5 text-[12px] text-[#626262]">
                <li>• Heavy legacy page builder</li>
                <li>• Inconsistent mobile spacing</li>
                <li>• Unmapped redirect chains</li>
              </ul>
            </div>
            <div className="bg-[#FAF9F6] border border-[#E26D22]/50 rounded-xl p-4">
              <div className="text-[11px] font-bold uppercase text-[#E26D22] mb-2">After Redesign</div>
              <ul className="space-y-1.5 text-[12px] text-[#171717] font-medium">
                <li>• Lean custom block theme</li>
                <li>• Clean 301 redirect matrix</li>
                <li>• Preserved search metadata</li>
              </ul>
            </div>
          </div>
        </div>
      );
  }
}

export default function WordPressDevelopmentPage() {
  const pageRef = useRef(null);
  const heroVisualRef = useRef(null);
  const servicePreviewRef = useRef(null);
  const deviceStageRef = useRef(null);

  const [heroMode, setHeroMode] = useState('frontend'); // 'frontend' | 'dashboard'
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [deviceView, setDeviceView] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const activeService = WP_SERVICES[activeServiceIdx];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // Hero masked headline & staggered entrance
      gsap.from('[data-wp-hero-line]', {
        yPercent: 100,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-wp-hero-fade]', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        delay: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-wp-hero-visual]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Section 02 animated horizontal lines & staggered benefits
      gsap.from('[data-wp-why-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#wp-why',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-wp-why-item]', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#wp-why',
          start: 'top 82%',
          once: true,
        },
      });

      // Scroll-triggered section reveals (immediateRender: false ensures content is never hidden if unreached)
      gsap.utils.toArray('[data-wp-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          immediateRender: false,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        });
      });

      // Section 06 Scroll-linked horizontal timeline progress bar
      gsap.fromTo(
        '[data-wp-timeline-progress]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: '#wp-process',
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.4,
          },
        }
      );

      gsap.from('[data-wp-process-step]', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#wp-process',
          start: 'top 80%',
          once: true,
        },
      });

      // Section 07 Image clip-path mask reveal
      gsap.from('[data-wp-whyus-img]', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '#wp-why-us',
          start: 'top 88%',
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Mouse-responsive subtle 3D parallax on desktop hero visual (pointer devices only)
  useEffect(() => {
    if (typeof window === 'undefined' || !heroVisualRef.current) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const el = heroVisualRef.current;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, {
        rotateY: nx * 4,
        rotateX: -ny * 4,
        duration: 0.5,
        ease: 'power2.out',
        transformPerspective: 1000,
      });
    };
    const onLeave = () => {
      gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power2.out' });
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Smooth GSAP transition when switching services in Section 03
  const handleSelectService = (idx) => {
    setActiveServiceIdx(idx);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && servicePreviewRef.current) {
      gsap.fromTo(
        servicePreviewRef.current,
        { opacity: 0.35, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  };

  // Smooth GSAP transition when switching responsive device preview in Section 04
  const handleDeviceSwitch = (mode) => {
    setDeviceView(mode);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && deviceStageRef.current) {
      gsap.fromTo(
        deviceStageRef.current,
        { opacity: 0.6, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  };

  return (
    <div ref={pageRef} className="bg-[#FAF9F6] text-[#111111] font-sans select-text">
      {/* =====================================================================
          SECTION 01 — HERO
         ===================================================================== */}
      <section
        id="wp-hero"
        className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#FAF9F6] border-b border-[#E5E2DC] overflow-x-clip"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            data-wp-hero-fade
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#626262] mb-7"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="hover:text-[#E26D22] transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(SERVICES_ROUTE);
              }}
              className="hover:text-[#E26D22] transition-colors"
            >
              Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
            <span className="text-[#111111] font-semibold">WordPress Development</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p
                data-wp-hero-fade
                className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-4"
              >
                WORDPRESS DEVELOPMENT · DUBAI, UAE
              </p>

              <h1 className="text-[clamp(2.35rem,5vw,4.15rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#111111] mb-6">
                <span className="block overflow-hidden">
                  <span data-wp-hero-line className="block">
                    WordPress Websites.
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span data-wp-hero-line className="block text-[#E26D22]">
                    Built to Perform.
                  </span>
                </span>
              </h1>

              <p
                data-wp-hero-fade
                className="text-[16px] sm:text-[17.5px] leading-[1.7] text-[#363636] max-w-xl mb-8"
              >
                Our <strong className="font-semibold text-[#111111]">WordPress Development Services in Dubai</strong> deliver custom WordPress websites that combine exceptional design, seamless content management, responsive performance, and search-ready architecture.
              </p>

              <div data-wp-hero-fade className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(CONTACT_ROUTE);
                  }}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-all duration-200 shadow-[0_10px_26px_rgba(226,109,34,0.28)] hover:-translate-y-0.5"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#wp-included"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('wp-included')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center min-h-[52px] px-7 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#111111] text-[#111111] text-[14.5px] font-bold transition-colors"
                >
                  <span>Explore Our Capabilities</span>
                </a>
              </div>

              <div
                data-wp-hero-fade
                className="pt-5 border-t border-[#E5E2DC] text-[13px] font-semibold text-[#626262] tracking-wide"
              >
                Custom Development · SEO-Ready · Mobile-First
              </div>
            </div>

            {/* Right Interactive WordPress Showcase */}
            <div data-wp-hero-visual className="lg:col-span-6 relative">
              <div
                ref={heroVisualRef}
                className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-2xl shadow-[0_22px_55px_rgba(17,17,17,0.07)] overflow-hidden"
              >
                {/* Studio Browser Header + Mode Switch */}
                <div className="px-4 sm:px-5 py-3 bg-[#FAF9F6] border-b border-[#E5E2DC] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <WordPressLogoMark className="w-4 h-4 text-[#159AC4]" />
                    <span className="text-[11.5px] font-bold text-[#111111]">
                      WordPress Studio Demo
                    </span>
                  </div>

                  <div className="inline-flex rounded-full bg-[#FFFFFF] border border-[#E5E2DC] p-0.5">
                    <button
                      type="button"
                      onClick={() => setHeroMode('frontend')}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                        heroMode === 'frontend'
                          ? 'bg-[#111111] text-white'
                          : 'text-[#626262] hover:text-[#111111]'
                      }`}
                    >
                      Frontend Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroMode('dashboard')}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                        heroMode === 'dashboard'
                          ? 'bg-[#E26D22] text-white'
                          : 'text-[#626262] hover:text-[#111111]'
                      }`}
                    >
                      WP Block Editor
                    </button>
                  </div>
                </div>

                {heroMode === 'frontend' ? (
                  <div className="p-5 sm:p-6 space-y-5">
                    {/* Demo Site Navigation */}
                    <div className="flex items-center justify-between text-[11.5px] pb-3 border-b border-[#EFECE6]">
                      <span className="font-extrabold tracking-tight text-[#111111]">
                        STUDIO<span className="text-[#E26D22]">.</span>WP
                      </span>
                      <div className="hidden sm:flex items-center gap-4 text-[#626262] font-medium">
                        <span>Services</span>
                        <span>Work</span>
                        <span>Insights</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#111111] text-white text-[10.5px] font-bold">
                        Contact
                      </span>
                    </div>

                    {/* Demo Site Hero */}
                    <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-5 space-y-3">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[#E26D22]">
                        Custom Block Theme
                      </span>
                      <div className="text-[20px] sm:text-[22px] font-extrabold text-[#111111] leading-[1.15]">
                        Editorial Speed Meets Flexible Publishing.
                      </div>
                      <p className="text-[12.5px] text-[#626262] leading-relaxed max-w-md">
                        Clean semantic markup, modular Gutenberg blocks, and responsive layouts tailored for conversion.
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="px-3 py-1.5 rounded-full bg-[#E26D22] text-white text-[11px] font-bold">
                          Request Proposal
                        </span>
                        <span className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E5E2DC] text-[#111111] text-[11px] font-semibold">
                          SEO-Ready Structure
                        </span>
                      </div>
                    </div>

                    {/* Bottom Status Indicators (no fake scores) */}
                    <div className="grid grid-cols-3 gap-2.5 text-[11px]">
                      <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg px-3 py-2">
                        <div className="font-bold text-[#111111]">Gutenberg Native</div>
                        <div className="text-[#626262] text-[10px]">Reusable Blocks</div>
                      </div>
                      <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg px-3 py-2">
                        <div className="font-bold text-[#159AC4]">Technical SEO</div>
                        <div className="text-[#626262] text-[10px]">Clean Schema</div>
                      </div>
                      <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg px-3 py-2">
                        <div className="font-bold text-[#E26D22]">Mobile-First</div>
                        <div className="text-[#626262] text-[10px]">Adaptive Grid</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-12 min-h-[296px]">
                    {/* WP Admin Sidebar */}
                    <div className="col-span-4 bg-[#1D2327] text-white/85 p-3.5 space-y-1.5 text-[11.5px]">
                      <div className="flex items-center gap-2 text-white font-bold pb-2 mb-2 border-b border-white/10">
                        <WordPressLogoMark className="w-4 h-4 text-[#159AC4]" />
                        <span>WP Admin</span>
                      </div>
                      {['Dashboard', 'Pages', 'Posts', 'Media', 'Appearance', 'Plugins'].map((item, idx) => (
                        <div
                          key={item}
                          className={`px-2.5 py-1.5 rounded text-[11px] font-medium ${
                            idx === 1 ? 'bg-[#E26D22] text-white font-bold' : 'text-white/75'
                          }`}
                        >
                          {item}
                        </div>
                      ))}
                    </div>

                    {/* Gutenberg Block Canvas */}
                    <div className="col-span-8 p-4 sm:p-5 bg-[#FFFFFF] space-y-3">
                      <div className="flex items-center justify-between text-[11px] pb-2 border-b border-[#EFECE6]">
                        <span className="font-bold text-[#111111]">Edit Page: Home</span>
                        <span className="px-2.5 py-0.5 rounded bg-[#159AC4] text-white font-bold text-[10px]">
                          Update
                        </span>
                      </div>

                      <div className="border border-dashed border-[#E26D22]/60 rounded-lg p-3 bg-[#FAF9F6]">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#E26D22] mb-1">
                          Block: Hero Heading
                        </div>
                        <div className="text-[14px] font-extrabold text-[#111111]">
                          WordPress Websites. Built to Perform.
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="border border-[#E5E2DC] rounded-lg p-2.5">
                          <div className="text-[10px] font-bold text-[#159AC4]">Block: Features</div>
                          <div className="text-[11px] text-[#626262] mt-0.5">4 Columns · Editable</div>
                        </div>
                        <div className="border border-[#E5E2DC] rounded-lg p-2.5">
                          <div className="text-[10px] font-bold text-[#111111]">Block: CTA Strip</div>
                          <div className="text-[11px] text-[#626262] mt-0.5">Consultation Link</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Mobile Website Preview */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-3 sm:w-48 bg-[#FFFFFF] border border-[#E5E2DC] rounded-2xl p-3 shadow-[0_14px_34px_rgba(17,17,17,0.1)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#E26D22]">
                    Mobile View
                  </span>
                  <Smartphone className="w-3.5 h-3.5 text-[#159AC4]" aria-hidden="true" />
                </div>
                <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-2.5 space-y-1.5">
                  <div className="text-[11px] font-extrabold text-[#111111] leading-tight">
                    Responsive Layout
                  </div>
                  <div className="h-1.5 w-16 rounded-full bg-[#E26D22]" />
                  <div className="text-[10px] text-[#626262]">Touch-ready navigation &amp; fast media.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — WHY WORDPRESS? (Horizontal Swiss Editorial Strip)
         ===================================================================== */}
      <section
        id="wp-why"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-6">
              <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
                WHY WORDPRESS
              </p>
              <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.1] tracking-[-0.025em]">
                Powerful by Design.
                <span className="block">Simple to Manage.</span>
              </h2>
            </div>
            <p className="lg:col-span-6 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#555555] max-w-xl">
              WordPress gives your business the flexibility to manage content, expand functionality, and grow without rebuilding your entire digital presence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_WORDPRESS.map((item) => (
              <div key={item.number} data-wp-why-item className="pt-5 relative">
                <div
                  data-wp-why-line
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#E26D22]"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[13px] font-extrabold text-[#E26D22] tabular-nums">
                    {item.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#159AC4]" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold text-[#111111] mb-2">{item.title}</h3>
                <p className="text-[14px] leading-[1.65] text-[#626262]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — WORDPRESS DEVELOPMENT SERVICES (Interactive Split Showcase)
         ===================================================================== */}
      <section
        id="wp-included"
        data-wp-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
              CORE CAPABILITIES
            </p>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.1] tracking-[-0.025em]">
              Everything Your Website Needs to Grow.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: All 6 Service Descriptions Visible in HTML + Interactive Selection */}
            <div className="lg:col-span-6 divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
              {WP_SERVICES.map((srv, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => handleSelectService(idx)}
                    aria-pressed={isActive}
                    className={`w-full text-left py-5 px-4 transition-colors cursor-pointer border-l-2 ${
                      isActive
                        ? 'border-[#E26D22] bg-[#FFFFFF]'
                        : 'border-transparent hover:bg-[#FFFFFF]/60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-[13.5px] font-extrabold tabular-nums mt-0.5 ${
                          isActive ? 'text-[#E26D22]' : 'text-[#737373]'
                        }`}
                      >
                        {srv.number}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="text-[17px] font-bold text-[#111111]">{srv.title}</h3>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isActive ? 'text-[#E26D22] translate-x-0.5' : 'text-[#9A958D]'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-[14px] leading-[1.65] text-[#626262]">
                          {srv.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Unique Interactive Visual Demonstration for Selected Service */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div
                ref={servicePreviewRef}
                className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-2xl p-6 sm:p-7 shadow-[0_16px_44px_rgba(17,17,17,0.05)]"
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E26D22]">
                    {activeService.number} · {activeService.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-[#626262] bg-[#FAF9F6] border border-[#E5E2DC] px-2.5 py-0.5 rounded-full">
                    Interactive Preview
                  </span>
                </div>

                <ServiceVisualDemo serviceId={activeService.id} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — INTERACTIVE WEBSITE EXPERIENCE (One Website. Every Screen.)
         ===================================================================== */}
      <section
        id="wp-responsive"
        data-wp-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
                RESPONSIVE ARCHITECTURE
              </p>
              <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.1] tracking-[-0.025em]">
                One Website. Every Screen.
              </h2>
            </div>

            {/* Device Switcher */}
            <div
              role="group"
              aria-label="Select demonstration viewport"
              className="inline-flex items-center rounded-full bg-[#FAF9F6] border border-[#E5E2DC] p-1 self-start"
            >
              {[
                { id: 'desktop', label: 'Desktop', Icon: Monitor },
                { id: 'tablet', label: 'Tablet', Icon: Tablet },
                { id: 'mobile', label: 'Mobile', Icon: Smartphone },
              ].map(({ id, label, Icon }) => {
                const active = deviceView === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleDeviceSwitch(id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12.5px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'text-[#626262] hover:text-[#111111]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Device Stage */}
          <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-2xl p-5 sm:p-8 flex flex-col items-center">
            <div
              ref={deviceStageRef}
              className={`bg-[#FFFFFF] border border-[#E5E2DC] rounded-2xl shadow-[0_14px_40px_rgba(17,17,17,0.06)] overflow-hidden transition-all duration-300 w-full ${
                deviceView === 'desktop'
                  ? 'max-w-[960px]'
                  : deviceView === 'tablet'
                  ? 'max-w-[620px]'
                  : 'max-w-[340px]'
              }`}
            >
              {/* Device Chrome */}
              <div className="px-4 py-2.5 bg-[#FAF9F6] border-b border-[#E5E2DC] flex items-center justify-between text-[11px] text-[#626262]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E26D22]" />
                  <span className="w-2 h-2 rounded-full bg-[#D8D4CC]" />
                  <span className="w-2 h-2 rounded-full bg-[#D8D4CC]" />
                </div>
                <span className="font-semibold">Demonstration Preview · {deviceView}</span>
              </div>

              {/* Designed Demonstration Site */}
              <div className="p-5 sm:p-7 space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#EFECE6]">
                  <span className="text-[13px] font-extrabold text-[#111111]">
                    HORIZON<span className="text-[#E26D22]">.</span>ADVISORY
                  </span>
                  {deviceView === 'mobile' ? (
                    <span className="text-[11px] font-bold text-[#111111] border border-[#E5E2DC] px-2.5 py-1 rounded">
                      Menu
                    </span>
                  ) : (
                    <div className="flex items-center gap-5 text-[12px] font-medium text-[#626262]">
                      <span>Practice</span>
                      <span>Services</span>
                      <span className="px-3 py-1 rounded-full bg-[#E26D22] text-white font-bold">
                        Book Call
                      </span>
                    </div>
                  )}
                </div>

                <div
                  className={`grid gap-5 items-center ${
                    deviceView === 'desktop' ? 'grid-cols-12' : 'grid-cols-1'
                  }`}
                >
                  <div className={deviceView === 'desktop' ? 'col-span-7 space-y-2.5' : 'space-y-2'}>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E26D22]">
                      Demonstration Website
                    </span>
                    <div className="text-[20px] sm:text-[24px] font-extrabold text-[#111111] leading-[1.12]">
                      Clear Strategy. Seamless Digital Experience.
                    </div>
                    <p className="text-[12.5px] text-[#626262] leading-relaxed">
                      Navigation, typography, and service grids adapt cleanly across desktop, tablet, and mobile viewports.
                    </p>
                  </div>

                  <div
                    className={`${
                      deviceView === 'desktop' ? 'col-span-5' : ''
                    } bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-4`}
                  >
                    <div className="text-[11px] font-bold text-[#111111] mb-1">
                      Adaptive Breakpoint
                    </div>
                    <div className="text-[12px] text-[#626262]">
                      {deviceView === 'desktop'
                        ? '12-column editorial grid with full navigation.'
                        : deviceView === 'tablet'
                        ? '2-column balanced layout for touch tablets.'
                        : 'Single-column stacked flow with thumb-friendly CTAs.'}
                    </div>
                  </div>
                </div>

                <div
                  className={`grid gap-3 ${
                    deviceView === 'desktop'
                      ? 'grid-cols-3'
                      : deviceView === 'tablet'
                      ? 'grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {['Advisory', 'Digital Strategy', 'Client Portal'].map((card) => (
                    <div
                      key={card}
                      className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-3.5"
                    >
                      <div className="text-[12.5px] font-bold text-[#111111]">{card}</div>
                      <div className="text-[11px] text-[#626262] mt-0.5">
                        Responsive WordPress block pattern
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — TECHNICAL EXCELLENCE (Asymmetric Bento Grid)
         ===================================================================== */}
      <section
        id="wp-technical"
        data-wp-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
              TECHNICAL EXCELLENCE
            </p>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.1] tracking-[-0.025em]">
              Beautiful on the Surface.
              <span className="block">Powerful Underneath.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bento 1: Performance (7 cols) */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E2DC] hover:border-[#E26D22] transition-colors rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
              <div className="max-w-md">
                <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider text-[#E26D22] mb-2">
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>Performance</span>
                </div>
                <h3 className="text-[20px] font-extrabold text-[#111111] mb-2">
                  Lean Code &amp; Core Web Vitals Focus
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#626262]">
                  Optimized assets, efficient code, caching strategies, and Core Web Vitals awareness.
                </p>
              </div>
              <div className="shrink-0 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-4 flex flex-col items-center">
                <svg viewBox="0 0 120 72" className="w-28 h-16" aria-hidden="true">
                  <path
                    d="M 14 62 A 46 46 0 0 1 106 62"
                    fill="none"
                    stroke="#E5E2DC"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 14 62 A 46 46 0 0 1 96 34"
                    fill="none"
                    stroke="#E26D22"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[10.5px] font-bold text-[#111111] mt-1">
                  LCP · INP · CLS Ready
                </span>
              </div>
            </div>

            {/* Bento 2: Technical SEO (5 cols) */}
            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E2DC] hover:border-[#159AC4] transition-colors rounded-2xl p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider text-[#159AC4] mb-2">
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Technical SEO</span>
              </div>
              <h3 className="text-[20px] font-extrabold text-[#111111] mb-2">
                Built for Search Crawlers
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#626262] mb-4">
                Clean architecture, crawlable content, metadata, internal linking, and structured data.
              </p>
              <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-3.5 text-[11.5px]">
                <div className="text-[#159AC4] font-semibold truncate">
                  https://yourdomain.com/services/
                </div>
                <div className="text-[13px] font-bold text-[#111111] mt-0.5">
                  Clean Semantic Page Title | Brand
                </div>
                <div className="text-[#626262] mt-0.5">
                  Crawlable HTML, valid schema, and clear intent.
                </div>
              </div>
            </div>

            {/* Bento 3: Security (5 cols) */}
            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E2DC] hover:border-[#E26D22] transition-colors rounded-2xl p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider text-[#E26D22] mb-2">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Security</span>
              </div>
              <h3 className="text-[20px] font-extrabold text-[#111111] mb-2">
                Hardened WordPress Setup
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#626262] mb-4">
                Responsible plugin selection, secure configuration, updates, and backup planning.
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-[#111111]">
                {['SSL & Role Controls', 'Vetted Plugins', 'Scheduled Backups'].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 bg-[#FAF9F6] border border-[#E5E2DC] px-2.5 py-1 rounded-full"
                  >
                    <Lock className="w-3 h-3 text-[#E26D22]" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Bento 4: Content Management (7 cols) */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E2DC] hover:border-[#159AC4] transition-colors rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
              <div className="max-w-md">
                <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider text-[#159AC4] mb-2">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Content Management</span>
                </div>
                <h3 className="text-[20px] font-extrabold text-[#111111] mb-2">
                  Intuitive Gutenberg Workflows
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#626262]">
                  Flexible editing tools and reusable content structures.
                </p>
              </div>
              <div className="w-full sm:w-56 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-3.5 space-y-2 text-[11.5px]">
                <div className="flex items-center justify-between font-bold text-[#111111]">
                  <span>Block Pattern</span>
                  <span className="text-[#159AC4]">Editable</span>
                </div>
                <div className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-lg px-2.5 py-1.5 text-[#626262]">
                  Heading · Paragraph · CTA
                </div>
                <div className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-lg px-2.5 py-1.5 text-[#626262]">
                  Media Gallery · FAQ List
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — DEVELOPMENT PROCESS (Scroll-Linked Horizontal Timeline)
         ===================================================================== */}
      <section
        id="wp-process"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
              HOW WE WORK
            </p>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.1] tracking-[-0.025em]">
              From Idea to Launch.
            </h2>
          </div>

          <div className="relative">
            {/* Desktop Scroll-Linked Progress Line */}
            <div className="hidden lg:block relative h-[2px] bg-[#E5E2DC] mb-8" aria-hidden="true">
              <div
                data-wp-timeline-progress
                className="absolute inset-0 bg-[#E26D22] origin-left"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-5 border-l-2 border-[#E26D22] pl-5 lg:border-l-0 lg:pl-0">
              {PROCESS_STAGES.map((stage) => (
                <div key={stage.step} data-wp-process-step className="relative">
                  <div className="text-[22px] font-extrabold text-[#E26D22] tabular-nums mb-2">
                    {stage.step}
                  </div>
                  <h3 className="text-[16.5px] font-bold text-[#111111] mb-2">{stage.title}</h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#626262]">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — WHY OPTIMIZERS GLOBAL?
         ===================================================================== */}
      <section
        id="wp-why-us"
        data-wp-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
                  WHY OPTIMIZERS GLOBAL
                </p>
                <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#111111] leading-[1.1] tracking-[-0.025em] mb-4">
                  More Than Developers.
                  <span className="block">Your Digital Growth Partner.</span>
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#555555]">
                  We connect WordPress development with design, search strategy, content, and digital marketing to create websites that support real business objectives.
                </p>
              </div>

              <div className="divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
                {DIFFERENTIATORS.map((d) => (
                  <div key={d.title} className="py-4 flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#E26D22] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="text-[15.5px] font-bold text-[#111111]">{d.title}</h3>
                      <p className="text-[13.5px] text-[#626262] mt-0.5">{d.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                data-wp-whyus-img
                className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-2xl overflow-hidden shadow-[0_16px_44px_rgba(17,17,17,0.05)]"
              >
                <img
                  src="/images/services/gallery/service-05-web.webp"
                  alt="Optimizers Global WordPress design, SEO, and engineering collaboration"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover block"
                />
                <div className="px-6 py-4 border-t border-[#E5E2DC] flex items-center justify-between text-[12.5px]">
                  <span className="font-bold text-[#111111]">Strategy + Design + Engineering</span>
                  <span className="font-semibold text-[#E26D22]">Dubai &amp; Global</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 — FREQUENTLY ASKED QUESTIONS
         ===================================================================== */}
      <section
        id="wp-faq"
        data-wp-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DC]"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.025em]">
              WordPress Development Questions, Answered.
            </h2>
          </div>

          <div className="divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
            {WP_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    id={`wp-faq-${idx}-trigger`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`wp-faq-${idx}-panel`}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E26D22] rounded"
                  >
                    <span className="text-[16px] sm:text-[17px] font-bold text-[#111111]">
                      {faq.q}
                    </span>
                    <span className="w-7 h-7 rounded-full border border-[#E5E2DC] flex items-center justify-center shrink-0 text-[#111111]">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <div
                    id={`wp-faq-${idx}-panel`}
                    role="region"
                    aria-labelledby={`wp-faq-${idx}-trigger`}
                    className={`overflow-hidden transition-all duration-200 ${
                      isOpen ? 'max-h-64 opacity-100 pt-3' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[14.5px] leading-[1.7] text-[#626262] pr-8">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 — RELATED SERVICES
         ===================================================================== */}
      <section
        id="wp-related"
        data-wp-reveal
        className="py-14 sm:py-16 bg-[#FAF9F6] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4 mb-8">
            <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22]">
              RELATED SERVICES
            </p>
            <a
              href={SERVICES_ROUTE}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(SERVICES_ROUTE);
              }}
              className="text-[13px] font-bold text-[#111111] hover:text-[#E26D22] inline-flex items-center gap-1 transition-colors"
            >
              <span>All Services</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
            {RELATED_SERVICES.map((rel) => (
              <a
                key={rel.href}
                href={rel.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(rel.href);
                }}
                className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FFFFFF]/70 px-3 transition-colors"
              >
                <div className="sm:flex sm:items-baseline sm:gap-8">
                  <h3 className="text-[18px] font-bold text-[#111111] group-hover:text-[#E26D22] transition-colors min-w-[200px]">
                    {rel.title}
                  </h3>
                  <p className="text-[14px] text-[#626262] mt-1 sm:mt-0">{rel.description}</p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#111111] group-hover:text-[#E26D22] group-hover:translate-x-1 transition-all shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — FINAL CONVERSION CTA
         ===================================================================== */}
      <section
        id="wp-cta"
        data-wp-reveal
        className="relative py-20 sm:py-24 lg:py-28 bg-[#171717] text-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(ellipse at center, #E26D22 0%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-4">
            START YOUR PROJECT
          </p>
          <h2 className="text-[clamp(2.1rem,4.5vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white mb-5">
            Let&apos;s Build Something
            <span className="block text-[#E26D22]">Worth Finding.</span>
          </h2>
          <p className="text-[16px] leading-[1.7] text-white/75 max-w-xl mx-auto mb-9">
            Transform your ideas into a fast, flexible, and professionally developed WordPress website.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(CONTACT_ROUTE);
              }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[15px] font-bold tracking-wide transition-all duration-200 shadow-[0_10px_28px_rgba(226,109,34,0.35)] hover:-translate-y-0.5"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={GLOBAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[15px] font-bold tracking-wide transition-colors"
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
