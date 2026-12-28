import { useEffect, useState } from 'react';
import { apiRequest, getTrafficContext } from '../utils/api';

const THEME_VAR_KEYS = [
  '--og-primary',
  '--og-secondary',
  '--og-accent',
  '--og-bg',
  '--og-card-bg',
  '--og-heading',
  '--og-paragraph',
  '--og-btn-color',
  '--og-border',
  '--og-heading-font',
  '--og-body-font',
  '--og-base-size',
  '--og-btn-radius',
  '--og-card-radius',
  '--og-section-spacing',
];

export function applyThemeCssVariables(theme) {
  if (typeof document === 'undefined' || !theme) return;
  const root = document.documentElement;
  const map = {
    '--og-primary': theme.primaryColor || '#FF4D0A',
    '--og-secondary': theme.secondaryColor || '#3DADEC',
    '--og-accent': theme.accentColor || '#E26D22',
    '--og-bg': theme.backgroundColor || '#FAF9F6',
    '--og-card-bg': theme.cardBackground || '#FFFFFF',
    '--og-heading': theme.headingColor || '#111111',
    '--og-paragraph': theme.paragraphColor || '#666666',
    '--og-btn-color': theme.buttonColor || theme.primaryColor || '#E26D22',
    '--og-border': theme.borderColor || '#EAEAEA',
    '--og-heading-font': theme.headingFont || 'Montserrat',
    '--og-body-font': theme.bodyFont || 'Montserrat',
    '--og-base-size': theme.baseFontSize || '16px',
    '--og-btn-radius': theme.buttonRadius || '9999px',
    '--og-card-radius': theme.cardRadius || '16px',
    '--og-section-spacing': theme.sectionSpacing || '96px',
  };
  Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, v));
}

export function clearThemeCssVariables() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  THEME_VAR_KEYS.forEach((k) => root.style.removeProperty(k));
}

export function useSiteThemeAndAnalytics(pathname) {
  const [siteTheme, setSiteTheme] = useState(null);

  useEffect(() => {
    if (pathname && pathname.startsWith('/admin')) {
      clearThemeCssVariables();
      return;
    }

    let active = true;
    const loadTheme = () => {
      apiRequest('/api/public/theme')
        .then((res) => {
          if (!active || !res?.theme) return;
          setSiteTheme(res.theme);
          applyThemeCssVariables(res.theme);
        })
        .catch(() => {});
    };

    loadTheme();

    const onThemeUpdated = () => loadTheme();
    window.addEventListener('og:theme-updated', onThemeUpdated);
    return () => {
      active = false;
      window.removeEventListener('og:theme-updated', onThemeUpdated);
    };
  }, [pathname]);

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    const ctx = getTrafficContext();
    apiRequest('/api/public/analytics/track', {
      method: 'POST',
      body: { path: pathname, event_type: 'pageview', ...ctx },
    }).catch(() => {});
  }, [pathname]);

  return siteTheme;
}
