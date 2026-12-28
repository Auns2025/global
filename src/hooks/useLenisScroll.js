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

    let refreshTimer = null;
    const scheduleRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    // Refresh ScrollTrigger once page images & fonts settle
    if (document.readyState === 'complete') {
      scheduleRefresh();
    } else {
      window.addEventListener('load', scheduleRefresh, { once: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleRefresh);
    }

    const imgs = Array.from(document.querySelectorAll('img'));
    const pendingListeners = [];
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', scheduleRefresh, { once: true });
        pendingListeners.push({ img, onImgLoad: scheduleRefresh });
      }
    });

    if (prefersReducedMotion) {
      return () => {
        if (refreshTimer) window.clearTimeout(refreshTimer);
        window.removeEventListener('load', scheduleRefresh);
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
      if (refreshTimer) window.clearTimeout(refreshTimer);
      window.removeEventListener('load', scheduleRefresh);
      pendingListeners.forEach(({ img, onImgLoad }) =>
        img.removeEventListener('load', onImgLoad)
      );
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
