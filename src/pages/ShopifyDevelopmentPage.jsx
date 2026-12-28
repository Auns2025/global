import React, { useRef } from 'react';
import { useShopifyAnimations } from '../hooks/useShopifyAnimations';
import ShopifyHero from '../components/shopify/ShopifyHero';
import ShopifyShoppingDemo from '../components/shopify/ShopifyShoppingDemo';
import ShopifyServices from '../components/shopify/ShopifyServices';
import ShopifyIndustries from '../components/shopify/ShopifyIndustries';
import ShopifyCommerce from '../components/shopify/ShopifyCommerce';
import ShopifyProcess from '../components/shopify/ShopifyProcess';
import ShopifyWhyUs from '../components/shopify/ShopifyWhyUs';
import ShopifyFAQ from '../components/shopify/ShopifyFAQ';
import ShopifyCTA from '../components/shopify/ShopifyCTA';

export default function ShopifyDevelopmentPage() {
  const pageRef = useRef(null);
  useShopifyAnimations(pageRef);

  return (
    <div ref={pageRef} className="bg-[#FAF9F6] text-[#171717] font-sans select-text">
      <ShopifyHero />
      <ShopifyShoppingDemo />
      <ShopifyServices />
      <ShopifyIndustries />
      <ShopifyCommerce />
      <ShopifyProcess />
      <ShopifyWhyUs />
      <ShopifyFAQ />
      <ShopifyCTA />
    </div>
  );
}
