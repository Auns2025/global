import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PortfolioCard from './PortfolioCard';
import { PROJECTS_ROUTE, navigateTo } from '../utils/navigation';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadPortfolio = useCallback(() => {
    fetch(`/api/public/projects?limit=3&featured_home=1&_t=${Date.now()}`, {
      cache: 'no-store',
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((res) => {
        setPortfolioItems(Array.isArray(res.projects) ? res.projects.slice(0, 3) : []);
      })
      .catch(() => {
        setPortfolioItems([]);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadPortfolio();
    const onRefresh = () => loadPortfolio();
    window.addEventListener('og:projects-updated', onRefresh);
    window.addEventListener('focus', onRefresh);
    return () => {
      window.removeEventListener('og:projects-updated', onRefresh);
      window.removeEventListener('focus', onRefresh);
    };
  }, [loadPortfolio]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30, willChange: 'transform, opacity' },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'willChange',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (gridRef.current && gridRef.current.children.length > 0) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 36, willChange: 'transform, opacity' },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'willChange',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [portfolioItems.length]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative overflow-hidden bg-brand-bgSoft py-16 sm:py-20 lg:py-24 selection:bg-brand-orange selection:text-white"
    >
      <style>{`
        .portfolio-notch::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: -24px;
          width: 24px;
          height: 24px;
          background: transparent;
          border-bottom-right-radius: 24px;
          box-shadow: 10px 10px 0 10px #FFFFFF;
          pointer-events: none;
        }
        .portfolio-notch::after {
          content: '';
          position: absolute;
          top: -24px;
          right: 0;
          width: 24px;
          height: 24px;
          background: transparent;
          border-bottom-right-radius: 24px;
          box-shadow: 10px 10px 0 10px #FFFFFF;
          pointer-events: none;
        }
        @media (hover: hover) {
          .portfolio-card:hover {
            transform: translateY(-6px);
            border-color: rgba(255, 77, 10, 0.4);
            box-shadow: 0 22px 48px -12px rgba(255, 77, 10, 0.18);
          }
          .portfolio-card:hover .portfolio-card-img {
            transform: scale(1.06);
          }
          .portfolio-card:hover .portfolio-card-btn {
            background-color: #111111;
          }
          .portfolio-card:hover .portfolio-card-arrow {
            transform: rotate(-45deg);
          }
          .portfolio-card:hover .portfolio-card-footer-arrow {
            transform: translateX(4px);
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #111111 1px, transparent 1px), linear-gradient(to bottom, #111111 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(255,77,10,0.12) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <div ref={headerRef} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/25 bg-brand-orange/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-orange">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            Our Portfolio
          </div>
          <h2 className="mt-4 text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold text-brand-black leading-[1.08] tracking-[-0.03em]">
            Selected <span className="text-brand-orange">Website</span> Work
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-brand-gray leading-[1.65]">
            Explore recent websites engineered by Optimizers Global for performance, clarity, and measurable conversion.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 xl:gap-8"
        >
          {loading
            ? [1, 2, 3].map((n) => (
                <div key={n} className="h-[460px] rounded-[28px] bg-[#EFECE6] animate-pulse" />
              ))
            : portfolioItems.map((project) => (
                <PortfolioCard key={project.id || project.slug} project={project} />
              ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={PROJECTS_ROUTE}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(PROJECTS_ROUTE);
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-black hover:bg-brand-orange text-white text-[13.5px] font-bold transition-colors"
          >
            View All Projects
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
