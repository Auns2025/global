export const CATALOG_SERVICES = {
  '/services/email-marketing': {
    eyebrow: 'EMAIL MARKETING STRATEGY',
    h1: 'Better Conversations Beyond the First Click.',
    heroLead:
      'Rising ad costs make one-click-and-forget traffic expensive—permission-based email marketing lets you build lasting relationships with buyers who already opted in.',
    heroDescription:
      'Optimizers Global designs comprehensive email marketing strategies—covering list growth hygiene, audience segmentation, lifecycle flows, campaign calendars, and deliverability fundamentals.',
    heroImage: '/images/Email Marketing Strategy Workspace.jpg',
    heroImageAlt: 'Email marketing strategy and audience segmentation',
    visualLabel: 'Lifecycle Email Architecture',
    journeySteps: [
      { stage: 'Permission & Deliverability', detail: 'SPF/DKIM/DMARC alignment, clean opt-in & list hygiene' },
      { stage: 'Segmented Campaigns & Flows', detail: 'Automated lifecycle triggers + editorial/promotional sends' },
      { stage: 'Retention & Attribution', detail: 'Engagement-based pruning, click tracking & revenue/lead lift' },
    ],
    definition:
      'Email Marketing Strategy plans how a business captures opted-in subscribers, segments audiences, automates lifecycle messages, and sends regular campaigns while protecting sender reputation.',
    offerSummary:
      'We audit ESP setup and deliverability, design segmentation and flow roadmaps, and establish consistent campaign governance.',
    suitableFor:
      'E-commerce brands, SaaS products, and B2B/service companies with opted-in customer or prospect lists underutilized today.',
    challenges: [
      'Blasting the exact same email to every contact regardless of interest',
      'Emails landing in spam folders due to missing DNS authentication or unengaged lists',
      'Missing automated welcome, nurture, or post-purchase sequences',
    ],
    capabilities: [
      { title: 'Deliverability & Authentication Audit', description: 'Verify SPF, DKIM, DMARC, and clean sending domain practices.' },
      { title: 'Audience Segmentation Plan', description: 'Group contacts by purchase history, interest, and engagement.' },
      { title: 'Lifecycle Flow Architecture', description: 'Map welcome, nurture, cart recovery, and re-engagement tracks.' },
      { title: 'Campaign Governance', description: 'Set sustainable send frequencies and sunsetting rules.' },
    ],
    process: [
      { title: 'ESP & List Audit', description: 'Inspect current open/click health, bounce rates, and authentication.' },
      { title: 'Strategy & Flow Blueprint', description: 'Define segments, core automations, and monthly calendar.' },
      { title: 'Implementation & QA', description: 'Configure templates, triggers, and tracking cleanly.' },
      { title: 'Ongoing Hygiene & Review', description: 'Monitor deliverability, engagement, and conversions.' },
    ],
    differentiation:
      'Email Marketing Strategy sets the overarching segmentation, deliverability, and lifecycle architecture, whereas Campaign Management and Email Automation execute specific tracks.',
    pricingFactors: [
      'ESP platform (Klaviyo, Mailchimp, HubSpot, ActiveCampaign, etc.)',
      'Strategy blueprint vs. ongoing full-service execution',
    ],
    faqs: [
      { q: 'Do you send emails to purchased or scraped cold lists?', a: 'No. Using purchased lists harms sender reputation, triggers spam traps, and violates privacy regulations. We work strictly with permission-based lists.' },
    ],
    related: [
      { title: 'Email Campaign Management', description: 'Ongoing campaign design, copy, and scheduling.', href: '/services/email-campaign-management' },
      { title: 'Automated Email Sequences', description: 'Trigger-based welcome and lifecycle flows.', href: '/services/email-automation' },
      { title: 'Newsletter Marketing', description: 'Consistent editorial reader engagement.', href: '/services/newsletter-marketing' },
      { title: 'Abandoned Cart Emails', description: 'Recover incomplete e-commerce checkouts.', href: '/services/abandoned-cart-emails' },
    ],
  },

  '/services/email-campaign-management': {
    eyebrow: 'EMAIL CAMPAIGN MANAGEMENT',
    h1: 'Consistent, Brand-Aligned Email Campaigns Without the Weekly Scramble.',
    heroLead:
      'Rushed promotional emails with broken mobile layouts and generic subject lines train subscribers to ignore your brand.',
    heroDescription:
      'Optimizers Global manages end-to-end email campaigns—planning monthly calendars, writing clear copy, designing responsive mobile-first templates, testing rendering, and reporting performance.',
    heroImage: '/images/Email Campaign Performance Workspace.jpg',
    heroImageAlt: 'Responsive email campaign design and calendar management',
    visualLabel: 'Campaign Production Workflow',
    journeySteps: [
      { stage: 'Calendar & Segment Prep', detail: 'Align offers, content & target segments cleanly' },
      { stage: 'Copy & Responsive Design', detail: 'Mobile-first templates with accessible HTML text & clear CTAs' },
      { stage: 'QA, Send & Insights', detail: 'Link/render checks, A/B subject tests & click-rate analysis' },
    ],
    definition:
      'Email Campaign Management handles the recurring planning, copywriting, design, technical QA, scheduling, and reporting of broadcast email campaigns.',
    offerSummary:
      'We act as your dedicated email production team—delivering polished campaigns cleanly into Klaviyo, Mailchimp, HubSpot, or your chosen ESP.',
    suitableFor:
      'E-commerce brands, B2B firms, and service businesses sending regular product launches, seasonal offers, or company updates.',
    challenges: [
      'Image-only emails that break when email clients block images',
      'Broken links, wrong merge tags, or awkward dark-mode rendering',
      'Inconsistent sending cadence dropping off during busy months',
    ],
    capabilities: [
      { title: 'Monthly Campaign Calendars', description: 'Balance product highlights, educational value, and promotions.' },
      { title: 'Live-Text & Accessible Design', description: 'Avoid all-image emails so copy stays readable and scannable.' },
      { title: 'Pre-Send QA Checklists', description: 'Test links, personalization fallbacks, and mobile layout.' },
      { title: 'Segment-Aware Reporting', description: 'Track clicks, conversions, and unsubscribe signals cleanly.' },
    ],
    process: [
      { title: 'Monthly Planning', description: 'Confirm promos, launches, and target segments.' },
      { title: 'Copy & Template Build', description: 'Draft subject lines, preheaders, and modular layouts.' },
      { title: 'Review & QA Testing', description: 'Send test previews for approval before scheduling.' },
      { title: 'Post-Send Review', description: 'Analyze click distribution and refine next sends.' },
    ],
    differentiation:
      'Email Campaign Management handles scheduled broadcast sends, complementing trigger-based Automated Email Sequences.',
    pricingFactors: [
      'Monthly campaign frequency and segment variations',
      'Custom template design vs. modular reuse',
    ],
    faqs: [
      { q: 'Why shouldn’t emails just be one big PNG image?', a: 'All-image emails load slowly, fail accessibility, break when images are blocked, and often hurt spam-filter scoring. Balanced HTML text + imagery performs better.' },
    ],
    related: [
      { title: 'Email Marketing Strategy', description: 'Deliverability, segmentation, and roadmap.', href: '/services/email-marketing' },
      { title: 'Automated Email Sequences', description: 'Always-on lifecycle email flows.', href: '/services/email-automation' },
      { title: 'Newsletter Marketing', description: 'Editorial and content-led newsletters.', href: '/services/newsletter-marketing' },
      { title: 'Product Marketing', description: 'Coordinate email launches with storefront promos.', href: '/services/product-marketing' },
    ],
  },

  '/services/email-automation': {
    eyebrow: 'AUTOMATED EMAIL SEQUENCES',
    h1: 'Timely, Behavior-Triggered Emails That Respond to Customer Actions.',
    heroLead:
      'Welcome messages, onboarding guidance, and post-purchase check-ins work best the moment a customer acts—not three weeks later in a generic newsletter.',
    heroDescription:
      'Optimizers Global builds automated email sequences—welcome series, onboarding flows, post-purchase follow-ups, and win-back journeys—configured with clean triggers and exit rules.',
    heroImage: '/images/Email Automation Workspace Dashboard.jpg',
    heroImageAlt: 'Automated email sequence triggers and branching',
    visualLabel: 'Trigger-Based Email Flows',
    journeySteps: [
      { stage: 'Event Trigger', detail: 'Newsletter opt-in, lead form, first order, or inactivity window' },
      { stage: 'Conditional Branching', detail: 'Tailor messaging by customer type or action taken' },
      { stage: 'Clean Exit Rules', detail: 'Stop sequences automatically once the goal is completed' },
    ],
    definition:
      'Automated Email Sequences are pre-built, trigger-driven email series sent automatically when a subscriber or customer takes (or skips) a specific action.',
    offerSummary:
      'We map high-leverage flows, write helpful sequence copy, build responsive templates, configure triggers/splits, and test every branch.',
    suitableFor:
      'E-commerce brands, SaaS platforms, and service businesses wanting reliable onboarding and retention without manual sending.',
    challenges: [
      'New subscribers receiving zero welcome email after signing up',
      'First-time buyers never guided toward repeat purchases or reviews',
      'Overlapping flows sending two emails on the same morning',
    ],
    capabilities: [
      { title: 'Welcome & Onboarding Series', description: 'Introduce brand story, key resources, and next steps cleanly.' },
      { title: 'Post-Purchase & Review Flows', description: 'Support product usage and build repeat-buyer loyalty.' },
      { title: 'Browse & Cart Recovery', description: 'Remind opted-in shoppers thoughtfully without desperation.' },
      { title: 'Sunset & Re-Engagement Flows', description: 'Keep list hygiene healthy by pruning unengaged contacts.' },
    ],
    process: [
      { title: 'Flow Priority Audit', description: 'Identify highest-impact gaps in your current ESP.' },
      { title: 'Flow Mapping & Copy', description: 'Define timing delays, splits, and clear messaging.' },
      { title: 'ESP Build & Logic Testing', description: 'Verify triggers, filters, and exit conditions.' },
      { title: 'Performance Monitoring', description: 'Review per-step engagement and optimize bottlenecks.' },
    ],
    differentiation:
      'Automated Email Sequences run continuously based on user triggers, complementing scheduled Email Campaign Management.',
    pricingFactors: [
      'Number of flows and conditional branches built',
      'Store/CRM integration complexity',
    ],
    faqs: [
      { q: 'Which automated email flows should we build first?', a: 'For e-commerce: Welcome, Abandoned Cart, and Post-Purchase. For B2B/services: Inquiry Acknowledgment and Lead Nurture.' },
    ],
    related: [
      { title: 'Abandoned Cart Emails', description: 'Dedicated checkout recovery sequences.', href: '/services/abandoned-cart-emails' },
      { title: 'Lead Nurturing Emails', description: 'B2B and service evaluation sequences.', href: '/services/lead-nurturing-emails' },
      { title: 'Marketing Automation', description: 'Cross-channel CRM and lifecycle workflows.', href: '/services/marketing-automation' },
      { title: 'Email Marketing Strategy', description: 'Full deliverability and segmentation plan.', href: '/services/email-marketing' },
    ],
  },

  '/services/newsletter-marketing': {
    eyebrow: 'NEWSLETTER MARKETING',
    h1: 'Publish a Newsletter Your Audience Actually Looks Forward to Reading.',
    heroLead:
      'Most company newsletters fail because they read like self-centered company memos instead of giving readers genuinely useful ideas.',
    heroDescription:
      'Optimizers Global designs and writes editorial newsletters—turning your industry expertise, product insights, and curated updates into clean, readable issues that keep your brand top of mind.',
    heroImage: '/images/Optimizers Global Newsletter Workspace.jpg',
    heroImageAlt: 'Editorial newsletter design and content curation',
    visualLabel: 'Editorial Newsletter Format',
    journeySteps: [
      { stage: 'Reader-First Format', detail: 'Consistent sections, scannable summaries & clear takeaways' },
      { stage: 'Editorial Copywriting', detail: 'Crisp human voice—never bloated corporate announcements' },
      { stage: 'Soft Commercial Bridges', detail: 'Natural links back to guides, services & consultations' },
    ],
    definition:
      'Newsletter Marketing builds ongoing audience trust and repeat site visits through recurring, value-driven editorial emails.',
    offerSummary:
      'We establish a repeatable newsletter format, write and design each issue, manage list hygiene, and track reader engagement.',
    suitableFor:
      'B2B firms, consultancies, SaaS companies, publishers, and content-rich brands with long-term buyer relationships.',
    challenges: [
      'Newsletters started enthusiastically and abandoned after two issues',
      'Low open and click rates due to boring "Monthly Update #4" subject lines',
      'Disjointed layouts packed with too many competing links',
    ],
    capabilities: [
      { title: 'Repeatable Editorial Format', description: 'Create a recognizable structure readers can scan in 2 minutes.' },
      { title: 'Subject Line & Hook Craft', description: 'Reflect genuine issue value without clickbait tricks.' },
      { title: 'Content Repurposing', description: 'Distill blog posts, videos, and industry shifts cleanly.' },
    ],
    process: [
      { title: 'Format & Voice Setup', description: 'Design a clean master template and recurring sections.' },
      { title: 'Issue Drafting', description: 'Gather topics, draft concise copy, and align links.' },
      { title: 'QA & Publishing', description: 'Review test send and publish on a reliable cadence.' },
    ],
    differentiation:
      'Newsletter Marketing focuses on recurring editorial value and reader retention rather than promotional sales blasts.',
    pricingFactors: [
      'Weekly, bi-weekly, or monthly publishing cadence',
      'Depth of original research vs. repurposing existing content',
    ],
    faqs: [
      { q: 'How often should we send a newsletter?', a: 'Consistency matters more than frequency—bi-weekly or monthly works great if every issue delivers genuine value.' },
    ],
    related: [
      { title: 'Content Marketing', description: 'Produce deep-dive articles to feature in newsletters.', href: '/services/content-marketing' },
      { title: 'Email Campaign Management', description: 'Manage promotional and announcement sends.', href: '/services/email-campaign-management' },
      { title: 'Email Marketing Strategy', description: 'Segmentation and deliverability governance.', href: '/services/email-marketing' },
      { title: 'SEO Content Writing', description: 'Turn newsletter insights into evergreen articles.', href: '/services/seo-content-writing' },
    ],
  },

  '/services/lead-nurturing-emails': {
    eyebrow: 'LEAD NURTURING EMAILS',
    h1: 'Guide Prospects From Initial Inquiry to Confident Decision.',
    heroLead:
      'When a prospect downloads a guide or requests info but is not ready to sign this week, staying helpful without being pushy makes all the difference.',
    heroDescription:
      'Optimizers Global writes and automates lead nurturing email sequences—addressing common buyer questions, clarifying process expectations, and offering natural paths to book a consultation.',
    heroImage: '/images/Lead Nurturing Dashboard at Work.jpg',
    heroImageAlt: 'Lead nurturing email sequence for B2B and service buyers',
    visualLabel: 'Consideration-Stage Email Flow',
    journeySteps: [
      { stage: 'Immediate Value Delivery', detail: 'Deliver requested resource or inquiry summary cleanly' },
      { stage: 'Objection & Scope Clarity', detail: 'Explain process, trade-offs & what working together looks like' },
      { stage: 'Low-Friction Consultation CTA', detail: 'Invite a discovery call when timing aligns' },
    ],
    definition:
      'Lead Nurturing Emails are targeted educational sequences sent to opted-in prospects who have shown interest but have not yet converted into customers.',
    offerSummary:
      'We map buyer objections, write plain-text or light-HTML nurture sequences, and configure CRM/ESP stop-on-reply triggers.',
    suitableFor:
      'B2B services, agencies, SaaS, education, real estate, and high-ticket consultative businesses.',
    challenges: [
      'Generic "just checking in!" emails that add zero value',
      'Prospects forgetting your brand weeks after downloading a resource',
      'Sales teams repeating the exact same explanations manually',
    ],
    capabilities: [
      { title: 'Objection-Based Sequence Mapping', description: 'Answer real questions about scope, timelines, and fit.' },
      { title: 'Plain-Text Personal Feel', description: 'Format emails cleanly so they feel human and easy to reply to.' },
      { title: 'CRM Sync & Exit Triggers', description: 'Stop nurturing automatically when a meeting is booked.' },
    ],
    process: [
      { title: 'Sales & FAQ Alignment', description: 'Identify the top 5 questions prospects ask before buying.' },
      { title: 'Sequence Copywriting', description: 'Draft 4–6 helpful, concise nurture emails.' },
      { title: 'ESP/CRM Deployment', description: 'Connect triggers, reply detection, and tracking.' },
    ],
    differentiation:
      'Lead Nurturing Emails support pre-purchase evaluation for leads and B2B prospects, whereas Abandoned Cart Emails focus on online retail checkouts.',
    pricingFactors: [
      'Number of service-line or persona nurture tracks',
      'CRM/ESP integration requirements',
    ],
    faqs: [
      { q: 'Should lead nurturing emails look like heavy graphic flyers?', a: 'For B2B and consultative services, clean minimal-HTML or plain-text emails often earn higher reply rates.' },
    ],
    related: [
      { title: 'Lead Funnel Strategy', description: 'Connect nurturing to top-of-funnel capture.', href: '/services/lead-funnel-strategy' },
      { title: 'Automated Lead Follow-ups', description: 'Multi-channel post-inquiry follow-up.', href: '/services/automated-follow-ups' },
      { title: 'CRM & Lead Nurturing', description: 'Track prospect stages cleanly in CRM.', href: '/services/crm-lead-nurturing' },
      { title: 'B2B Lead Generation', description: 'Feed qualified prospects into your nurture track.', href: '/services/b2b-lead-generation' },
    ],
  },

  '/services/abandoned-cart-emails': {
    eyebrow: 'ABANDONED CART EMAIL MARKETING',
    h1: 'Recover Incomplete Checkouts With Helpful, Timely Reminders.',
    heroLead:
      'Shoppers leave carts behind for practical reasons—distractions, shipping questions, or comparing options—giving stores a clear opportunity to bring opted-in buyers back.',
    heroDescription:
      'Optimizers Global builds thoughtful abandoned cart and checkout recovery sequences for Shopify and WooCommerce—featuring dynamic cart items, clear return/shipping reassurance, and smart discount guardrails.',
    heroImage: '/images/Abandoned Cart Marketing Dashboard.jpg',
    heroImageAlt: 'Abandoned cart email recovery flow for e-commerce',
    visualLabel: 'Cart Recovery Sequence',
    journeySteps: [
      { stage: 'Helpful Reminder (1–4h)', detail: 'Dynamic cart items + direct link back to saved checkout' },
      { stage: 'Trust & Policy Reassurance', detail: 'Clarify delivery timelines, payment options & returns' },
      { stage: 'Optional Incentive Split', detail: 'Avoid training every buyer to abandon just for a coupon' },
    ],
    definition:
      'Abandoned Cart Email Marketing triggers automated, permission-based reminders when an identified shopper starts checkout or leaves items in their cart without completing the order.',
    offerSummary:
      'We configure dynamic cart blocks, write brand-consistent recovery copy, add checkout-completed exit filters, and protect margins with smart conditional splits.',
    suitableFor:
      'Shopify, WooCommerce, and custom e-commerce stores looking to recover lost checkout intent cleanly.',
    challenges: [
      'Immediately offering a 15% discount in Email #1 and eroding margins',
      'Sending cart emails to shoppers who already completed their purchase',
      'Broken dynamic product links failing to restore the shopper’s cart',
    ],
    capabilities: [
      { title: 'Dynamic Cart & Checkout Links', description: 'Display exact abandoned items and one-click return URLs.' },
      { title: 'Margin-Safe Conditional Splits', description: 'Differentiate first-time browsers from repeat discount seekers.' },
      { title: 'Purchase-Exit Guardrails', description: 'Cancel remaining emails immediately upon order placement.' },
    ],
    process: [
      { title: 'Checkout & ESP Check', description: 'Verify Checkout Started / Added to Cart event accuracy.' },
      { title: '2–3 Step Sequence Design', description: 'Write helpful reminder, FAQ, and closing touch.' },
      { title: 'Live Test & Launch', description: 'Test dynamic links, exclusions, and mobile rendering.' },
    ],
    differentiation:
      'Abandoned Cart Email Marketing targets high-intent checkout drop-offs in e-commerce, distinct from broader Automated Email Sequences.',
    pricingFactors: [
      'ESP platform (Klaviyo, Shopify Email, etc.)',
      'Conditional splitting (cart value, first-time vs. repeat buyer)',
    ],
    faqs: [
      { q: 'Do we have to offer a discount in abandoned cart emails?', a: 'No. Many stores recover carts effectively with a clean reminder plus shipping/return reassurance—saving incentives only for selective high-value segments if desired.' },
    ],
    related: [
      { title: 'E-commerce CRO', description: 'Fix checkout friction before shoppers abandon.', href: '/services/ecommerce-conversion-optimization' },
      { title: 'Automated Email Sequences', description: 'Add welcome and post-purchase flows.', href: '/services/email-automation' },
      { title: 'Shopify Marketing', description: 'Full-funnel Shopify customer growth.', href: '/services/shopify-marketing' },
      { title: 'Meta Catalog Advertising', description: 'Pair cart emails with dynamic Meta retargeting.', href: '/services/meta-catalog-ads' },
    ],
  },
};
