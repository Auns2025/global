/**
 * Lightweight route manifest for all 67 newly published individual service pages.
 * The 3 existing standalone pages (/services/wordpress-development, /services/shopify-development,
 * /services/custom-web-development) are preserved untouched and handled directly in App.jsx.
 *
 * Consolidated canonical entries (reusing existing canonical routes to avoid keyword cannibalization):
 * - Category 08 "LinkedIn Ads" -> /services/linkedin-ads (Category 03)
 * - Category 09 "E-commerce SEO" -> /services/ecommerce-seo (Category 02)
 */

export const SERVICE_ROUTE_MANIFEST = [
  // CATEGORY 01 — WEB DEVELOPMENT (3 new + 3 preserved)
  {
    route: '/services/ui-ux-design',
    title: 'UI/UX Design & Redesign',
    categoryId: 'web-development',
    categoryTitle: 'Web Development',
    designFamily: 'technical',
    chunkKey: 'webExtra',
    primaryKeyword: 'UI/UX Design & Redesign Services',
    seoTitle: 'UI/UX Design & Redesign Services | Optimizers Global',
    metaDescription:
      'User-centered UI/UX design and website redesign services by Optimizers Global. Improve usability, information architecture, accessibility and conversion clarity.',
  },

  // CATEGORY 02 — SEO & AI SEARCH (9)
  {
    route: '/services/technical-seo',
    title: 'Technical SEO',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'technical',
    chunkKey: 'seo',
    primaryKeyword: 'Technical SEO Services',
    seoTitle: 'Technical SEO Services | Optimizers Global',
    metaDescription:
      'Technical SEO audits and implementation by Optimizers Global. Strengthen crawlability, indexing, site architecture, structured data and page performance.',
  },
  {
    route: '/services/on-page-seo',
    title: 'On-Page SEO',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'content',
    chunkKey: 'seo',
    primaryKeyword: 'On-Page SEO Services',
    seoTitle: 'On-Page SEO Services | Optimizers Global',
    metaDescription:
      'On-page SEO optimization by Optimizers Global. Align headings, metadata, internal linking and page content with real search intent.',
  },
  {
    route: '/services/off-page-seo',
    title: 'Off-Page SEO',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'content',
    chunkKey: 'seo',
    primaryKeyword: 'Off-Page SEO Services',
    seoTitle: 'Off-Page SEO Services | Optimizers Global',
    metaDescription:
      'Ethical off-page SEO and digital authority building by Optimizers Global. Strengthen brand mentions, citations and credible referral signals.',
  },
  {
    route: '/services/international-seo',
    title: 'International SEO',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'content',
    chunkKey: 'seo',
    primaryKeyword: 'International SEO Services',
    seoTitle: 'International SEO Services | Optimizers Global',
    metaDescription:
      'Multi-region and multilingual International SEO by Optimizers Global. Structure hreflang, regional URLs and localized search intent across markets.',
  },
  {
    route: '/services/local-seo',
    title: 'Local SEO & Google Business Profile',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'content',
    chunkKey: 'seo',
    primaryKeyword: 'Local SEO Services',
    seoTitle: 'Local SEO & Google Business Profile Services | Optimizers Global',
    metaDescription:
      'Local SEO and Google Business Profile optimization by Optimizers Global. Help nearby customers find accurate business details, locations and services.',
  },
  {
    route: '/services/ecommerce-seo',
    title: 'E-commerce SEO',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'growth',
    chunkKey: 'seo',
    primaryKeyword: 'E-commerce SEO Services',
    seoTitle: 'E-commerce SEO Services | Optimizers Global',
    metaDescription:
      'E-commerce SEO for Shopify, WooCommerce and custom stores by Optimizers Global. Optimize category architecture, product pages, schema and crawl efficiency.',
  },
  {
    route: '/services/keyword-research',
    title: 'Keyword Research',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'content',
    chunkKey: 'seo',
    primaryKeyword: 'SEO Keyword Research Services',
    seoTitle: 'Keyword Research & Search Intent Mapping | Optimizers Global',
    metaDescription:
      'Search-intent keyword research by Optimizers Global. Identify commercial, informational and regional opportunities to guide content and site architecture.',
  },
  {
    route: '/services/semantic-content-writing',
    title: 'Semantic Content Strategy',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'content',
    chunkKey: 'seo',
    primaryKeyword: 'Semantic Content Strategy Services',
    seoTitle: 'Semantic Content Strategy & Topic Clusters | Optimizers Global',
    metaDescription:
      'Semantic content strategy and topic cluster planning by Optimizers Global. Build structured, entity-clear content ecosystems that serve searchers.',
  },
  {
    route: '/services/ai-search-optimization',
    title: 'AI Search Optimization (AEO / GEO / LLM SEO)',
    categoryId: 'seo-ai-search',
    categoryTitle: 'SEO & AI Search',
    designFamily: 'technical',
    chunkKey: 'seo',
    primaryKeyword: 'AI Search Optimization Services',
    seoTitle: 'AI Search Optimization (AEO & GEO) | Optimizers Global',
    metaDescription:
      'Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) by Optimizers Global. Structure clear entities, direct answers and crawlable facts.',
  },

  // CATEGORY 03 — PAID ADVERTISING (10)
  {
    route: '/services/google-ads',
    title: 'Google Ads Management',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'Google Ads Management Services',
    seoTitle: 'Google Ads Management Services | Optimizers Global',
    metaDescription:
      'Full-funnel Google Ads management by Optimizers Global. Campaign architecture, keyword targeting, conversion tracking and disciplined bid optimization.',
  },
  {
    route: '/services/google-search-ads',
    title: 'Google Search Advertising',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'Google Search Advertising Services',
    seoTitle: 'Google Search Advertising Services | Optimizers Global',
    metaDescription:
      'High-intent Google Search Ads campaigns by Optimizers Global. Capture active buyer demand with structured ad groups, negative keywords and ad copy testing.',
  },
  {
    route: '/services/performance-max',
    title: 'Performance Max Campaigns',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'Performance Max Campaign Management',
    seoTitle: 'Performance Max Campaign Management | Optimizers Global',
    metaDescription:
      'Structured Performance Max campaign management by Optimizers Global. Asset group segmentation, audience signals, product feeds and conversion tracking.',
  },
  {
    route: '/services/youtube-ads',
    title: 'YouTube Advertising',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'YouTube Advertising Services',
    seoTitle: 'YouTube Advertising Dubai, UAE | Optimizers Global',
    metaDescription:
      'Reach relevant audiences with YouTube advertising in Dubai. Optimizers Global provides video campaign strategy, targeting, creative planning and optimization.',
  },
  {
    route: '/services/meta-ads',
    title: 'Meta Ads Management',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'Meta Ads Management Services',
    seoTitle: 'Meta Ads Management Dubai, UAE | Optimizers Global',
    metaDescription:
      'Professional Meta Ads management in Dubai, combining Facebook and Instagram campaigns, creative testing, audience targeting and conversion optimization.',
  },
  {
    route: '/services/facebook-ads',
    title: 'Facebook Advertising',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'Facebook Advertising Services',
    seoTitle: 'Facebook Advertising Dubai, UAE | Optimizers Global',
    metaDescription:
      'Generate business opportunities with Facebook advertising in Dubai, including campaign management, lead generation, creative testing and retargeting.',
  },
  {
    route: '/services/instagram-ads',
    title: 'Instagram Advertising',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'Instagram Advertising Services',
    seoTitle: 'Instagram Advertising Dubai, UAE | Optimizers Global',
    metaDescription:
      'Premium Instagram advertising in Dubai with creative strategy, Reels and Stories campaigns, audience targeting and conversion-focused optimization.',
  },
  {
    route: '/services/tiktok-ads',
    title: 'TikTok Ads Management',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'TikTok Ads Management Services',
    seoTitle: 'TikTok Ads Management Dubai, UAE | Optimizers Global',
    metaDescription:
      'Grow brand visibility with TikTok advertising in Dubai, combining short-form creative strategy, audience targeting, campaign testing and optimization.',
  },
  {
    route: '/services/linkedin-ads',
    title: 'LinkedIn Advertising',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'LinkedIn Advertising Services',
    seoTitle: 'LinkedIn Advertising Dubai, UAE | Optimizers Global',
    metaDescription:
      'Reach relevant business professionals with LinkedIn advertising in Dubai, including B2B campaign strategy, audience targeting and lead generation.',
  },
  {
    route: '/services/conversion-rate-optimization',
    title: 'Conversion Rate Optimization',
    categoryId: 'paid-advertising',
    categoryTitle: 'Paid Advertising',
    designFamily: 'performance',
    chunkKey: 'paid',
    primaryKeyword: 'Conversion Rate Optimization Services',
    seoTitle: 'Conversion Rate Optimization Dubai | Optimizers Global',
    metaDescription:
      'Improve website experiences with conversion rate optimization in Dubai, including UX analysis, customer journey improvements, A/B testing and measurement.',
  },

  // CATEGORY 04 — SOCIAL MEDIA MARKETING (8)
  {
    route: '/services/facebook-marketing',
    title: 'Facebook Marketing',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'Facebook Marketing Services in Dubai',
    seoTitle: 'Facebook Marketing Dubai, UAE | Optimizers Global',
    metaDescription:
      'Build your brand with Facebook marketing services in Dubai, including content strategy, business page management, organic growth and audience engagement.',
  },
  {
    route: '/services/instagram-marketing',
    title: 'Instagram Marketing',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'Instagram Marketing Services',
    seoTitle: 'Instagram Marketing Dubai, UAE | Optimizers Global',
    metaDescription:
      'Grow your brand with Instagram marketing in Dubai, including premium content creation, Reels, Stories, profile optimization and audience engagement.',
  },
  {
    route: '/services/tiktok-marketing',
    title: 'TikTok Marketing',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'TikTok Marketing Services',
    seoTitle: 'TikTok Marketing Dubai, UAE | Optimizers Global',
    metaDescription:
      'Build your brand on TikTok with organic marketing, short-form content creation, creative storytelling and strategic audience engagement in Dubai.',
  },
  {
    route: '/services/youtube-marketing',
    title: 'YouTube Marketing',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'YouTube Marketing Services',
    seoTitle: 'YouTube Marketing Dubai, UAE | Optimizers Global',
    metaDescription:
      'Grow your YouTube presence with channel management, video content strategy, YouTube SEO, thumbnail optimization and audience engagement in Dubai.',
  },
  {
    route: '/services/linkedin-marketing',
    title: 'LinkedIn Marketing',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'LinkedIn Marketing Services',
    seoTitle: 'LinkedIn Marketing Dubai, UAE | Optimizers Global',
    metaDescription:
      'Build professional authority with LinkedIn marketing in Dubai, including company page management, thought leadership, B2B content and engagement.',
  },
  {
    route: '/services/snapchat-marketing',
    title: 'Snapchat Marketing',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'Snapchat Marketing Services',
    seoTitle: 'Snapchat Marketing Dubai, UAE | Optimizers Global',
    metaDescription:
      'Connect with audiences through Snapchat marketing in Dubai, including vertical content, Stories, public profile management and brand storytelling.',
  },
  {
    route: '/services/social-media-management',
    title: 'Social Media Management',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'Social Media Management Services',
    seoTitle: 'Social Media Management Dubai, UAE | Optimizers Global',
    metaDescription:
      'Professional social media management in Dubai, including content planning, creative production, publishing, audience engagement and performance reporting.',
  },
  {
    route: '/services/community-management',
    title: 'Community Management',
    categoryId: 'social-media-marketing',
    categoryTitle: 'Social Media Marketing',
    designFamily: 'content',
    chunkKey: 'social',
    primaryKeyword: 'Social Media Community Management Services',
    seoTitle: 'Community Management Dubai, UAE | Optimizers Global',
    metaDescription:
      'Strengthen customer relationships with community management in Dubai, including social media engagement, comment moderation and conversation management.',
  },

  // CATEGORY 05 — BRANDING & CREATIVE (6)
  {
    route: '/services/brand-identity',
    title: 'Brand Identity Design',
    categoryId: 'branding-creative',
    categoryTitle: 'Branding & Creative',
    designFamily: 'brand',
    chunkKey: 'branding',
    primaryKeyword: 'Brand Identity Design Services',
    seoTitle: 'Brand Identity Design Services | Optimizers Global',
    metaDescription:
      'Comprehensive brand identity design by Optimizers Global. Visual systems, typography, color architecture and brand guidelines built for consistency.',
  },
  {
    route: '/services/logo-design',
    title: 'Logo Design',
    categoryId: 'branding-creative',
    categoryTitle: 'Branding & Creative',
    designFamily: 'brand',
    chunkKey: 'branding',
    primaryKeyword: 'Custom Logo Design Services',
    seoTitle: 'Custom Logo Design Services | Optimizers Global',
    metaDescription:
      'Custom logo design by Optimizers Global. Distinctive, scalable brand marks crafted with clear proportions and production-ready vector deliverables.',
  },
  {
    route: '/services/business-branding',
    title: 'Business Branding',
    categoryId: 'branding-creative',
    categoryTitle: 'Branding & Creative',
    designFamily: 'brand',
    chunkKey: 'branding',
    primaryKeyword: 'Business Branding Services',
    seoTitle: 'Business Branding & Positioning Services | Optimizers Global',
    metaDescription:
      'Strategic business branding by Optimizers Global. Align visual presentation, brand voice and collateral across digital and print touchpoints.',
  },
  {
    route: '/services/graphic-design',
    title: 'Graphic Design',
    categoryId: 'branding-creative',
    categoryTitle: 'Branding & Creative',
    designFamily: 'brand',
    chunkKey: 'branding',
    primaryKeyword: 'Professional Graphic Design Services',
    seoTitle: 'Professional Graphic Design Services | Optimizers Global',
    metaDescription:
      'Professional graphic design for digital and print collateral by Optimizers Global. Presentations, brochures, digital assets and marketing visuals.',
  },
  {
    route: '/services/social-media-design',
    title: 'Social Media Creative Design',
    categoryId: 'branding-creative',
    categoryTitle: 'Branding & Creative',
    designFamily: 'brand',
    chunkKey: 'branding',
    primaryKeyword: 'Social Media Creative Design Services',
    seoTitle: 'Social Media Creative Design Services | Optimizers Global',
    metaDescription:
      'On-brand social media creative design by Optimizers Global. Carousels, Stories, templates and visual campaigns built for clarity and recognition.',
  },
  {
    route: '/services/campaign-creative-design',
    title: 'Campaign Creative Design',
    categoryId: 'branding-creative',
    categoryTitle: 'Branding & Creative',
    designFamily: 'brand',
    chunkKey: 'branding',
    primaryKeyword: 'Campaign Creative Design Services',
    seoTitle: 'Campaign Creative Design Services | Optimizers Global',
    metaDescription:
      'Performance-ready ad and campaign creative design by Optimizers Global. Static, carousel and modular creative assets built for paid media testing.',
  },

  // CATEGORY 06 — WHATSAPP & AUTOMATION (7)
  {
    route: '/services/whatsapp-marketing',
    title: 'WhatsApp Marketing',
    categoryId: 'whatsapp-automation',
    categoryTitle: 'WhatsApp & Automation',
    designFamily: 'growth',
    chunkKey: 'automation',
    primaryKeyword: 'WhatsApp Marketing Services',
    seoTitle: 'WhatsApp Marketing Services | Optimizers Global',
    metaDescription:
      'Opt-in WhatsApp Business marketing by Optimizers Global. Structured customer communication, broadcast workflows and compliant lead engagement.',
  },
  {
    route: '/services/click-to-whatsapp-ads',
    title: 'Click-to-WhatsApp Advertising',
    categoryId: 'whatsapp-automation',
    categoryTitle: 'WhatsApp & Automation',
    designFamily: 'performance',
    chunkKey: 'automation',
    primaryKeyword: 'Click-to-WhatsApp Advertising Services',
    seoTitle: 'Click-to-WhatsApp Advertising Services | Optimizers Global',
    metaDescription:
      'Click-to-WhatsApp Meta Ads campaigns by Optimizers Global. Connect paid social demand directly with structured WhatsApp inquiry conversations.',
  },
  {
    route: '/services/whatsapp-automation',
    title: 'WhatsApp Automation',
    categoryId: 'whatsapp-automation',
    categoryTitle: 'WhatsApp & Automation',
    designFamily: 'technical',
    chunkKey: 'automation',
    primaryKeyword: 'WhatsApp Automation Services',
    seoTitle: 'WhatsApp Business Automation Services | Optimizers Global',
    metaDescription:
      'Policy-compliant WhatsApp Business API automation by Optimizers Global. Streamline intake routing, instant acknowledgments and CRM handoffs.',
  },
  {
    route: '/services/whatsapp-chatbots',
    title: 'WhatsApp Chatbots',
    categoryId: 'whatsapp-automation',
    categoryTitle: 'WhatsApp & Automation',
    designFamily: 'technical',
    chunkKey: 'automation',
    primaryKeyword: 'WhatsApp Chatbot Development Services',
    seoTitle: 'WhatsApp Chatbot Development | Optimizers Global',
    metaDescription:
      'Structured WhatsApp chatbot workflows by Optimizers Global. Guide opt-in inquiries, qualify service needs and route conversations to your team.',
  },
  {
    route: '/services/automated-follow-ups',
    title: 'Automated Lead Follow-ups',
    categoryId: 'whatsapp-automation',
    categoryTitle: 'WhatsApp & Automation',
    designFamily: 'growth',
    chunkKey: 'automation',
    primaryKeyword: 'Automated Lead Follow-up Systems',
    seoTitle: 'Automated Lead Follow-Up Systems | Optimizers Global',
    metaDescription:
      'Timely, permission-based automated lead follow-ups by Optimizers Global. Reduce response delays across WhatsApp, email and CRM pipelines.',
  },
  {
    route: '/services/crm-lead-nurturing',
    title: 'CRM & Lead Nurturing Integration',
    categoryId: 'whatsapp-automation',
    categoryTitle: 'WhatsApp & Automation',
    designFamily: 'technical',
    chunkKey: 'automation',
    primaryKeyword: 'CRM & Lead Nurturing Integration Services',
    seoTitle: 'CRM & Lead Nurturing Integration | Optimizers Global',
    metaDescription:
      'Connect forms, ads, WhatsApp and CRM pipelines with Optimizers Global. Structured lead tagging, stage routing and follow-up visibility.',
  },
  {
    route: '/services/marketing-automation',
    title: 'Marketing Automation',
    categoryId: 'whatsapp-automation',
    categoryTitle: 'WhatsApp & Automation',
    designFamily: 'technical',
    chunkKey: 'automation',
    primaryKeyword: 'Marketing Automation Services',
    seoTitle: 'Marketing Automation Services | Optimizers Global',
    metaDescription:
      'End-to-end marketing automation architecture by Optimizers Global. Connect customer triggers, lifecycle messaging and CRM data cleanly.',
  },

  // CATEGORY 07 — CONTENT & VIDEO (8)
  {
    route: '/services/content-marketing',
    title: 'Content Marketing',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'Content Marketing Services',
    seoTitle: 'Content Marketing Services | Optimizers Global',
    metaDescription:
      'Strategic content marketing by Optimizers Global. Editorial planning, educational guides and authority assets built for search and buyer trust.',
  },
  {
    route: '/services/seo-content-writing',
    title: 'SEO Content Writing',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'SEO Content Writing Services',
    seoTitle: 'SEO Content Writing Services | Optimizers Global',
    metaDescription:
      'Search-intent-driven SEO content writing by Optimizers Global. Clear, accurate articles and landing copy structured for readers and crawlers.',
  },
  {
    route: '/services/website-copywriting',
    title: 'Website Copywriting',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'Website Copywriting Services',
    seoTitle: 'Website Copywriting Services | Optimizers Global',
    metaDescription:
      'Conversion-focused website copywriting by Optimizers Global. Clear value propositions, service messaging and structured page copy.',
  },
  {
    route: '/services/social-media-content',
    title: 'Social Media Content Creation',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'Social Media Content Creation Services',
    seoTitle: 'Social Media Content Creation | Optimizers Global',
    metaDescription:
      'Platform-tailored social media content creation by Optimizers Global. Captions, visual concepts, carousels and short-form storytelling.',
  },
  {
    route: '/services/video-production',
    title: 'Video Production',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'Commercial Video Production Services',
    seoTitle: 'Video Production Services | Optimizers Global',
    metaDescription:
      'Brand and marketing video production by Optimizers Global. Concept development, scripting, direction and multi-format campaign delivery.',
  },
  {
    route: '/services/reels-production',
    title: 'Short-Form Reels Production',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'Short-Form Reels Production Services',
    seoTitle: 'Short-Form Reels & Vertical Video Production | Optimizers Global',
    metaDescription:
      'Vertical short-form video and Reels production by Optimizers Global. Built for Instagram Reels, TikTok and YouTube Shorts engagement.',
  },
  {
    route: '/services/video-editing',
    title: 'Video Editing',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'Professional Video Editing Services',
    seoTitle: 'Video Editing & Post-Production Services | Optimizers Global',
    metaDescription:
      'Clean, retention-paced video editing by Optimizers Global. Motion graphics, captions, sound balance and aspect-ratio adaptations.',
  },
  {
    route: '/services/script-writing',
    title: 'Marketing Script Writing',
    categoryId: 'content-video',
    categoryTitle: 'Content & Video',
    designFamily: 'content',
    chunkKey: 'contentVideo',
    primaryKeyword: 'Marketing Script Writing Services',
    seoTitle: 'Marketing & Video Script Writing Services | Optimizers Global',
    metaDescription:
      'Structured video and ad script writing by Optimizers Global. Clear hooks, narrative pacing and persuasive calls to action.',
  },

  // CATEGORY 08 — LEAD GENERATION & B2B (5 new + LinkedIn Ads consolidated)
  {
    route: '/services/lead-generation',
    title: 'Lead Generation Services',
    categoryId: 'lead-generation-b2b',
    categoryTitle: 'Lead Generation & B2B',
    designFamily: 'growth',
    chunkKey: 'leadGen',
    primaryKeyword: 'Lead Generation Services',
    seoTitle: 'Lead Generation Services | Optimizers Global',
    metaDescription:
      'Structured lead generation systems by Optimizers Global. Combine targeted acquisition, high-clarity landing pages and qualified follow-up workflows.',
  },
  {
    route: '/services/b2b-lead-generation',
    title: 'B2B Lead Generation',
    categoryId: 'lead-generation-b2b',
    categoryTitle: 'Lead Generation & B2B',
    designFamily: 'growth',
    chunkKey: 'leadGen',
    primaryKeyword: 'B2B Lead Generation Services',
    seoTitle: 'B2B Lead Generation Services | Optimizers Global',
    metaDescription:
      'B2B demand and lead generation by Optimizers Global. Reach business decision-makers with account-focused messaging and consultation funnels.',
  },
  {
    route: '/services/linkedin-b2b-marketing',
    title: 'LinkedIn B2B Marketing',
    categoryId: 'lead-generation-b2b',
    categoryTitle: 'Lead Generation & B2B',
    designFamily: 'growth',
    chunkKey: 'leadGen',
    primaryKeyword: 'LinkedIn B2B Marketing Services',
    seoTitle: 'LinkedIn B2B Marketing Services | Optimizers Global',
    metaDescription:
      'Integrated LinkedIn B2B marketing by Optimizers Global. Combine executive positioning, targeted outreach alignment and B2B pipeline capture.',
  },
  {
    route: '/services/lead-capture-landing-pages',
    title: 'Lead Capture Landing Pages',
    categoryId: 'lead-generation-b2b',
    categoryTitle: 'Lead Generation & B2B',
    designFamily: 'growth',
    chunkKey: 'leadGen',
    primaryKeyword: 'Lead Capture Landing Page Services',
    seoTitle: 'Lead Capture Landing Pages | Optimizers Global',
    metaDescription:
      'Purpose-built lead capture landing pages by Optimizers Global. Clear value framing, low-friction forms and conversion event tracking.',
  },
  {
    route: '/services/lead-funnel-strategy',
    title: 'Lead Funnel Strategy',
    categoryId: 'lead-generation-b2b',
    categoryTitle: 'Lead Generation & B2B',
    designFamily: 'growth',
    chunkKey: 'leadGen',
    primaryKeyword: 'Lead Funnel Strategy Services',
    seoTitle: 'Lead Funnel Strategy & Architecture | Optimizers Global',
    metaDescription:
      'End-to-end lead funnel strategy by Optimizers Global. Map traffic sources, qualification steps, nurture sequences and sales handoff.',
  },

  // CATEGORY 09 — E-COMMERCE MARKETING (5 new + E-commerce SEO consolidated)
  {
    route: '/services/shopify-marketing',
    title: 'Shopify Marketing',
    categoryId: 'ecommerce-marketing',
    categoryTitle: 'E-commerce Marketing',
    designFamily: 'growth',
    chunkKey: 'ecommerce',
    primaryKeyword: 'Shopify Marketing Services',
    seoTitle: 'Shopify Marketing Services | Optimizers Global',
    metaDescription:
      'Shopify customer acquisition and retention marketing by Optimizers Global. Grow store traffic, product discovery and repeat purchase workflows.',
  },
  {
    route: '/services/ecommerce-marketing',
    title: 'E-commerce Marketing',
    categoryId: 'ecommerce-marketing',
    categoryTitle: 'E-commerce Marketing',
    designFamily: 'growth',
    chunkKey: 'ecommerce',
    primaryKeyword: 'E-commerce Marketing Services',
    seoTitle: 'E-commerce Marketing Services | Optimizers Global',
    metaDescription:
      'Full-funnel e-commerce marketing by Optimizers Global. Connect Shopping Ads, catalog campaigns, SEO and lifecycle email for online stores.',
  },
  {
    route: '/services/google-shopping-ads',
    title: 'Google Shopping Campaigns',
    categoryId: 'ecommerce-marketing',
    categoryTitle: 'E-commerce Marketing',
    designFamily: 'performance',
    chunkKey: 'ecommerce',
    primaryKeyword: 'Google Shopping Campaign Management',
    seoTitle: 'Google Shopping Campaign Management | Optimizers Global',
    metaDescription:
      'Google Shopping and Merchant Center feed optimization by Optimizers Global. Structure product groups and bidding around catalog margins.',
  },
  {
    route: '/services/meta-catalog-ads',
    title: 'Meta Catalog Advertising',
    categoryId: 'ecommerce-marketing',
    categoryTitle: 'E-commerce Marketing',
    designFamily: 'performance',
    chunkKey: 'ecommerce',
    primaryKeyword: 'Meta Catalog Advertising Services',
    seoTitle: 'Meta Catalog & Dynamic Product Ads | Optimizers Global',
    metaDescription:
      'Dynamic Meta Catalog Ads by Optimizers Global. Retarget product viewers and prospect new buyers with structured catalog feeds.',
  },
  {
    route: '/services/product-marketing',
    title: 'Product Marketing',
    categoryId: 'ecommerce-marketing',
    categoryTitle: 'E-commerce Marketing',
    designFamily: 'growth',
    chunkKey: 'ecommerce',
    primaryKeyword: 'E-commerce Product Marketing Services',
    seoTitle: 'Product Marketing & Launch Strategy | Optimizers Global',
    metaDescription:
      'Product positioning, launch campaigns and merchandising support by Optimizers Global. Help customers understand product value clearly.',
  },
  {
    route: '/services/ecommerce-conversion-optimization',
    title: 'E-commerce Conversion Optimization',
    categoryId: 'ecommerce-marketing',
    categoryTitle: 'E-commerce Marketing',
    designFamily: 'growth',
    chunkKey: 'ecommerce',
    primaryKeyword: 'E-commerce Conversion Optimization Services',
    seoTitle: 'E-commerce Conversion Rate Optimization | Optimizers Global',
    metaDescription:
      'E-commerce CRO by Optimizers Global. Reduce cart friction, clarify product pages and strengthen checkout completion.',
  },

  // CATEGORY 10 — EMAIL MARKETING (6)
  {
    route: '/services/email-marketing',
    title: 'Email Marketing Strategy',
    categoryId: 'email-marketing',
    categoryTitle: 'Email Marketing',
    designFamily: 'growth',
    chunkKey: 'email',
    primaryKeyword: 'Email Marketing Services',
    seoTitle: 'Email Marketing Strategy Services | Optimizers Global',
    metaDescription:
      'Permission-based email marketing strategy by Optimizers Global. Audience segmentation, lifecycle planning and deliverability fundamentals.',
  },
  {
    route: '/services/email-campaign-management',
    title: 'Email Campaign Management',
    categoryId: 'email-marketing',
    categoryTitle: 'Email Marketing',
    designFamily: 'growth',
    chunkKey: 'email',
    primaryKeyword: 'Email Campaign Management Services',
    seoTitle: 'Email Campaign Management Services | Optimizers Global',
    metaDescription:
      'End-to-end email campaign planning, design, QA and reporting by Optimizers Global. Consistent, permission-based subscriber communication.',
  },
  {
    route: '/services/email-automation',
    title: 'Automated Email Sequences',
    categoryId: 'email-marketing',
    categoryTitle: 'Email Marketing',
    designFamily: 'growth',
    chunkKey: 'email',
    primaryKeyword: 'Automated Email Sequence Services',
    seoTitle: 'Automated Email Sequences & Flows | Optimizers Global',
    metaDescription:
      'Trigger-based email automation by Optimizers Global. Welcome flows, post-purchase journeys and behavior-driven lifecycle communication.',
  },
  {
    route: '/services/newsletter-marketing',
    title: 'Newsletter Marketing',
    categoryId: 'email-marketing',
    categoryTitle: 'Email Marketing',
    designFamily: 'growth',
    chunkKey: 'email',
    primaryKeyword: 'Newsletter Marketing Services',
    seoTitle: 'Newsletter Marketing Services | Optimizers Global',
    metaDescription:
      'Editorial newsletter strategy, copywriting and design by Optimizers Global. Build consistent reader engagement without spammy tactics.',
  },
  {
    route: '/services/lead-nurturing-emails',
    title: 'Lead Nurturing Emails',
    categoryId: 'email-marketing',
    categoryTitle: 'Email Marketing',
    designFamily: 'growth',
    chunkKey: 'email',
    primaryKeyword: 'Lead Nurturing Email Services',
    seoTitle: 'Lead Nurturing Email Sequences | Optimizers Global',
    metaDescription:
      'Educational lead nurturing email workflows by Optimizers Global. Support buyer evaluation from initial inquiry to consultation.',
  },
  {
    route: '/services/abandoned-cart-emails',
    title: 'Abandoned Cart Email Marketing',
    categoryId: 'email-marketing',
    categoryTitle: 'Email Marketing',
    designFamily: 'growth',
    chunkKey: 'email',
    primaryKeyword: 'Abandoned Cart Email Marketing Services',
    seoTitle: 'Abandoned Cart Email Recovery Flows | Optimizers Global',
    metaDescription:
      'Thoughtful abandoned cart recovery sequences by Optimizers Global. Re-engage opted-in shoppers with helpful reminders and clear checkout links.',
  },
];

const MANIFEST_MAP = new Map(SERVICE_ROUTE_MANIFEST.map((item) => [item.route, item]));

export function getServiceManifest(route) {
  return MANIFEST_MAP.get(route) || null;
}
