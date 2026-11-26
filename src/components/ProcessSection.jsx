import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionTransition } from '../hooks/useSectionTransition';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Optimizers Global — Luxury Architectural "Our Process" Section
 * Recreated with extreme fidelity to match reference.png:
 * - Architectural limestone staircase ascending left-to-right
 * - Crisp architectural orange ascending line (#E26D22)
 * - Four strategic stages climbing the staircase
 * - Pure selectable HTML semantic typography
 * - Smooth GSAP ScrollTrigger animations
 */

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Clarify goals, audiences, markets, and opportunities.',
    // Desktop positioning coordinates (in % of 577x321 container)
    style: {
      left: '25.0%',
      top: '57.0%',
      width: '14.5%',
      maxWidth: '190px',
    },
  },
  {
    number: '02',
    title: 'Create',
    description: 'Turn insights into a focused strategy and compelling creative direction.',
    style: {
      left: '43.2%',
      top: '36.1%',
      width: '15.5%',
      maxWidth: '205px',
    },
  },
  {
    number: '03',
    title: 'Activate',
    description: 'Launch campaigns and experiences with precision and speed.',
    style: {
      left: '60.3%',
      top: '19.0%',
      width: '15.5%',
      maxWidth: '205px',
    },
  },
  {
    number: '04',
    title: 'Scale',
    description: 'Measure performance, optimize what works, and expand growth.',
    style: {
      left: '77.1%',
      top: '3.0%',
      width: '16.5%',
      maxWidth: '215px',
    },
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const leftBlockRef = useRef(null);
  const staircaseRef = useRef(null);
  const pathRef = useRef(null);
  const postRef = useRef(null);
  const stepRefs = useRef([]);
  const mobileStepRefs = useRef([]);

  // Scroll transition layer (Slides in from right + Pin + Cover + Dim + 3D Tilt + Heading Reveal)
  useSectionTransition(sectionRef, { zIndex: 30, pinOut: true, enterDirection: 'right' });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // In reduced motion mode, show everything immediately
      return;
    }

    const ctx = gsap.context(() => {
      // Setup initial state for SVG paths
      if (pathRef.current) {
        const pathLength = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
      }

      if (postRef.current) {
        const postLength = postRef.current.getTotalLength();
        gsap.set(postRef.current, {
          strokeDasharray: postLength,
          strokeDashoffset: postLength,
        });
      }

      // ==========================================================
      // DESKTOP ANIMATION TIMELINE
      // ==========================================================
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current || section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      // 1. Header typography gentle upward reveal
      if (leftBlockRef.current) {
        masterTl.fromTo(
          leftBlockRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
          }
        );
      }

      // 2. Staircase background soft reveal
      if (staircaseRef.current) {
        masterTl.fromTo(
          staircaseRef.current,
          { opacity: 0.88, scale: 1.01 },
          { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' },
          '-=0.5'
        );
      }

      // 3. Orange ascending line traces across the staircase
      if (pathRef.current) {
        masterTl.to(
          pathRef.current,
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.inOut',
          },
          '-=0.4'
        );
      }

      // 4. Vertical post draws downwards at the second riser
      if (postRef.current) {
        masterTl.to(
          postRef.current,
          { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' },
          '-=0.5'
        );
      }

      // 5. Sequential Step reveals (01 → 02 → 03 → 04)
      const validDesktopSteps = stepRefs.current.filter(Boolean);
      if (validDesktopSteps.length > 0) {
        masterTl.fromTo(
          validDesktopSteps,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.22,
            ease: 'power3.out',
          },
          '-=1.2'
        );
      }

      // ==========================================================
      // MOBILE ANIMATION TIMELINE
      // ==========================================================
      const validMobileSteps = mobileStepRefs.current.filter(Boolean);
      if (validMobileSteps.length > 0) {
        gsap.fromTo(
          validMobileSteps,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="Our Process — Optimizers Global"
      className="relative w-full bg-[#F7F5F0] text-[#171717] py-12 sm:py-16 lg:py-20 xl:py-24 scroll-mt-20 lg:scroll-mt-24 overflow-hidden selection:bg-[#E26D22] selection:text-white"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="max-w-[1540px] xl:max-w-[1680px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* ========================================================== */}
        {/* DESKTOP LAYOUT (lg: 1024px and above)                      */}
        {/* Exact architectural composition matching reference.png    */}
        {/* ========================================================== */}
        <div
          ref={containerRef}
          data-st-tilt
          className="hidden lg:block relative w-full aspect-[577/321] rounded-[24px] xl:rounded-[36px] overflow-hidden bg-[#F7F5F0] border border-[#EAE6DE] shadow-[0_20px_50px_rgba(0,0,0,0.04)] select-none"
        >
          {/* Photorealistic Limestone Staircase Background (Text removed, 4K Upscaled) */}
          <picture>
            <source srcSet="/images/process-staircase.webp" type="image/webp" />
            <img
              ref={staircaseRef}
              src="/images/process-staircase.png"
              alt="Architectural Limestone Staircase"
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
            />
          </picture>

          {/* Crisp SVG Architectural Ascending Line Overlay */}
          <svg
            viewBox="0 0 577 321"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Primary Ascending Trajectory Line */}
            <path
              ref={pathRef}
              d="M 109 307 L 241 269 L 241 241 L 336 213 L 336 186 L 446 151 L 446 111 L 576 77"
              stroke="#E26D22"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Vertical Support Post at second riser */}
            <path
              ref={postRef}
              d="M 446 111 L 446 206"
              stroke="#E26D22"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* LEFT TYPOGRAPHY BLOCK: Eyebrow, Main Heading, Description */}
          <header
            ref={leftBlockRef}
            className="absolute top-[8%] left-[6.6%] w-[26%] max-w-[340px] z-20 pointer-events-auto flex flex-col"
          >
            {/* Small Eyebrow */}
            <p className="text-[#171717] font-bold text-[11.5px] lg:text-[12px] xl:text-[13.5px] 2xl:text-[15px] tracking-[0.26em] uppercase mb-2.5 xl:mb-3.5">
              <span data-st-fade className="inline-block">HOW WE WORK</span>
            </p>

            {/* Main Heading: "Our Process." */}
            <h2 className="text-[46px] lg:text-[54px] xl:text-[66px] 2xl:text-[76px] font-black leading-[0.92] tracking-[-0.035em] text-[#171717] mb-3.5 xl:mb-5">
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">Our</span>
              </span>
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">Process.</span>
              </span>
            </h2>

            {/* Description */}
            <p className="text-[#555555] text-[13.5px] lg:text-[14px] xl:text-[15.5px] 2xl:text-[17px] leading-[1.6] font-normal max-w-[280px] xl:max-w-[310px]">
              <span data-st-fade className="block">
                A focused, four-stage journey from insight to measurable impact.
              </span>
            </p>
          </header>

          {/* FOUR STRATEGIC PROCESS STEPS (Ordered List) */}
          <ol className="list-none m-0 p-0 pointer-events-auto" aria-label="Process Steps">
            {processSteps.map((step, idx) => (
              <li
                key={step.number}
                ref={(el) => (stepRefs.current[idx] = el)}
                style={step.style}
                className="absolute z-20 flex flex-col pointer-events-auto select-text"
              >
                {/* Large Orange Step Number */}
                <span className="text-[#E26D22] font-black text-[36px] lg:text-[40px] xl:text-[50px] 2xl:text-[58px] leading-none mb-1 xl:mb-1.5 tracking-[-0.02em]">
                  {step.number}
                </span>

                {/* Step Heading */}
                <h3 className="text-[#171717] font-extrabold text-[17px] lg:text-[18.5px] xl:text-[21px] 2xl:text-[24px] leading-tight tracking-[-0.02em] mb-1 xl:mb-1.5">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-[#555555] text-[11.5px] lg:text-[12px] xl:text-[13.5px] 2xl:text-[15px] leading-[1.45] xl:leading-[1.5] font-normal">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* ========================================================== */}
        {/* MOBILE & TABLET LAYOUT (< 1024px)                          */}
        {/* Dedicated vertical architectural progression               */}
        {/* ========================================================== */}
        <div className="block lg:hidden max-w-2xl mx-auto px-2 sm:px-6">
          {/* Header Typography Block */}
          <header className="mb-8 sm:mb-10 text-left">
            <p className="text-[#171717] font-bold text-[12px] sm:text-[13px] tracking-[0.24em] uppercase mb-2">
              <span data-st-fade className="inline-block">HOW WE WORK</span>
            </p>
            <h2 className="text-[42px] sm:text-[52px] font-black leading-[0.96] tracking-[-0.03em] text-[#171717] mb-3">
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">Our</span>
              </span>
              <span className="block overflow-hidden">
                <span data-st-heading-line className="block">Process.</span>
              </span>
            </h2>
            <p className="text-[#555555] text-[15px] sm:text-[16px] leading-[1.6] font-normal max-w-md">
              <span data-st-fade className="block">
                A focused, four-stage journey from insight to measurable impact.
              </span>
            </p>
          </header>

          {/* Architectural Staircase Supporting Visual Card */}
          <div data-st-tilt className="relative w-full aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EAE6DE] shadow-sm mb-10 bg-[#F7F5F0]">
            <picture>
              <source srcSet="/images/process-staircase.webp" type="image/webp" />
              <img
                src="/images/process-staircase.png"
                alt="Architectural Staircase Visual"
                className="w-full h-full object-cover object-center"
              />
            </picture>
            {/* Subtle overlay badge */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-neutral-200/60 shadow-2xs">
              <span className="text-[#E26D22] font-bold text-[11px] sm:text-[12px] tracking-wide uppercase">
                Continuous Progression
              </span>
            </div>
          </div>

          {/* Vertical Architectural Steps Progression */}
          <ol className="relative pl-8 sm:pl-10 space-y-10 sm:space-y-12" aria-label="Process Steps Mobile">
            {/* Continuous Vertical Architectural Orange Spine */}
            <div
              className="absolute left-[15px] sm:left-[19px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#E26D22] via-[#E26D22] to-[#E26D22]/20"
              aria-hidden="true"
            />

            {processSteps.map((step, idx) => (
              <li
                key={step.number}
                ref={(el) => (mobileStepRefs.current[idx] = el)}
                className="relative select-text"
              >
                {/* Node on Vertical Spine */}
                <div
                  className="absolute -left-[27px] sm:-left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-[#E26D22] bg-[#F7F5F0] flex items-center justify-center shadow-xs"
                  aria-hidden="true"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E26D22]" />
                </div>

                {/* Step Details */}
                <div className="space-y-1.5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[#E26D22] font-black text-[30px] sm:text-[34px] leading-none tracking-tight">
                      {step.number}
                    </span>
                    <h3 className="text-[#171717] font-extrabold text-[19px] sm:text-[21px] tracking-tight leading-tight">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-[#555555] text-[14px] sm:text-[15px] leading-relaxed pt-0.5">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Dim overlay animated when next section covers this section */}
      <div
        data-st-dim
        aria-hidden="true"
        className="absolute inset-0 bg-black opacity-0 pointer-events-none z-50"
      />
    </section>
  );
}
