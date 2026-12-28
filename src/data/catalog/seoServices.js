export const CATALOG_SERVICES = {
  '/services/technical-seo': {
    eyebrow: 'TECHNICAL SEO SERVICES',
    h1: 'The Technical Foundation Behind Better Search Visibility.',
    heroLead:
      'Strong content cannot perform to its potential if search engines struggle to crawl, render, index, and interpret your website.',
    heroDescription:
      'Optimizers Global conducts thorough technical SEO audits and coordinates implementation across site architecture, crawl budgets, XML sitemaps, canonicals, structured data, and Core Web Vitals.',
    heroImage: '/images/services/gallery/service-03-seo.webp',
    heroImageAlt: 'Technical SEO crawlability and site architecture analysis',
    visualLabel: 'Crawl & Index Architecture',
    architectureLayers: [
      { label: 'Crawlability & Robots', detail: 'Robots.txt directives, XML sitemaps, redirect chains & status codes' },
      { label: 'Indexation & Canonicals', detail: 'Duplicate URL resolution, pagination & meta robots hygiene' },
      { label: 'Structured Data & Speed', detail: 'Valid JSON-LD schema, semantic HTML & Core Web Vitals' },
    ],
    definition:
      'Technical SEO optimizes the infrastructure of a website so search engine crawlers can efficiently discover, render, understand, and index its pages without technical barriers or duplication.',
    offerSummary:
      'We deliver prioritized technical audits, schema markup, canonical architecture, migration checklists, and developer-ready fixes.',
    suitableFor:
      'Growing websites, e-commerce catalogs, multi-language platforms, or businesses recovering from redesigns, migrations, or indexing drops.',
    challenges: [
      'Important pages blocked, orphaned, or excluded from search indexes',
      'Duplicate content caused by trailing slashes, parameters, or staging URLs',
      'Broken redirect chains, 404 errors, and slow server/browser rendering',
      'Missing or invalid structured data limiting search clarity',
    ],
    capabilities: [
      { title: 'Full Crawl & Indexation Audit', description: 'Identify status errors, orphan pages, redirect loops, and index bloat.' },
      { title: 'Canonical & URL Architecture', description: 'Establish clean, consistent canonical signals and logical URL hierarchies.' },
      { title: 'XML Sitemaps & Robots Control', description: 'Configure accurate sitemaps and crawl directives for priority pages.' },
      { title: 'Structured Data (JSON-LD)', description: 'Implement accurate Organization, Service, Product, and Breadcrumb schema.' },
      { title: 'Core Web Vitals Alignment', description: 'Coordinate frontend speed, layout stability, and mobile usability.' },
      { title: 'Site Migration Support', description: 'Redirect mapping and staging-to-live verification to protect search equity.' },
    ],
    process: [
      { title: 'Technical Discovery & Crawl', description: 'Inspect Search Console data, sitemaps, server responses, and rendered DOM.' },
      { title: 'Prioritized Fix Roadmap', description: 'Separate critical indexation blockers from secondary enhancements.' },
      { title: 'Implementation & Schema', description: 'Apply or guide developers through clean HTML, canonical, and JSON-LD fixes.' },
      { title: 'Post-Deploy Verification', description: 'Re-crawl updated templates and monitor indexation stability.' },
    ],
    differentiation:
      'Unlike On-Page SEO (which refines copy, headings, and keyword relevance on individual pages), Technical SEO governs site-wide crawling, rendering, canonicals, speed, and structured data.',
    pricingFactors: [
      'Website size (number of templates and indexed URLs)',
      'Platform stack (WordPress, Shopify, React SPA, or custom backend)',
      'Whether we only audit or also implement code-level fixes',
      'International hreflang or migration complexity',
    ],
    faqs: [
      { q: 'Do you implement technical fixes or only send a PDF audit?', a: 'Depending on your stack and access, we can either implement fixes directly or provide clear developer specifications and verify the rollout.' },
      { q: 'Can you help with React or JavaScript-heavy websites?', a: 'Yes. We evaluate client-side vs. server-side rendering, metadata injection, and crawler visibility.' },
      { q: 'Do you guarantee top rankings after technical fixes?', a: 'No. Technical SEO removes barriers and strengthens eligibility, while rankings also depend on content relevance, competition, and authority.' },
      { q: 'When is the best time for a technical SEO review?', a: 'Before a website redesign or migration, when launching new site sections, or when organic impressions stall unexpectedly.' },
    ],
    related: [
      { title: 'On-Page SEO', description: 'Optimize page headings, copy, and internal links.', href: '/services/on-page-seo' },
      { title: 'International SEO', description: 'Structure multi-region and multilingual sites cleanly.', href: '/services/international-seo' },
      { title: 'AI Search Optimization', description: 'Strengthen entity clarity for AI discovery.', href: '/services/ai-search-optimization' },
    ],
  },

  '/services/on-page-seo': {
    eyebrow: 'ON-PAGE SEO SERVICES',
    h1: 'Every Page Structured Around Clear Search Intent.',
    heroLead:
      'Even technically sound websites underperform when page titles, headings, copy, and internal links fail to match what searchers actually look for.',
    heroDescription:
      'Optimizers Global refines on-page elements—title tags, meta descriptions, heading hierarchy, semantic copy, image alt text, and internal link pathways—so users and search engines immediately grasp each page’s value.',
    heroImage: '/images/services/gallery/service-03-seo.webp',
    heroImageAlt: 'On-page SEO content hierarchy and internal linking strategy',
    visualLabel: 'On-Page Relevance Matrix',
    contentFormats: [
      { label: 'Title, Meta & H1 Alignment', detail: 'Clear search-intent framing without keyword stuffing' },
      { label: 'Heading & Content Depth', detail: 'Logical H2/H3 structure answering real buyer questions' },
      { label: 'Internal Linking Pathways', detail: 'Contextual anchor links connecting related service & topic pages' },
    ],
    definition:
      'On-page SEO is the practice of optimizing the visible content and HTML source signals of individual web pages to improve relevance, clarity, and click-through appeal for target search queries.',
    offerSummary:
      'We audit priority landing pages, map target keywords cleanly to avoid cannibalization, rewrite metadata and headings, and build contextual internal links.',
    suitableFor:
      'Businesses with existing service pages or blog content that receive impressions without strong click-through or competitive relevance.',
    challenges: [
      'Multiple pages competing for the same keyword (cannibalization)',
      'Generic page titles and missing or duplicate meta descriptions',
      'Thin service pages that do not answer buyer questions thoroughly',
      'Weak internal linking leaving important commercial pages isolated',
    ],
    capabilities: [
      { title: 'Page-to-Keyword Mapping', description: 'Assign distinct primary and secondary search topics to each URL.' },
      { title: 'Metadata & Snippet Crafting', description: 'Write accurate, compelling SEO titles and meta descriptions.' },
      { title: 'Heading & Copy Restructuring', description: 'Organize H1, H2, and H3 hierarchy for scannability and semantic clarity.' },
      { title: 'Internal Linking Architecture', description: 'Connect supporting articles and related services with descriptive anchors.' },
      { title: 'Media & Alt Text Hygiene', description: 'Ensure descriptive alt attributes and clean image context.' },
      { title: 'Content Gap Updates', description: 'Expand thin sections with practical answers and clear definitions.' },
    ],
    process: [
      { title: 'Page & Query Audit', description: 'Review current rankings, impressions, and competing page structures.' },
      { title: 'Intent & Mapping Plan', description: 'Define target intent and eliminate overlap across URLs.' },
      { title: 'On-Page Optimization', description: 'Update metadata, headings, copy clarity, and internal links.' },
      { title: 'Review & Iteration', description: 'Monitor click-through and query alignment over subsequent weeks.' },
    ],
    differentiation:
      'On-Page SEO focuses on content relevance and HTML structure within individual pages, whereas Technical SEO handles site-wide crawling/indexing and Off-Page SEO builds external authority.',
    pricingFactors: [
      'Number of priority commercial and editorial pages in scope',
      'Whether existing copy needs light tuning or full rewriting',
      'CMS implementation vs. recommendation-only delivery',
    ],
    faqs: [
      { q: 'Will on-page SEO make our pages sound robotic?', a: 'No. We write for human clarity first while organizing headings and terms naturally for search engines.' },
      { q: 'How is On-Page SEO different from SEO Content Writing?', a: 'On-Page SEO optimizes existing page elements, metadata, and internal links; SEO Content Writing creates full new articles or landing copy.' },
      { q: 'Can you fix keyword cannibalization?', a: 'Yes. We map distinct intents per page and recommend consolidation or canonicals where pages overlap.' },
      { q: 'Do you update WordPress and Shopify pages directly?', a: 'Yes, or we can supply structured optimization briefs for your team.' },
    ],
    related: [
      { title: 'Technical SEO', description: 'Ensure crawlability and schema support your on-page work.', href: '/services/technical-seo' },
      { title: 'Keyword Research', description: 'Identify high-intent commercial and informational queries.', href: '/services/keyword-research' },
      { title: 'SEO Content Writing', description: 'Publish new intent-driven pages and guides.', href: '/services/seo-content-writing' },
      { title: 'AI Search Optimization', description: 'Structure direct answers for LLM discovery.', href: '/services/ai-search-optimization' },
    ],
  },

  '/services/off-page-seo': {
    eyebrow: 'OFF-PAGE SEO SERVICES',
    h1: 'Credible External Authority Built Without Shortcuts.',
    heroLead:
      'Search engines evaluate more than what you say about yourself—they look at credible mentions, citations, and references across the web.',
    heroDescription:
      'Optimizers Global supports sustainable off-page SEO through digital PR alignment, citation consistency, linkable asset strategy, and competitor authority gap analysis—strictly avoiding spam networks.',
    heroImage: '/images/services/gallery/service-01-strategy.webp',
    heroImageAlt: 'Off-page SEO authority and brand mention strategy',
    visualLabel: 'Authority & Citation Signals',
    contentFormats: [
      { label: 'Backlink Profile Audit', detail: 'Assess referring domains, anchor balance & toxic link risk' },
      { label: 'Linkable Content Assets', detail: 'Create original guides & resources worthy of natural citation' },
      { label: 'Brand Mentions & Citations', detail: 'Consistent industry directories & credible PR outreach' },
    ],
    definition:
      'Off-page SEO encompasses activities outside your own website that build brand credibility, relevant citations, and authoritative backlinks from trustworthy external publications.',
    offerSummary:
      'We audit existing link profiles, design link-worthy content assets, clean up business citations, and coordinate ethical outreach.',
    suitableFor:
      'Established businesses in competitive markets whose on-page and technical foundations are solid, but lack the external authority to compete.',
    challenges: [
      'Competitors outranking similar content due to stronger domain authority',
      'Legacy low-quality or spammy backlinks from past agencies',
      'Inconsistent business citations across industry and regional directories',
      'Lack of shareable, reference-grade resources on the site',
    ],
    capabilities: [
      { title: 'Backlink & Anchor Audit', description: 'Evaluate link quality, anchor text distribution, and competitor gaps.' },
      { title: 'Citation & Directory Hygiene', description: 'Standardize brand details across credible industry and regional listings.' },
      { title: 'Linkable Asset Planning', description: 'Develop practical guides, frameworks, and tools that earn natural references.' },
      { title: 'Ethical Digital PR Outreach', description: 'Coordinate relevant editorial placements and brand mentions.' },
      { title: 'Unlinked Brand Mention Recovery', description: 'Identify existing mentions and request appropriate attribution.' },
    ],
    process: [
      { title: 'Authority Gap Analysis', description: 'Benchmark your referring domain profile against direct search competitors.' },
      { title: 'Asset & Citation Plan', description: 'Identify linkable pages and priority industry directories.' },
      { title: 'Outreach & Placement', description: 'Execute transparent, relevance-first outreach without paid link farms.' },
      { title: 'Ongoing Quality Review', description: 'Track referring domain health and brand mention growth.' },
    ],
    differentiation:
      'Off-Page SEO focuses on external trust signals and citations, complementing Technical SEO (site health) and On-Page SEO (content relevance).',
    pricingFactors: [
      'Competitiveness of target industry and search terms',
      'Need for linkable content asset creation alongside outreach',
      'Scope of citation cleanup across markets',
    ],
    faqs: [
      { q: 'Do you buy bulk backlinks or use PBNs?', a: 'Never. Low-quality link schemes create long-term penalty risks. We focus on relevant, editorial, and citation-based authority.' },
      { q: 'Can you guarantee a specific number of DR/DA links per month?', a: 'We avoid arbitrary third-party metric promises and focus on genuine relevance and editorial quality.' },
      { q: 'Do brand mentions without links still matter?', a: 'Consistent brand mentions and entity clarity help build recognition for both traditional search and AI discovery.' },
    ],
    related: [
      { title: 'Technical SEO', description: 'Ensure authority flows cleanly through your site.', href: '/services/technical-seo' },
      { title: 'Content Marketing', description: 'Create reference-worthy assets for outreach.', href: '/services/content-marketing' },
      { title: 'Local SEO', description: 'Strengthen local citations and Google Business Profile.', href: '/services/local-seo' },
      { title: 'AI Search Optimization', description: 'Reinforce brand entity trust across sources.', href: '/services/ai-search-optimization' },
    ],
  },

  '/services/international-seo': {
    eyebrow: 'INTERNATIONAL SEO SERVICES',
    h1: 'Reach Multi-Region Audiences With Clean Global Architecture.',
    heroLead:
      'Expanding across countries or languages without proper URL and hreflang architecture often causes the wrong regional page to rank—or pages to compete against each other.',
    heroDescription:
      'Optimizers Global structures international SEO strategies covering market selection, ccTLD/subfolder architecture, hreflang implementation, and localized search intent.',
    heroImage: '/images/services/gallery/service-01-strategy.webp',
    heroImageAlt: 'International SEO multi-market search architecture',
    visualLabel: 'Global Search Architecture',
    contentFormats: [
      { label: 'URL & Market Structure', detail: 'Subfolders, subdomains, or ccTLDs aligned with resources' },
      { label: 'Hreflang & Localization', detail: 'Accurate language-region tags & localized keyword mapping' },
      { label: 'Cross-Border Intent', detail: 'Adapting terminology, currencies & offers per market' },
    ],
    definition:
      'International SEO configures a website’s technical structure and localized content so search engines serve the right language and regional version to users in different countries.',
    offerSummary:
      'We plan international URL structures, audit and implement hreflang tags, and guide true localization rather than literal machine translation.',
    suitableFor:
      'Businesses serving customers across multiple countries, regions, or languages (such as English/Arabic or multi-currency e-commerce).',
    challenges: [
      'Wrong country or language version appearing in search results',
      'Missing or broken bidirectional hreflang annotations',
      'Direct translations missing local search terminology and currency norms',
      'Managing duplicate content across English-speaking regions (UK, US, UAE, etc.)',
    ],
    capabilities: [
      { title: 'International Architecture Planning', description: 'Evaluate subfolders vs. subdomains vs. ccTLDs based on domain equity.' },
      { title: 'Hreflang Mapping & Validation', description: 'Design and verify bidirectional language-region tags and x-default.' },
      { title: 'Localized Keyword Research', description: 'Identify how regional audiences actually search in each target market.' },
      { title: 'Cross-Region Canonical Hygiene', description: 'Prevent duplicate-content conflicts across similar regional pages.' },
      { title: 'Multi-Region Search Console Setup', description: 'Track impressions and clicks cleanly by country and language folder.' },
    ],
    process: [
      { title: 'Market & URL Audit', description: 'Assess current international traffic, existing URLs, and target regions.' },
      { title: 'Architecture & Hreflang Blueprint', description: 'Define clean URL conventions and reciprocal hreflang rules.' },
      { title: 'Localization & Implementation', description: 'Coordinate localized copy, metadata, and technical tags.' },
      { title: 'Regional Index Verification', description: 'Validate Search Console international targeting and error-free crawling.' },
    ],
    differentiation:
      'Unlike Local SEO (which targets city/neighborhood map packs and Google Business Profiles), International SEO structures entire countries and languages.',
    pricingFactors: [
      'Number of target countries and language variants',
      'Existing CMS support for multi-language/multi-region setups',
      'Volume of localized keyword research and copy adaptation',
    ],
    faqs: [
      { q: 'Should we use subfolders (/uk/, /ae/) or separate country domains?', a: 'Subfolders often consolidate domain authority more efficiently, though business structure and legal needs also factor into the decision.' },
      { q: 'Is translating our English pages enough for international SEO?', a: 'Usually no. Search behavior, idioms, and commercial terms vary by country, so localization outperforms literal translation.' },
      { q: 'Can you audit broken hreflang tags on Shopify or WordPress?', a: 'Yes. We audit reciprocal hreflang links, canonical alignment, and sitemap annotations.' },
    ],
    related: [
      { title: 'Technical SEO', description: 'Underlying crawlability and canonical foundations.', href: '/services/technical-seo' },
      { title: 'Local SEO', description: 'Target specific cities and map listings.', href: '/services/local-seo' },
      { title: 'Shopify Development', description: 'Configure Shopify Markets cleanly.', href: '/services/shopify-development' },
      { title: 'Semantic Content Strategy', description: 'Build topic clusters per language market.', href: '/services/semantic-content-writing' },
    ],
  },

  '/services/local-seo': {
    eyebrow: 'LOCAL SEO & GOOGLE BUSINESS PROFILE',
    h1: 'Help Nearby Customers Find and Trust Your Business.',
    heroLead:
      'When customers search for services nearby, accurate Google Business Profile information, local landing pages, and consistent citations determine whether they call you or a competitor.',
    heroDescription:
      'Optimizers Global optimizes your Google Business Profile, local citations, location landing pages, and review workflows to strengthen visibility in local map and organic results.',
    heroImage: '/images/services/gallery/service-05-localseo.webp',
    heroImageAlt: 'Local SEO and Google Business Profile mobile visibility',
    visualLabel: 'Local Map & Profile Signals',
    contentFormats: [
      { label: 'Google Business Profile', detail: 'Categories, services, attributes, Q&A & regular updates' },
      { label: 'NAP & Local Citations', detail: 'Consistent Name, Address & Phone across trusted directories' },
      { label: 'Location Landing Pages', detail: 'City-specific service pages with local schema & clear contact paths' },
    ],
    definition:
      'Local SEO optimizes a business’s online presence to attract customers from relevant local searches on Google Search and Google Maps.',
    offerSummary:
      'We optimize Google Business Profiles, clean up directory citations, create structured location pages, and advise on compliant review generation.',
    suitableFor:
      'Service-area businesses, clinics, hospitality venues, retail storefronts, and regional offices serving customers in specific cities or districts.',
    challenges: [
      'Incomplete or unverified Google Business Profile categories and services',
      'Conflicting phone numbers or addresses across online directories',
      'Single generic website page trying to rank across multiple service areas',
      'Inconsistent customer review responses and low profile engagement',
    ],
    capabilities: [
      { title: 'Google Business Profile Optimization', description: 'Refine primary/secondary categories, service lists, hours, and media.' },
      { title: 'Citation Audit & Consistency', description: 'Align NAP details across major maps and local directories.' },
      { title: 'Local Landing Page Structure', description: 'Build genuinely useful city or branch pages without thin doorway spam.' },
      { title: 'LocalBusiness Schema Markup', description: 'Add accurate structured data matching visible address and contact info.' },
      { title: 'Review Workflow Guidance', description: 'Establish compliant processes for requesting and responding to reviews.' },
    ],
    process: [
      { title: 'Local Presence Audit', description: 'Review GBP health, map pack competitors, and citation accuracy.' },
      { title: 'Profile & Citation Cleanup', description: 'Optimize Google Business Profile and resolve conflicting listings.' },
      { title: 'On-Site Local Signals', description: 'Refine location pages, embedded contact info, and schema.' },
      { title: 'Ongoing Profile Activity', description: 'Maintain updates, Q&A clarity, and local performance tracking.' },
    ],
    differentiation:
      'Local SEO focuses on geographic proximity, Google Business Profile signals, and map visibility—distinct from International SEO or broad national content campaigns.',
    pricingFactors: [
      'Single location vs. multi-branch management',
      'Condition of existing citations and duplicate profiles',
      'Number of localized landing pages required',
    ],
    faqs: [
      { q: 'Can you optimize Google Business Profile for service-area businesses without a public storefront?', a: 'Yes, following Google’s service-area guidelines accurately without misrepresenting addresses.' },
      { q: 'Should we create 50 identical city pages?', a: 'No. Thin doorway pages risk quality issues. Location pages should only be built where you genuinely serve customers and offer distinct local value.' },
      { q: 'Do you buy or post fake reviews?', a: 'Never. We help you set up ethical, policy-compliant review request workflows for real customers.' },
    ],
    related: [
      { title: 'On-Page SEO', description: 'Strengthen local landing page relevance.', href: '/services/on-page-seo' },
      { title: 'Google Ads', description: 'Pair local organic visibility with location-targeted search ads.', href: '/services/google-ads' },
      { title: 'Off-Page SEO', description: 'Build regional citations and authority.', href: '/services/off-page-seo' },
      { title: 'WhatsApp Marketing', description: 'Convert local inquiries via WhatsApp.', href: '/services/whatsapp-marketing' },
    ],
  },

  '/services/ecommerce-seo': {
    eyebrow: 'E-COMMERCE SEO SERVICES',
    h1: 'Turn Product Catalogs and Collections Into Organic Revenue Drivers.',
    heroLead:
      'Online stores often lose organic traffic to thin manufacturer descriptions, faceted-navigation crawl traps, and poorly structured collection pages.',
    heroDescription:
      'Optimizers Global optimizes Shopify, WooCommerce, and custom e-commerce catalogs—aligning category hierarchy, product pages, structured data, and crawl efficiency with how shoppers search.',
    heroImage: '/images/Shopify Product Management Workspace.jpg',
    heroImageAlt: 'E-commerce SEO collection and product page optimization',
    visualLabel: 'Catalog & Collection Architecture',
    journeySteps: [
      { stage: 'Collection & Filter Intent', detail: 'Target high-intent category searches without faceted crawl bloat' },
      { stage: 'Product Page Clarity', detail: 'Unique product copy, specs, image alt text & Product schema' },
      { stage: 'Technical Catalog Hygiene', detail: 'Out-of-stock handling, canonicals & internal merchandising links' },
    ],
    definition:
      'E-commerce SEO optimizes online store architecture, category/collection pages, product listings, and technical crawl rules so shoppers discover your products organically.',
    offerSummary:
      'We structure collection taxonomies, optimize product templates and Product schema, control filter URLs, and align editorial buying guides with commercial categories.',
    suitableFor:
      'Shopify, WooCommerce, and custom online stores looking to reduce over-reliance on paid ads through sustainable organic product discovery.',
    challenges: [
      'Filter and sort URLs creating thousands of duplicate crawlable pages',
      'Manufacturer-copied product descriptions lacking differentiation',
      'Collection pages missing descriptive intro copy and internal links',
      'Broken or incomplete Product, Offer, and Breadcrumb structured data',
    ],
    capabilities: [
      { title: 'Collection Taxonomy & Intent', description: 'Organize categories around actual buyer search patterns.' },
      { title: 'Faceted Navigation Control', description: 'Prevent filter combinations from diluting crawl budget or indexing.' },
      { title: 'Product Template Optimization', description: 'Improve titles, descriptions, specs, and image alt attributes.' },
      { title: 'Product & Offer Schema', description: 'Implement clean structured data matching visible price and availability.' },
      { title: 'Out-of-Stock & Discontinued Strategy', description: 'Preserve equity responsibly when SKUs rotate seasonally.' },
      { title: 'Buying Guides & Internal Links', description: 'Connect informational guides directly to commercial collections.' },
    ],
    process: [
      { title: 'Store & Catalog Audit', description: 'Inspect collection structure, indexation, and SKU templates.' },
      { title: 'Taxonomy & Keyword Map', description: 'Align categories and high-priority products with search demand.' },
      { title: 'Template & Schema Updates', description: 'Apply technical, on-page, and structured-data improvements.' },
      { title: 'Growth & Merchandising Review', description: 'Monitor non-branded category visibility and refine.' },
    ],
    differentiation:
      'E-commerce SEO addresses SKU-scale challenges—faceted filters, collection hierarchies, and Product schema—rather than standard brochure-site SEO.',
    pricingFactors: [
      'Catalog size (number of collections and active SKUs)',
      'Platform environment (Shopify, WooCommerce, or custom)',
      'Volume of custom product/collection copywriting needed',
    ],
    faqs: [
      { q: 'Can you optimize Shopify stores despite Shopify’s URL structure?', a: 'Yes. We work cleanly within Shopify’s `/collections/` and `/products/` rules, canonicals, and Liquid templates.' },
      { q: 'Should we delete out-of-stock product pages?', a: 'If the product is returning, keeping the URL live with clear stock status is usually best; permanently discontinued items need thoughtful redirect or archival handling.' },
      { q: 'How does E-commerce SEO support Google Shopping?', a: 'Clean product titles, structured attributes, and fast product pages strengthen both organic SEO and Shopping feed quality.' },
    ],
    related: [
      { title: 'Shopify Development', description: 'Build fast, SEO-ready Shopify storefronts.', href: '/services/shopify-development' },
      { title: 'E-commerce Marketing', description: 'Coordinate organic SEO with paid acquisition.', href: '/services/ecommerce-marketing' },
      { title: 'Google Shopping Campaigns', description: 'Capture high-intent product searches with Shopping Ads.', href: '/services/google-shopping-ads' },
      { title: 'Technical SEO', description: 'Resolve site-wide crawling and speed bottlenecks.', href: '/services/technical-seo' },
    ],
  },

  '/services/keyword-research': {
    eyebrow: 'KEYWORD RESEARCH SERVICES',
    h1: 'Build Your Search Strategy on Real Buyer Intent, Not Guesswork.',
    heroLead:
      'Targeting the wrong keywords wastes months of content and development effort on traffic that never converts.',
    heroDescription:
      'Optimizers Global conducts structured keyword research and intent mapping—identifying commercial, informational, and regional search opportunities to guide your site architecture and content roadmap.',
    heroImage: '/images/services/gallery/service-01-strategy.webp',
    heroImageAlt: 'Keyword research and search intent clustering',
    visualLabel: 'Search Intent & Topic Map',
    contentFormats: [
      { label: 'Commercial vs. Informational Split', detail: 'Separate service-page queries from educational blog topics' },
      { label: 'Topic Clustering', detail: 'Group related queries so one strong page ranks for many variants' },
      { label: 'Gap & Opportunity Matrix', detail: 'Spot underserved buyer questions competitors miss' },
    ],
    definition:
      'Keyword research is the systematic discovery, grouping, and prioritization of the actual phrases potential customers type into search engines—classified by search intent and business relevance.',
    offerSummary:
      'We deliver organized keyword maps, cluster blueprints, intent classifications, and page-assignment spreadsheets ready for execution.',
    suitableFor:
      'Businesses planning a new website, restructuring services, launching an editorial calendar, or entering new regional markets.',
    challenges: [
      'Writing blog posts that attract readers with zero commercial intent',
      'Missing high-intent service modifiers buyers actually search',
      'Overlapping pages targeting the same keyword unnecessarily',
      'Uncertainty over which content or service pages to prioritize first',
    ],
    capabilities: [
      { title: 'Commercial Intent Discovery', description: 'Identify service, solution, and comparison queries tied to revenue.' },
      { title: 'Informational & FAQ Mapping', description: 'Capture pre-purchase questions that support SEO and GEO.' },
      { title: 'Semantic Topic Clustering', description: 'Group synonyms and sub-topics cleanly to avoid thin duplicate pages.' },
      { title: 'Competitor Visibility Benchmarking', description: 'Review where credible competitors earn organic visibility.' },
      { title: 'URL-Level Mapping Blueprint', description: 'Assign every priority cluster to an existing or planned page.' },
    ],
    process: [
      { title: 'Business & Offer Intake', description: 'Understand your priority services, margins, and target regions.' },
      { title: 'Query Expansion & Filtering', description: 'Gather candidate terms and filter out irrelevant search noise.' },
      { title: 'Intent Clustering & Mapping', description: 'Group terms into actionable page briefs and topic pillars.' },
      { title: 'Roadmap Walkthrough', description: 'Review priorities with your team for phased execution.' },
    ],
    differentiation:
      'Keyword Research creates the strategic blueprint before writing or restructuring pages, whereas On-Page SEO and Content Writing execute against that blueprint.',
    pricingFactors: [
      'Number of service lines, product categories, or regions covered',
      'Depth of competitor benchmarking and content brief detail',
    ],
    faqs: [
      { q: 'Do you guarantee exact search volumes or ranking timelines?', a: 'Third-party keyword tools provide directional estimates, not guarantees. We focus on commercial relevance and realistic prioritization.' },
      { q: 'Will we get actionable page briefs, not just a raw CSV?', a: 'Yes. We organize keywords into clear page assignments and recommended heading themes.' },
      { q: 'Does keyword research still matter with AI search?', a: 'Yes—understanding how real buyers phrase questions and comparisons is essential for both traditional search and AI discovery.' },
    ],
    related: [
      { title: 'Semantic Content Strategy', description: 'Turn keyword clusters into interconnected content pillars.', href: '/services/semantic-content-writing' },
      { title: 'On-Page SEO', description: 'Apply mapped keywords to live service pages.', href: '/services/on-page-seo' },
      { title: 'SEO Content Writing', description: 'Produce articles and guides from your briefs.', href: '/services/seo-content-writing' },
      { title: 'Google Search Advertising', description: 'Use high-intent query insights for Search Ads.', href: '/services/google-search-ads' },
    ],
  },

  '/services/semantic-content-writing': {
    eyebrow: 'SEMANTIC CONTENT STRATEGY',
    h1: 'Connected Topic Ecosystems That Demonstrate Genuine Expertise.',
    heroLead:
      'Isolated blog posts rarely build lasting topical authority. Modern search engines and AI systems reward connected, comprehensive topic coverage.',
    heroDescription:
      'Optimizers Global plans and writes semantic content ecosystems—combining pillar pages, supporting cluster articles, entity clarity, and strategic internal linking.',
    heroImage: '/images/services/gallery/service-03-seo.webp',
    heroImageAlt: 'Semantic content strategy and topic cluster architecture',
    visualLabel: 'Topic Cluster Architecture',
    contentFormats: [
      { label: 'Pillar & Cluster Blueprints', detail: 'Core hub pages supported by focused sub-topic guides' },
      { label: 'Entity & Concept Coverage', detail: 'Cover related questions, comparisons & definitions thoroughly' },
      { label: 'Contextual Internal Links', detail: 'Pass relevance cleanly between educational and service pages' },
    ],
    definition:
      'Semantic content strategy focuses on covering topics comprehensively—connecting related concepts, entities, and user questions into structured hubs rather than chasing single isolated keywords.',
    offerSummary:
      'We architect topic clusters, create detailed semantic content briefs, and produce structured, accurate editorial content.',
    suitableFor:
      'B2B, SaaS, healthcare, legal, and service brands seeking durable organic authority across complex subject areas.',
    challenges: [
      'Disconnected blog posts that never support core service pages',
      'Shallow articles repeating generic advice without depth',
      'Unclear topical focus across the site’s editorial archive',
    ],
    capabilities: [
      { title: 'Topical Map Architecture', description: 'Design hub-and-spoke structures around core commercial themes.' },
      { title: 'Semantic Content Briefs', description: 'Specify entities, sub-questions, headings, and internal links.' },
      { title: 'Long-Form Editorial Production', description: 'Write clear, well-researched guides grounded in real domain accuracy.' },
      { title: 'Content Consolidation Audits', description: 'Merge or refresh overlapping posts to strengthen topical clarity.' },
    ],
    process: [
      { title: 'Domain & Audit Review', description: 'Assess existing content assets and core commercial priorities.' },
      { title: 'Cluster Architecture', description: 'Map pillar topics, supporting sub-articles, and internal link flows.' },
      { title: 'Briefing & Drafting', description: 'Produce structured, reader-first content with semantic depth.' },
      { title: 'Linking & Refresh Cycle', description: 'Interlink published pieces and update as offerings evolve.' },
    ],
    differentiation:
      'While SEO Content Writing focuses on individual articles or pages, Semantic Content Strategy designs the interconnected architecture across an entire topic domain.',
    pricingFactors: [
      'Number of topic clusters and pillar/supporting articles',
      'Technical complexity and subject-matter review requirements',
    ],
    faqs: [
      { q: 'How does semantic content help AI search (GEO)?', a: 'Clear entity relationships, direct definitions, and structured sub-topics make content easier for both search engines and LLMs to parse accurately.' },
      { q: 'Can we start with one core topic cluster?', a: 'Yes. Starting with your highest-priority commercial pillar is a practical way to build momentum.' },
    ],
    related: [
      { title: 'Keyword Research', description: 'Discover the underlying queries behind each cluster.', href: '/services/keyword-research' },
      { title: 'AI Search Optimization', description: 'Optimize entity clarity and direct-answer structure.', href: '/services/ai-search-optimization' },
      { title: 'SEO Content Writing', description: 'Execute articles from your semantic briefs.', href: '/services/seo-content-writing' },
      { title: 'On-Page SEO', description: 'Refine existing hub pages and internal links.', href: '/services/on-page-seo' },
    ],
  },

  '/services/ai-search-optimization': {
    eyebrow: 'AI SEARCH OPTIMIZATION (AEO / GEO / LLM SEO)',
    h1: 'Make Your Brand Clear, Crawlable, and Easy to Cite Across AI Discovery.',
    heroLead:
      'Buyers increasingly ask AI assistants and answer engines for recommendations, comparisons, and explanations before ever clicking a website.',
    heroDescription:
      'Optimizers Global structures Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) foundations—strengthening entity clarity, direct-answer HTML, structured data, and authoritative source content without making false citation guarantees.',
    heroImage: '/images/services/gallery/service-03-seo.webp',
    heroImageAlt: 'AI search optimization and structured entity clarity',
    visualLabel: 'AEO / GEO Readiness Framework',
    architectureLayers: [
      { label: 'Entity & Brand Clarity', detail: 'Consistent Organization identity, services & verified facts' },
      { label: 'Direct-Answer Structure', detail: 'Clear definitions, comparisons & Q&A in crawlable HTML' },
      { label: 'Technical & Schema Signals', detail: 'JSON-LD, clean crawlability & authoritative internal links' },
    ],
    definition:
      'AI Search Optimization (encompassing AEO and GEO) aligns website content, structured data, and brand entity signals so AI-powered search features and answer engines can accurately understand and reference your business.',
    offerSummary:
      'We audit how your brand and services are represented, restructure key pages with concise direct-answer clarity, refine JSON-LD schema, and strengthen foundational SEO.',
    suitableFor:
      'Forward-looking businesses, B2B firms, and digital brands wanting their accurate capabilities represented cleanly in AI-assisted discovery.',
    challenges: [
      'Vague marketing copy that fails to state clearly what the company does',
      'Inconsistent brand and service descriptions across site pages',
      'Important facts buried in images, PDFs, or client-only scripts',
      'Missing or conflicting structured data on core service pages',
    ],
    capabilities: [
      { title: 'Direct-Answer Content Structuring', description: 'Write concise definitions, scope explanations, and honest limitations in HTML.' },
      { title: 'Entity & Schema Alignment', description: 'Ensure Organization, Service, and WebPage JSON-LD match visible copy.' },
      { title: 'Comparison & Decision Guides', description: 'Provide balanced, structured explanations of options and trade-offs.' },
      { title: 'Crawler & Index Hygiene', description: 'Ensure essential content is accessible to search and AI crawlers.' },
      { title: 'FAQ & Question Mapping', description: 'Answer real buyer prompts clearly without hidden AI-only text.' },
    ],
    process: [
      { title: 'Entity & Content Audit', description: 'Review how clearly your site communicates who you are and what you deliver.' },
      { title: 'AEO/GEO Blueprint', description: 'Identify direct-answer gaps, schema updates, and comparison opportunities.' },
      { title: 'Content & Schema Updates', description: 'Implement clean HTML structure, FAQs, and JSON-LD.' },
      { title: 'Ongoing Clarity Maintenance', description: 'Keep facts, services, and technical signals synchronized.' },
    ],
    differentiation:
      'AI Search Optimization builds directly on Technical SEO and Semantic Content, adding emphasis on concise direct-answer formatting, entity consistency, and verifiable facts—without claiming guaranteed LLM placements.',
    pricingFactors: [
      'Number of core service and explanatory pages to restructure',
      'Current state of technical SEO and JSON-LD structured data',
      'Depth of new comparison or FAQ content required',
    ],
    faqs: [
      { q: 'Can you guarantee our brand will be cited by ChatGPT or Google AI Overviews?', a: 'No. AI systems are non-deterministic and no agency can ethically guarantee citations. We build the technical and content clarity that supports strong eligibility.' },
      { q: 'Do we need hidden text or special AI files?', a: 'No. Clear, honest, well-structured visible HTML and valid schema serve both human visitors and automated systems.' },
      { q: 'Does traditional SEO still matter for GEO?', a: 'Yes. Crawlability, indexing, helpful content, and external credibility remain foundational.' },
    ],
    related: [
      { title: 'Technical SEO', description: 'Ensure crawlers can access and parse every page.', href: '/services/technical-seo' },
      { title: 'Semantic Content Strategy', description: 'Build comprehensive topic hubs.', href: '/services/semantic-content-writing' },
      { title: 'On-Page SEO', description: 'Refine headings, definitions, and internal links.', href: '/services/on-page-seo' },
      { title: 'Off-Page SEO', description: 'Strengthen external brand mentions and trust.', href: '/services/off-page-seo' },
    ],
  },
};
