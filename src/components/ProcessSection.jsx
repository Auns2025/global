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
  const mobileSpineRef = useRef(null);
  const mobilePathRef = useRef(null);
  const mobilePostRef = useRef(null);
  const mobileStaircaseWrapRef = useRef(null);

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
      // DESKTOP ANIMATION TIMELINE (synchronized after useSectionTransition enter)
      // ==========================================================
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current || section,
          start: 'top 65%',
          once: true,
        },
      });

      // 1. Staircase background soft reveal
      if (staircaseRef.current) {
        masterTl.fromTo(
          staircaseRef.current,
          { opacity: 0.88, scale: 1.01 },
          { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }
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
      // MOBILE & TABLET ANIMATION TIMELINE (< 1024px)
      // ==========================================================
      if (mobilePathRef.current) {
        const mLen = mobilePathRef.current.getTotalLength();
        gsap.set(mobilePathRef.current, { strokeDasharray: mLen, strokeDashoffset: mLen });
      }
      if (mobilePostRef.current) {
        const mpLen = mobilePostRef.current.getTotalLength();
        gsap.set(mobilePostRef.current, { strokeDasharray: mpLen, strokeDashoffset: mpLen });
      }

      const validMobileSteps = mobileStepRefs.current.filter(Boolean);
      if (validMobileSteps.length > 0) {
        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        });

        if (mobileSpineRef.current) {
          mobileTl.fromTo(
            mobileSpineRef.current,
            { scaleY: 0, transformOrigin: 'top center' },
            { scaleY: 1, duration: 0.75, ease: 'power2.out' },
            0
          );
        }

        mobileTl.fromTo(
          validMobileSteps,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.1
        );

        if (mobileStaircaseWrapRef.current) {
          mobileTl.fromTo(
            mobileStaircaseWrapRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform,opacity' },
            0.35
          );
        }

        if (mobilePathRef.current) {
          mobileTl.to(
            mobilePathRef.current,
            { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' },
            0.45
          );
        }

        if (mobilePostRef.current) {
          mobileTl.to(
            mobilePostRef.current,
            { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' },
            1.15
          );
        }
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
            <source srcSet="/images/Minimalist Sunlit Beige Staircase.jpg" type="image/jpg" />
            <img
              ref={staircaseRef}
              src="/images/Minimalist Sunlit Beige Staircase.jpg"
              alt="Architectural Limestone Staircase"
              width={2308}
              height={1284}
              loading="lazy"
              decoding="async"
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
              d="M 120 310 L 244 272 L 248 243 L 340 216 L 340 191 L 451 153 L 452 119 L 576 85"
              stroke="#E26D22"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Vertical Support Post at second riser */}
            <path
              ref={postRef}
              d="M 452 119 L 452 195"
              stroke="#E26D22"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* LEFT TYPOGRAPHY BLOCK: Eyebrow, Main Heading, Description */}
          <header
            ref={leftBlockRef}
            className="absolute top-[8%] left-[6.6%] w-[26%] max-w-[340px] z-20 pointer-events-auto select-text flex flex-col"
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
        {/* Matches approved mobile reference: header, vertical        */}
        {/* timeline with peach number blocks, bottom staircase.       */}
        {/* ========================================================== */}
        <div className="block lg:hidden relative max-w-[640px] mx-auto bg-[#FAF6F1] rounded-[24px] sm:rounded-[32px] overflow-hidden pt-7 sm:pt-10">
          {/* Subtle Soft Peach Architectural Curve in Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 w-[68%] h-[72%] rounded-bl-[100%] opacity-65 z-0"
            style={{
              background:
                'radial-gradient(circle at 85% 30%, rgba(250, 229, 211, 0.75) 0%, rgba(252, 239, 228, 0.35) 60%, transparent 85%)',
            }}
          />

          {/* Top Content + Vertical Timeline */}
          <div className="relative z-10 px-5 min-[375px]:px-6 sm:px-9">
            {/* 1. Header Typography Block */}
            <header className="mb-7 sm:mb-9 text-left select-text">
              <p className="text-[#171717] font-bold text-[10.5px] min-[375px]:text-[11.5px] sm:text-[12.5px] tracking-[0.22em] uppercase mb-2.5">
                <span data-st-fade className="inline-block">HOW WE WORK</span>
              </p>
              <h2 className="text-[40px] min-[360px]:text-[44px] sm:text-[54px] font-black leading-[0.96] tracking-[-0.03em] text-[#111111] mb-3.5">
                <span className="block overflow-hidden">
                  <span data-st-heading-line className="block">Our</span>
                </span>
                <span className="block overflow-hidden">
                  <span data-st-heading-line className="block">
                    Process<span className="text-[#E26D22]">.</span>
                  </span>
                </span>
              </h2>
              <p className="text-[#4B4B4B] text-[14px] min-[375px]:text-[14.5px] sm:text-[16px] leading-[1.55] font-normal max-w-[340px] sm:max-w-[440px]">
                <span data-st-fade className="block">
                  A focused, four-stage journey from insight to measurable impact.
                </span>
              </p>
            </header>

            {/* 2. Four-Stage Vertical Timeline */}
            <ol className="relative space-y-5 sm:space-y-6 pb-4 sm:pb-6" aria-label="Process Steps Mobile">
              {/* Thin Vertical Peach Connector Line passing behind number blocks */}
              <div
                ref={mobileSpineRef}
                className="absolute left-[29px] sm:left-[32px] top-[29px] sm:top-[32px] bottom-[44px] sm:bottom-[48px] w-[2px] bg-[#F5D6C0] z-0"
                aria-hidden="true"
              />

              {processSteps.map((step, idx) => (
                <li
                  key={step.number}
                  ref={(el) => (mobileStepRefs.current[idx] = el)}
                  className="relative z-10 flex items-start gap-4 sm:gap-5 select-text"
                >
                  {/* Left: Rounded Peach Number Block */}
                  <div className="w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-[14px] bg-[#FFF0E5] flex items-center justify-center shrink-0">
                    <span className="text-[#E26D22] font-black text-[26px] sm:text-[30px] leading-none tracking-[-0.02em]">
                      {step.number}
                    </span>
                  </div>

                  {/* Right: Bold Step Heading + Gray Description */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <h3 className="text-[#111111] font-extrabold text-[18px] min-[375px]:text-[19px] sm:text-[21px] tracking-[-0.02em] leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-[#4B4B4B] text-[13.5px] min-[375px]:text-[14px] sm:text-[15px] leading-[1.5] mt-1">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* 3. Bottom Architectural Limestone Staircase + Ascending Orange Handrail */}
          <div
            ref={mobileStaircaseWrapRef}
            className="relative z-10 w-[124%] -ml-[20%] sm:w-full sm:ml-0 aspect-[577/321] -mt-4 sm:-mt-6 pointer-events-none select-none overflow-hidden"
            aria-hidden="true"
          >
            {/* Top cream feathering so staircase integrates seamlessly without rectangular border */}
            <div
              className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#FAF6F1] to-transparent z-20"
              aria-hidden="true"
            />
            <picture>
              <source srcSet="/images/stairs.jpeg" type="image/png" />
              <img
                src="/images/stairs.jpeg"
                alt="Architectural Limestone Staircase"
                width={2308}
                height={1284}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-right-bottom z-0"
              />
            </picture>
            <svg
              viewBox="0 0 577 321"
              className="absolute inset-0 w-full h-full z-10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                ref={mobilePathRef}
                d="M 109 307 L 241 269 L 241 241 L 336 213 L 336 186 L 446 151 L 446 111 L 576 77"
                stroke="#E26D22"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={mobilePostRef}
                d="M 446 111 L 446 206"
                stroke="#E26D22"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>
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
