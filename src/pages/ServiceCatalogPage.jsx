import React, { useEffect, useState } from 'react';
import { getServiceManifest } from '../data/serviceRouteManifest';
import TechnicalEditorialLayout from '../components/services/families/TechnicalEditorialLayout';
import PerformanceMarketingLayout from '../components/services/families/PerformanceMarketingLayout';
import BrandCreativeLayout from '../components/services/families/BrandCreativeLayout';
import ContentSocialLayout from '../components/services/families/ContentSocialLayout';
import BusinessGrowthLayout from '../components/services/families/BusinessGrowthLayout';

const CHUNK_LOADERS = {
  webExtra: () => import('../data/catalog/webExtraServices'),
  seo: () => import('../data/catalog/seoServices'),
  paid: () => import('../data/catalog/paidAdsServices'),
  social: () => import('../data/catalog/socialServices'),
  branding: () => import('../data/catalog/brandingServices'),
  automation: () => import('../data/catalog/automationServices'),
  contentVideo: () => import('../data/catalog/contentVideoServices'),
  leadGen: () => import('../data/catalog/leadGenServices'),
  ecommerce: () => import('../data/catalog/ecommerceServices'),
  email: () => import('../data/catalog/emailServices'),
};

const FAMILY_COMPONENTS = {
  technical: TechnicalEditorialLayout,
  performance: PerformanceMarketingLayout,
  brand: BrandCreativeLayout,
  content: ContentSocialLayout,
  growth: BusinessGrowthLayout,
};

export default function ServiceCatalogPage({ route }) {
  const manifest = getServiceManifest(route);
  const [serviceData, setServiceData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    if (!manifest) return undefined;

    const loader = CHUNK_LOADERS[manifest.chunkKey];
    if (!loader) return undefined;

    loader().then((mod) => {
      if (cancelled) return;
      const map = mod.default || mod.CATALOG_SERVICES;
      const entry = map?.[route] || null;
      setServiceData(entry ? { ...manifest, ...entry } : null);
    });

    return () => {
      cancelled = true;
    };
  }, [manifest, route]);

  if (!manifest) return null;

  if (!serviceData || serviceData.route !== route) {
    return (
      <div className="min-h-[65vh] bg-[#FAF9F6] pt-36 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
            {manifest.categoryTitle}
          </p>
          <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#171717] mb-4">
            {manifest.title}
          </h1>
          <p className="text-[15.5px] text-[#626262]">{manifest.metaDescription}</p>
        </div>
      </div>
    );
  }

  const LayoutComponent = FAMILY_COMPONENTS[manifest.designFamily] || TechnicalEditorialLayout;
  return <LayoutComponent service={serviceData} />;
}
