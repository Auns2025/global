import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from './ProjectCard';
import { projectsData } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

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
            clearProps: 'transform,willChange',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (gridRef.current) {
        const cards = Array.from(gridRef.current.children);
        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 50, willChange: 'transform, opacity' },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,willChange',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-label="Our Portfolio — Optimizers Global"
      className="relative w-full bg-brand-bgSoft text-brand-black px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Scoped CSS for inverse border-radius cutout notch & @media (hover: hover) */}
      <style>{`
        .portfolio-notch::before {
          content: "";
          position: absolute;
          top: -28px;
          right: 0;
          width: 28px;
          height: 28px;
          background: radial-gradient(circle at 0 0, transparent 28px, #FFFFFF 28.5px);
          pointer-events: none;
        }
        .portfolio-notch::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: -28px;
          width: 28px;
          height: 28px;
          background: radial-gradient(circle at 0 0, transparent 28px, #FFFFFF 28.5px);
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

      {/* Subtle Light Grid & Soft Warm Radial Glow */}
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
        style={{
          background: 'radial-gradient(circle, rgba(255, 77, 10, 0.14) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1280px] 2xl:max-w-[1440px] mx-auto">
        {/* SECTION HEADER */}
        <header ref={headerRef} className="max-w-3xl">
          <p className="text-brand-orange text-[12px] font-bold uppercase tracking-[0.2em] mb-3">
            OUR PORTFOLIO
          </p>

          <h2 className="text-[36px] sm:text-[clamp(36px,6vw,66px)] 2xl:text-[72px] font-extrabold leading-[1.05] tracking-[-0.03em] text-brand-black">
            Featured Digital Solutions
            <span className="block text-brand-lightGray">We Build.</span>
          </h2>

          <p className="mt-4 text-brand-gray text-[15px] sm:text-[16px] leading-[1.65] max-w-2xl">
            Explore some of our recent work across web development, e-commerce, custom web apps, and performance marketing in UAE.
          </p>

          {/* Thin 60px Brand Orange Accent Line */}
          <div className="mt-5 w-[60px] h-[2px] bg-brand-orange rounded-full" aria-hidden="true" />
        </header>

        {/* PORTFOLIO GRID */}
        <div
          ref={gridRef}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 xl:gap-8"
        >
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
