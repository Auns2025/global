import { getServiceManifest } from '../data/serviceRouteManifest';

/**
 * Lightweight History-API navigation helper for Optimizers Global SPA.
 * Supports direct URLs (/privacy-policy, /terms-and-conditions), hash scrolling, and browser back/forward.
 */

export const PRIVACY_ROUTE = '/privacy-policy';
export const TERMS_ROUTE = '/terms-and-conditions';
export const ABOUT_ROUTE = '/about-us';
export const CONTACT_ROUTE = '/contact';
export const SERVICES_ROUTE = '/services';
export const PROJECTS_ROUTE = '/projects';
export const ADMIN_ROUTE = '/admin';
export const WORDPRESS_ROUTE = '/services/wordpress-development';
export const SHOPIFY_ROUTE = '/services/shopify-development';
export const CUSTOM_WEB_ROUTE = '/services/custom-web-development';

export function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/contact-us') return CONTACT_ROUTE;
  if (cleaned === '/services/landing-page-development') return CUSTOM_WEB_ROUTE;
  if (cleaned === '/services/website-speed-optimization') return '/services/technical-seo';
  return cleaned;
}

export function isSubPageRoute(pathname = '/') {
  const normalized = normalizePath(pathname);
  return (
    normalized === PRIVACY_ROUTE ||
    normalized === TERMS_ROUTE ||
    normalized === ABOUT_ROUTE ||
    normalized === CONTACT_ROUTE ||
    normalized === SERVICES_ROUTE ||
    normalized === PROJECTS_ROUTE ||
    normalized.startsWith('/projects/') ||
    normalized === ADMIN_ROUTE ||
    normalized.startsWith('/admin/') ||
    normalized === WORDPRESS_ROUTE ||
    normalized === SHOPIFY_ROUTE ||
    normalized === CUSTOM_WEB_ROUTE ||
    Boolean(getServiceManifest(normalized)) ||
    normalized.startsWith('/services/')
  );
}

export function isLegalRoute(pathname = '/') {
  return isSubPageRoute(pathname);
}

export function navigateTo(target, { replace = false } = {}) {
  if (typeof window === 'undefined') return;

  const [rawPath, rawHash] = target.split('#');
  const targetPath = normalizePath(rawPath || '/');
  const currentPath = normalizePath(window.location.pathname);
  const hash = rawHash ? `#${rawHash}` : '';
  const fullUrl = `${targetPath}${hash}`;

  if (targetPath !== currentPath) {
    if (replace) {
      window.history.replaceState({}, '', fullUrl);
    } else {
      window.history.pushState({}, '', fullUrl);
    }
    window.dispatchEvent(new PopStateEvent('popstate'));
  } else if (hash) {
    window.history.replaceState({}, '', fullUrl);
  }

  if (hash) {
    const id = hash.slice(1);
    const attemptScroll = (tries = 0) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tries < 10) {
        window.setTimeout(() => attemptScroll(tries + 1), 60);
      }
    };
    window.setTimeout(() => attemptScroll(0), targetPath !== currentPath ? 80 : 0);
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}
