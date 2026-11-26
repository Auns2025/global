import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes Lenis smooth scrolling synced with GSAP ScrollTrigger
 * and refreshes ScrollTrigger once page images finish loading.
 */
export function useLenisScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const refreshAll = () => {
      ScrollTrigger.refresh();
    };

    // Refresh ScrollTrigger after all images load
    if (document.readyState === 'complete') {
      refreshAll();
    } else {
      window.addEventListener('load', refreshAll, { once: true });
    }

    const imgs = Array.from(document.querySelectorAll('img'));
    const pendingListeners = [];
    imgs.forEach((img) => {
      if (!img.complete) {
        const onImgLoad = () => ScrollTrigger.refresh();
        img.addEventListener('load', onImgLoad, { once: true });
        pendingListeners.push({ img, onImgLoad });
      }
    });

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('load', refreshAll);
        pendingListeners.forEach(({ img, onImgLoad }) =>
          img.removeEventListener('load', onImgLoad)
        );
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('load', refreshAll);
      pendingListeners.forEach(({ img, onImgLoad }) =>
        img.removeEventListener('load', onImgLoad)
      );
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
