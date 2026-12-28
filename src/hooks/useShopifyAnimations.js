import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useShopifyAnimations(pageRef) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Hero masked headline & staggered entrance (0.0 - 1.0s)
      gsap.from('[data-sh-hero-line]', {
        yPercent: 100,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-sh-hero-fade]', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        delay: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-sh-hero-stage]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 2. Section reveals (immediateRender: false keeps content safe if unreached)
      gsap.utils.toArray('[data-sh-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          immediateRender: false,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true,
          },
        });
      });

      // 3. Clip-path image mask reveals
      gsap.utils.toArray('[data-sh-mask]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.85,
          immediateRender: false,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // 4. Scroll-linked horizontal process timeline progress bar
      gsap.fromTo(
        '[data-sh-process-progress]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: '#shopify-process',
            start: 'top 76%',
            end: 'bottom 65%',
            scrub: 0.4,
          },
        }
      );

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, [pageRef]);
}
