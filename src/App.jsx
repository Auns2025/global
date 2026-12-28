import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useLenisScroll } from './hooks/useLenisScroll';
import {
  ABOUT_ROUTE,
  ADMIN_ROUTE,
  CONTACT_ROUTE,
  CUSTOM_WEB_ROUTE,
  PRIVACY_ROUTE,
  PROJECTS_ROUTE,
  SERVICES_ROUTE,
  SHOPIFY_ROUTE,
  TERMS_ROUTE,
  WORDPRESS_ROUTE,
  isSubPageRoute,
  navigateTo,
  normalizePath,
} from './utils/navigation';
import { useSiteThemeAndAnalytics } from './hooks/useSiteTheme';
import { PRIMARY_SERVICES } from './data/servicesData';
import { getServiceManifest } from './data/serviceRouteManifest';
import Header from './components/Header';
import Hero from './components/Hero';
import ExpertiseSection from './components/ExpertiseSection';
import ConsultationSection from './components/ConsultationSection';
import ServicesSection from './components/ServicesSection';
import WebsiteDevelopmentSection from './components/WebsiteDevelopmentSection';
import ProcessSection from './components/ProcessSection';
import GlobalCoverageSection from './components/GlobalCoverageSection';
import IndustriesSection from './components/IndustriesSection';
import PortfolioSection from './components/PortfolioSection';
// import DiagonalCaseStudiesSection from './components/DiagonalCaseStudiesSection';
import HangingInsightsSection from './components/HangingInsightsSection';
import TrustedClientsSection from './components/TrustedClientsSection';
import TechnologyEcosystemSection from './components/TechnologyEcosystemSection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import WordPressDevelopmentPage from './pages/WordPressDevelopmentPage';
import ShopifyDevelopmentPage from './pages/ShopifyDevelopmentPage';
import CustomWebDevelopmentPage from './pages/CustomWebDevelopmentPage';

const ServiceCatalogPage = lazy(() => import('./pages/ServiceCatalogPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AdminApp = lazy(() => import('./pages/admin/AdminApp'));

const HOME_TITLE = 'Optimizers Global | Digital Strategy, Creative Excellence & Performance';
const HOME_DESC =
  'Optimizers Global is an international digital marketing and business growth agency. Rooted in the UAE with a global outlook, we engineer measurable business growth for ambitious brands worldwide.';
const PRIVACY_TITLE = 'Privacy Policy | Optimizers Global';
const PRIVACY_DESC =
  'Learn how Optimizers Global collects, uses, protects and manages personal information, including website inquiries, cookies, analytics and your privacy choices.';
const TERMS_TITLE = 'Terms and Conditions | Optimizers Global';
const TERMS_DESC =
  "Read the Terms and Conditions for using Optimizers Global's website and digital marketing services, including project agreements, payments, intellectual property and service limitations.";
const ABOUT_TITLE = 'About Optimizers Global | International Digital Marketing Agency';
const ABOUT_DESC =
  'Meet Optimizers Global, an international digital marketing agency bringing together strategy, SEO, paid media, branding and web development to help ambitious brands grow.';
const CONTACT_TITLE = 'Contact Optimizers Global | Digital Marketing Consultation';
const CONTACT_DESC =
  'Contact Optimizers Global to discuss SEO, paid advertising, branding, social media marketing and website development. Share your business goals with our team.';
const SERVICES_TITLE = 'Digital Marketing Services | Optimizers Global';
const SERVICES_DESC =
  'Explore digital marketing services from Optimizers Global, including SEO, Google Ads, Meta Ads, social media, branding, web development and lead generation.';
const WORDPRESS_TITLE = 'WordPress Development Dubai, UAE | Optimizers Global';
const WORDPRESS_DESC =
  'Custom WordPress development in Dubai and the UAE. Build responsive, SEO-ready websites and WooCommerce stores with Optimizers Global.';
const SHOPIFY_TITLE = 'Shopify Development Dubai, UAE | Optimizers Global';
const SHOPIFY_DESC =
  'Custom Shopify development in Dubai and the UAE. Build responsive, SEO-ready online stores with tailored themes, integrations and seamless shopping experiences.';
const CUSTOM_WEB_TITLE = 'Custom Web Development Services | Optimizers Global';
const CUSTOM_WEB_DESC =
  'Custom web development services by Optimizers Global. Build bespoke websites, web apps, portals, dashboards and API integrations with scalable technology.';

function upsertMeta(selector, attrName, attrVal, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  useLenisScroll();

  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const originalPath = normalizePath(window.location.pathname);
    if (
      window.location.pathname.replace(/\/+$/, '') === '/services/landing-page-development' ||
      window.location.pathname.replace(/\/+$/, '') === '/services/website-speed-optimization'
    ) {
      window.location.replace(originalPath);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isPrivacyPage = pathname === PRIVACY_ROUTE;
  const isTermsPage = pathname === TERMS_ROUTE;
  const isAboutPage = pathname === ABOUT_ROUTE;
  const isContactPage = pathname === CONTACT_ROUTE;
  const isServicesPage = pathname === SERVICES_ROUTE;
  const isWordPressPage = pathname === WORDPRESS_ROUTE;
  const isShopifyPage = pathname === SHOPIFY_ROUTE;
  const isCustomWebPage = pathname === CUSTOM_WEB_ROUTE;
  const isProjectsPage = pathname === PROJECTS_ROUTE;
  const projectDetailSlug = pathname.startsWith('/projects/')
    ? pathname.slice('/projects/'.length).split('/')[0]
    : null;
  const isAdminPage = pathname === ADMIN_ROUTE || pathname.startsWith('/admin/');
  useSiteThemeAndAnalytics(pathname);
  const catalogService = getServiceManifest(pathname);
  const isUnknownServiceRoute =
    pathname.startsWith('/services/') &&
    !isWordPressPage &&
    !isShopifyPage &&
    !isCustomWebPage &&
    !catalogService;
  const isSubPage = isSubPageRoute(pathname);

  // Route-specific SEO metadata, Open Graph, Twitter Card & JSON-LD
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (window.location.pathname.replace(/\/+$/, '') === '/contact-us') {
      window.history.replaceState({}, '', `${CONTACT_ROUTE}${window.location.hash || ''}`);
    }

    const title = isPrivacyPage
      ? PRIVACY_TITLE
      : isTermsPage
      ? TERMS_TITLE
      : isAboutPage
      ? ABOUT_TITLE
      : isContactPage
      ? CONTACT_TITLE
      : isServicesPage
      ? SERVICES_TITLE
      : isWordPressPage
      ? WORDPRESS_TITLE
      : isShopifyPage
      ? SHOPIFY_TITLE
      : isCustomWebPage
      ? CUSTOM_WEB_TITLE
      : isProjectsPage || projectDetailSlug
      ? 'Projects & Case Portfolio | Optimizers Global'
      : isAdminPage
      ? 'Admin Console | Optimizers Global'
      : catalogService
      ? catalogService.seoTitle
      : isUnknownServiceRoute
      ? 'Service Not Found | Optimizers Global'
      : HOME_TITLE;
    const desc = isPrivacyPage
      ? PRIVACY_DESC
      : isTermsPage
      ? TERMS_DESC
      : isAboutPage
      ? ABOUT_DESC
      : isContactPage
      ? CONTACT_DESC
      : isServicesPage
      ? SERVICES_DESC
      : isWordPressPage
      ? WORDPRESS_DESC
      : isShopifyPage
      ? SHOPIFY_DESC
      : isCustomWebPage
      ? CUSTOM_WEB_DESC
      : isProjectsPage || projectDetailSlug
      ? 'Explore website development, e-commerce, branding, and digital growth projects delivered by Optimizers Global.'
      : isAdminPage
      ? 'Optimizers Global CMS and CRM administration console.'
      : catalogService
      ? catalogService.metaDescription
      : isUnknownServiceRoute
      ? 'The requested service page could not be found. Browse all published digital marketing and development services at Optimizers Global.'
      : HOME_DESC;

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', desc);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      isUnknownServiceRoute || isAdminPage ? 'noindex, nofollow' : 'index, follow'
    );

    const origin = window.location.origin;
    const canonicalUrl = isSubPage ? `${origin}${pathname}` : `${origin}/`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ogImage = `${origin}/images/hero-optimized.webp`;
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    const existingJsonLd = document.getElementById('about-jsonld');
    if (isAboutPage) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: ABOUT_TITLE,
        description: ABOUT_DESC,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'Organization',
          name: 'Optimizers Global LLC',
          url: `${origin}/`,
          logo: `${origin}/images/logo.png`,
          email: 'info@optimizersglobal.com',
          telephone: '+97141234567',
          founder: {
            '@type': 'Person',
            name: 'Muhammad Owais Khan',
            jobTitle: 'Founder & CEO',
          },
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Dubai',
            addressCountry: 'AE',
          },
        },
      };
      const scriptEl = existingJsonLd || document.createElement('script');
      scriptEl.id = 'about-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(schema);
      if (!existingJsonLd) document.head.appendChild(scriptEl);
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }
    const existingContactLd = document.getElementById('contact-jsonld');
    if (isContactPage) {
      const contactSchema = {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: CONTACT_TITLE,
        description: CONTACT_DESC,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'Organization',
          name: 'Optimizers Global LLC',
          url: `${origin}/`,
          logo: `${origin}/images/logo.png`,
          contactPoint: {
            '@type': 'ContactPoint',
            email: 'info@optimizersglobal.com',
            telephone: '+97141234567',
            contactType: 'customer support',
          },
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Dubai',
            addressCountry: 'AE',
          },
        },
      };
      const scriptEl = existingContactLd || document.createElement('script');
      scriptEl.id = 'contact-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(contactSchema);
      if (!existingContactLd) document.head.appendChild(scriptEl);
    } else if (existingContactLd) {
      existingContactLd.remove();
    }
    const existingLegalLd = document.getElementById('legal-jsonld');
    if (isPrivacyPage || isTermsPage) {
      const legalSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description: desc,
        url: canonicalUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: 'Optimizers Global',
          url: `${origin}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Optimizers Global LLC',
          url: `${origin}/`,
          logo: `${origin}/images/logo.png`,
          email: 'info@optimizersglobal.com',
          telephone: '+97141234567',
        },
      };
      const scriptEl = existingLegalLd || document.createElement('script');
      scriptEl.id = 'legal-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(legalSchema);
      if (!existingLegalLd) document.head.appendChild(scriptEl);
    } else if (existingLegalLd) {
      existingLegalLd.remove();
    }
    const existingServicesLd = document.getElementById('services-jsonld');
    if (isServicesPage) {
      const servicesSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: SERVICES_TITLE,
            description: SERVICES_DESC,
            url: canonicalUrl,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Optimizers Global',
              url: `${origin}/`,
            },
            about: {
              '@type': 'Organization',
              name: 'Optimizers Global LLC',
              url: `${origin}/`,
              logo: `${origin}/images/logo.png`,
              email: 'info@optimizersglobal.com',
              telephone: '+97141234567',
            },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: PRIMARY_SERVICES.map((srv, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'Service',
                  name: srv.title,
                  description: srv.description,
                  url: `${origin}${srv.route}`,
                  provider: {
                    '@type': 'Organization',
                    name: 'Optimizers Global LLC',
                  },
                },
              })),
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: canonicalUrl },
            ],
          },
        ],
      };
      const scriptEl = existingServicesLd || document.createElement('script');
      scriptEl.id = 'services-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(servicesSchema);
      if (!existingServicesLd) document.head.appendChild(scriptEl);
    } else if (existingServicesLd) {
      existingServicesLd.remove();
    }
    const existingWpLd = document.getElementById('wordpress-jsonld');
    if (isWordPressPage) {
      const wpSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: WORDPRESS_TITLE,
            description: WORDPRESS_DESC,
            url: canonicalUrl,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Optimizers Global',
              url: `${origin}/`,
            },
          },
          {
            '@type': 'Service',
            name: 'WordPress Development Services',
            description: WORDPRESS_DESC,
            serviceType: 'WordPress Website Development',
            url: canonicalUrl,
            provider: {
              '@type': 'Organization',
              name: 'Optimizers Global LLC',
              url: `${origin}/`,
              logo: `${origin}/images/logo.png`,
              email: 'info@optimizersglobal.com',
              telephone: '+97141234567',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}${SERVICES_ROUTE}` },
              { '@type': 'ListItem', position: 3, name: 'WordPress Development', item: canonicalUrl },
            ],
          },
        ],
      };
      const scriptEl = existingWpLd || document.createElement('script');
      scriptEl.id = 'wordpress-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(wpSchema);
      if (!existingWpLd) document.head.appendChild(scriptEl);
    } else if (existingWpLd) {
      existingWpLd.remove();
    }
    const existingShopifyLd = document.getElementById('shopify-jsonld');
    if (isShopifyPage) {
      const shopifySchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: SHOPIFY_TITLE,
            description: SHOPIFY_DESC,
            url: canonicalUrl,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Optimizers Global',
              url: `${origin}/`,
            },
          },
          {
            '@type': 'Service',
            name: 'Shopify Development Services',
            description: SHOPIFY_DESC,
            serviceType: 'Shopify E-commerce Store Development',
            areaServed: ['Dubai', 'United Arab Emirates', 'International'],
            url: canonicalUrl,
            provider: {
              '@type': 'Organization',
              name: 'Optimizers Global LLC',
              url: `${origin}/`,
              logo: `${origin}/images/logo.png`,
              email: 'info@optimizersglobal.com',
              telephone: '+97141234567',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}${SERVICES_ROUTE}` },
              { '@type': 'ListItem', position: 3, name: 'Shopify Development', item: canonicalUrl },
            ],
          },
        ],
      };
      const scriptEl = existingShopifyLd || document.createElement('script');
      scriptEl.id = 'shopify-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(shopifySchema);
      if (!existingShopifyLd) document.head.appendChild(scriptEl);
    } else if (existingShopifyLd) {
      existingShopifyLd.remove();
    }
    const existingCustomWebLd = document.getElementById('custom-web-jsonld');
    if (isCustomWebPage) {
      const customWebSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: CUSTOM_WEB_TITLE,
            description: CUSTOM_WEB_DESC,
            url: canonicalUrl,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Optimizers Global',
              url: `${origin}/`,
            },
          },
          {
            '@type': 'Service',
            name: 'Custom Web Development Services',
            description: CUSTOM_WEB_DESC,
            serviceType: 'Custom Web Development',
            url: canonicalUrl,
            provider: {
              '@type': 'Organization',
              name: 'Optimizers Global LLC',
              url: `${origin}/`,
              logo: `${origin}/images/logo.png`,
              email: 'info@optimizersglobal.com',
              telephone: '+97141234567',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}${SERVICES_ROUTE}` },
              { '@type': 'ListItem', position: 3, name: 'Custom Web Development', item: canonicalUrl },
            ],
          },
        ],
      };
      const scriptEl = existingCustomWebLd || document.createElement('script');
      scriptEl.id = 'custom-web-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(customWebSchema);
      if (!existingCustomWebLd) document.head.appendChild(scriptEl);
    } else if (existingCustomWebLd) {
      existingCustomWebLd.remove();
    }
    const existingCatalogLd = document.getElementById('catalog-service-jsonld');
    if (catalogService) {
      const catalogSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: catalogService.seoTitle,
            description: catalogService.metaDescription,
            url: canonicalUrl,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Optimizers Global',
              url: `${origin}/`,
            },
          },
          {
            '@type': 'Service',
            name: catalogService.title,
            description: catalogService.metaDescription,
            serviceType: catalogService.primaryKeyword,
            url: canonicalUrl,
            provider: {
              '@type': 'Organization',
              name: 'Optimizers Global LLC',
              url: `${origin}/`,
              logo: `${origin}/images/logo.png`,
              email: 'info@optimizersglobal.com',
              telephone: '+97141234567',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}${SERVICES_ROUTE}` },
              { '@type': 'ListItem', position: 3, name: catalogService.title, item: canonicalUrl },
            ],
          },
        ],
      };
      const scriptEl = existingCatalogLd || document.createElement('script');
      scriptEl.id = 'catalog-service-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(catalogSchema);
      if (!existingCatalogLd) document.head.appendChild(scriptEl);
    } else if (existingCatalogLd) {
      existingCatalogLd.remove();
    }
  }, [isPrivacyPage, isTermsPage, isAboutPage, isContactPage, isServicesPage, isWordPressPage, isShopifyPage, isCustomWebPage, isProjectsPage, projectDetailSlug, isAdminPage, catalogService, isUnknownServiceRoute, isSubPage, pathname]);

  if (isAdminPage) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-[14px] text-[#626262]">
            Loading Admin Console...
          </div>
        }
      >
        <AdminApp onNavigatePublic={(target) => navigateTo(target)} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col antialiased selection:bg-[#FF4D0A] selection:text-white relative overflow-x-clip">
      {/* Sticky Premium Header */}
      <Header isSubPage={isSubPage} currentPath={pathname} />

      {/* Main Content */}
      <main className="flex-1">
        {isPrivacyPage ? (
          <>
            <PrivacyPolicyPage />
            <Footer />
          </>
        ) : isTermsPage ? (
          <>
            <TermsConditionsPage />
            <Footer />
          </>
        ) : isAboutPage ? (
          <>
            <AboutUsPage />
            <Footer />
          </>
        ) : isContactPage ? (
          <>
            <ContactPage />
            <Footer />
          </>
        ) : isServicesPage ? (
          <>
            <ServicesPage />
            <Footer />
          </>
        ) : isWordPressPage ? (
          <>
            <WordPressDevelopmentPage />
            <Footer />
          </>
        ) : isShopifyPage ? (
          <>
            <ShopifyDevelopmentPage />
            <Footer />
          </>
        ) : isCustomWebPage ? (
          <>
            <CustomWebDevelopmentPage />
            <Footer />
          </>
        ) : isProjectsPage ? (
          <>
            <Suspense
              fallback={
                <div className="min-h-[65vh] bg-[#FAF9F6] pt-36 pb-20 px-4 sm:px-6 lg:px-8">
                  <div className="max-w-4xl mx-auto text-[#626262] text-[15px]">Loading Projects...</div>
                </div>
              }
            >
              <ProjectsPage />
            </Suspense>
            <Footer />
          </>
        ) : projectDetailSlug ? (
          <>
            <Suspense
              fallback={
                <div className="min-h-[65vh] bg-[#FAF9F6] pt-36 pb-20 px-4 sm:px-6 lg:px-8">
                  <div className="max-w-4xl mx-auto text-[#626262] text-[15px]">Loading Project...</div>
                </div>
              }
            >
              <ProjectDetailPage slug={projectDetailSlug} />
            </Suspense>
            <Footer />
          </>
        ) : catalogService ? (
          <>
            <Suspense
              fallback={
                <div className="min-h-[65vh] bg-[#FAF9F6] pt-36 pb-20 px-4 sm:px-6 lg:px-8">
                  <div className="max-w-4xl mx-auto text-[#626262] text-[15px]">
                    Loading {catalogService.title}...
                  </div>
                </div>
              }
            >
              <ServiceCatalogPage route={pathname} />
            </Suspense>
            <Footer />
          </>
        ) : isUnknownServiceRoute ? (
          <>
            <section className="pt-36 pb-24 bg-[#FAF9F6] px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
                  404 — SERVICE NOT FOUND
                </p>
                <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#171717] mb-4">
                  Requested Service Page Not Found
                </h1>
                <p className="text-[15.5px] text-[#626262] mb-8">
                  The URL you entered does not match a published Optimizers Global service page. Explore our full catalog below.
                </p>
                <a
                  href={SERVICES_ROUTE}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(SERVICES_ROUTE);
                  }}
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold transition-colors"
                >
                  View All Services
                </a>
              </div>
            </section>
            <Footer />
          </>
        ) : (
          <>
            <Hero />
            <ConsultationSection />
            <ExpertiseSection />
            <ServicesSection />
            <WebsiteDevelopmentSection />
            <ProcessSection />
            <GlobalCoverageSection />
            <IndustriesSection />
            <PortfolioSection />
            {/* <DiagonalCaseStudiesSection /> */}
            <HangingInsightsSection />
            <TrustedClientsSection />
            <TechnologyEcosystemSection />
            <FAQSection />
            <FinalCTASection />
            <Footer />
          </>
        )}
      </main>
    </div>
  );
}
