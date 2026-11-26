import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger section transition hook:
 * 1. PIN + COVER: Pins outgoing section (pinSpacing: false) while next slides over it
 * 2. DIM: Animates [data-st-dim] black overlay opacity 0 -> 0.6
 * 3. 3D TILT/CURVE: Perspective tilt on [data-st-tilt] flattening with scroll (disabled on mobile <= 768px)
 * 4. HEADING REVEAL: Slide-up [data-st-heading-line] inside overflow-hidden wrappers
 * 5. CONTENT REVEAL: Fades + slides [data-st-fade] elements after heading
 */
export function useSectionTransition(
  ref,
  {
    zIndex = 10,
    pinOut = true,
    enableEnter = true,
    perspective = 1200,
    enterDirection = 'none',
  } = {}
) {
  useLayoutEffect(() => {
    const section = ref?.current;
    if (!section || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set(section, { zIndex, position: 'relative' });

      const isMobile = window.matchMedia('(max-width: 768px)').matches;

      // 1. ENTER TIMELINE (scroll-scrubbed from bottom to top of viewport)
      if (enableEnter) {
        const tiltTargets = gsap.utils.toArray('[data-st-tilt]', section);
        const headingLines = gsap.utils.toArray('[data-st-heading-line]', section);
        const fadeTargets = gsap.utils.toArray('[data-st-fade]', section);

        if (tiltTargets.length || headingLines.length || fadeTargets.length || enterDirection !== 'none') {
          if (!isMobile) {
            tiltTargets.forEach((el) => {
              if (el.parentElement) {
                gsap.set(el.parentElement, { perspective });
              }
            });
          }

          const enterTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top top',
              scrub: 1,
            },
          });

          if (enterDirection === 'right' || enterDirection === 'left') {
            const slideTargets = Array.from(section.children).filter(
              (el) => !el.hasAttribute('data-st-dim')
            );
            if (slideTargets.length) {
              enterTl.fromTo(
                slideTargets,
                {
                  xPercent: enterDirection === 'right' ? 100 : -100,
                  willChange: 'transform',
                },
                {
                  xPercent: 0,
                  ease: 'none',
                  duration: 1,
                },
                0
              );
            }
          }

          if (tiltTargets.length) {
            if (isMobile) {
              enterTl.fromTo(
                tiltTargets,
                { y: 36, opacity: 0.25, willChange: 'transform, opacity' },
                { y: 0, opacity: 1, ease: 'none', duration: 1 },
                0
              );
            } else {
              enterTl.fromTo(
                tiltTargets,
                {
                  rotateX: 35,
                  scaleX: 0.94,
                  scaleY: 0.9,
                  skewX: -1.5,
                  skewY: 1,
                  transformOrigin: 'center bottom',
                  willChange: 'transform',
                },
                {
                  rotateX: 0,
                  scaleX: 1,
                  scaleY: 1,
                  skewX: 0,
                  skewY: 0,
                  ease: 'none',
                  duration: 1,
                },
                0
              );
            }
          }

          if (headingLines.length) {
            enterTl.fromTo(
              headingLines,
              { yPercent: 100, willChange: 'transform' },
              {
                yPercent: 0,
                stagger: 0.08,
                ease: 'none',
                duration: 0.65,
              },
              0.15
            );
          }

          if (fadeTargets.length) {
            enterTl.fromTo(
              fadeTargets,
              { opacity: 0, y: 30, willChange: 'transform, opacity' },
              {
                opacity: 1,
                y: 0,
                stagger: 0.06,
                ease: 'none',
                duration: 0.5,
              },
              0.42
            );
          }
        }
      }

      // 2. PIN + COVER + DIM OUTGOING SECTION
      if (pinOut) {
        const dimOverlay = section.querySelector('[data-st-dim]');

        const pinTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: () =>
              section.offsetHeight <= window.innerHeight ? 'top top' : 'bottom bottom',
            end: () => `+=${window.innerHeight}`,
            pin: true,
            pinSpacing: false,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        if (dimOverlay) {
          pinTl.fromTo(
            dimOverlay,
            { opacity: 0, willChange: 'opacity' },
            { opacity: 0.6, ease: 'none', duration: 1 },
            0
          );
        }
      }
    }, section);

    return () => ctx.revert();
  }, [ref, zIndex, pinOut, enableEnter, perspective, enterDirection]);
}
