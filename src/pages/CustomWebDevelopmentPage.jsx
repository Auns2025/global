import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Code2,
  Database,
  GitBranch,
  Layers,
  Lock,
  MessageCircle,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import {
  CONTACT_ROUTE,
  SERVICES_ROUTE,
  SHOPIFY_ROUTE,
  WORDPRESS_ROUTE,
  navigateTo,
} from '../utils/navigation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const GLOBAL_WHATSAPP_URL =
  'https://wa.me/97141234567?text=Hello%20Optimizers%20Global%20Team%2C%20I%20would%20like%20to%20discuss%20custom%20web%20development%20services.';

const HERO_WORKSPACE_TABS = [
  {
    id: 'workspace',
    label: 'Operations View',
    badge: 'Illustrative Demo Workspace',
    summary: 'Unified workflow queue, role permissions & approval tracking',
    rows: [
      { id: 'REQ-204', title: 'Vendor Onboarding Flow', owner: 'Operations Team', status: 'In Review' },
      { id: 'REQ-205', title: 'Client Portal Access Rule', owner: 'Account Lead', status: 'Approved' },
      { id: 'REQ-206', title: 'ERP Webhook Sync', owner: 'Systems Layer', status: 'Active' },
    ],
    metrics: [
      { label: 'Active Modules', value: '06' },
      { label: 'API Endpoints', value: '14' },
      { label: 'User Roles', value: '04' },
    ],
  },
  {
    id: 'portal',
    label: 'Client Portal',
    badge: 'Illustrative Portal View',
    summary: 'Controlled client access for requests, documents & status updates',
    rows: [
      { id: 'DOC-118', title: 'Service Scope & Milestones', owner: 'Client Admin', status: 'Shared' },
      { id: 'TKT-092', title: 'Custom Export Request', owner: 'Portal User', status: 'Assigned' },
      { id: 'INV-410', title: 'Billing & Handover Record', owner: 'Finance Role', status: 'Verified' },
    ],
    metrics: [
      { label: 'Access Tier', value: 'RBAC' },
      { label: 'Audit Trail', value: 'Enabled' },
      { label: 'SSO Ready', value: 'OAuth 2' },
    ],
  },
  {
    id: 'api',
    label: 'API Layer',
    badge: 'Illustrative Integration View',
    summary: 'Structured data exchange between frontend, database & external tools',
    rows: [
      { id: 'POST', title: '/v1/bookings/availability', owner: 'Scheduling Engine', status: '200 OK' },
      { id: 'GET', title: '/v1/crm/account-sync', owner: 'CRM Connector', status: '200 OK' },
      { id: 'HOOK', title: '/v1/webhooks/payment-event', owner: 'Gateway Listener', status: 'Verified' },
    ],
    metrics: [
      { label: 'Auth', value: 'Token' },
      { label: 'Schema', value: 'REST' },
      { label: 'Validation', value: 'Strict' },
    ],
  },
];

const WHEN_SCENARIOS = [
  {
    number: '01',
    title: 'Complex Business Workflows',
    description:
      'Your organization follows specialized processes that require custom approval flows, task logic or automated actions.',
  },
  {
    number: '02',
    title: 'Role-Based Customer Portals',
    description:
      'Different users need secure access to different information, services or account functions.',
  },
  {
    number: '03',
    title: 'Advanced Booking Systems',
    description:
      'Availability, reservations, scheduling rules or service allocation require custom logic.',
  },
  {
    number: '04',
    title: 'Multiple System Integrations',
    description:
      'Your application needs to exchange information with CRMs, ERPs, payment services or other software systems.',
  },
  {
    number: '05',
    title: 'Internal Operations Platforms',
    description:
      'Your team needs a dedicated dashboard for managing workflows, records, tasks or operational information.',
  },
  {
    number: '06',
    title: 'New Digital Products',
    description:
      'You want to build a web application or software product with functionality that goes beyond a typical business website.',
  },
];

const CUSTOM_CAPABILITIES = [
  {
    number: '01',
    title: 'Custom Website Development',
    description:
      'Develop brand-specific websites with tailored layouts, interactions and functionality beyond standard template configurations.',
    deliverables: ['Bespoke UI architecture', 'Tailored page structures', 'Performance-minded frontend'],
  },
  {
    number: '02',
    title: 'Web Application Development',
    description:
      'Build browser-based applications with specialized interfaces, user workflows and business logic.',
    deliverables: ['Interactive workflows', 'State & session handling', 'Role-aware views'],
  },
  {
    number: '03',
    title: 'Frontend Development',
    description:
      'Develop responsive user interfaces using suitable modern web technologies, component architectures and accessibility practices.',
    deliverables: ['Component systems', 'Responsive layouts', 'Accessible controls'],
  },
  {
    number: '04',
    title: 'Backend Development',
    description:
      'Implement server-side application logic, authentication, business workflows and data handling according to project requirements.',
    deliverables: ['Authentication & permissions', 'Validation & business rules', 'Structured endpoints'],
  },
  {
    number: '05',
    title: 'Database Design & Development',
    description:
      'Plan and implement suitable data structures using relational or document databases based on the application’s needs.',
    deliverables: ['Normalized data models', 'Indexing & query planning', 'Migration structure'],
  },
  {
    number: '06',
    title: 'API Development & Integration',
    description:
      'Create or integrate APIs that allow applications and external platforms to communicate.',
    deliverables: ['RESTful endpoints', 'Webhook handlers', 'Third-party connectors'],
  },
  {
    number: '07',
    title: 'Custom Admin Dashboards',
    description:
      'Develop operational interfaces for managing data, users, workflows and business activities.',
    deliverables: ['Data tables & filters', 'Approval & status views', 'Exportable records'],
  },
  {
    number: '08',
    title: 'Customer & Client Portals',
    description:
      'Create controlled-access portals for customer accounts, client information, service requests and relevant interactions.',
    deliverables: ['Account sign-in', 'Request submissions', 'Document & status tracking'],
  },
  {
    number: '09',
    title: 'Custom Booking & Scheduling Systems',
    description:
      'Build scheduling workflows, availability logic and booking experiences tailored to supported business requirements.',
    deliverables: ['Custom availability rules', 'Slot allocation logic', 'Confirmation workflows'],
  },
  {
    number: '10',
    title: 'CRM & Business System Integrations',
    description:
      'Connect relevant software systems to reduce disconnected processes and improve data flow.',
    deliverables: ['CRM record syncing', 'Lead & intake routing', 'Error-handled sync jobs'],
  },
  {
    number: '11',
    title: 'SaaS & Digital Product Development',
    description:
      'Support suitable web-based software products through appropriate architecture, functionality and deployment planning.',
    deliverables: ['Multi-user architecture', 'Account & workspace isolation', 'Iterative release planning'],
  },
  {
    number: '12',
    title: 'Deployment, Documentation & Support',
    description:
      'Prepare applications for suitable hosting environments, document relevant systems and provide agreed handover or maintenance services.',
    deliverables: ['Environment setup', 'Technical documentation', 'Structured handover'],
  },
];

const CUSTOM_SOLUTIONS = [
  {
    id: 'client-portals',
    number: '01',
    title: 'Client Portals',
    description:
      'Secure interfaces where clients can access relevant information, submit requests or interact with services.',
    previewTitle: 'Client Workspace — Account #408',
    previewType: 'portal',
    items: [
      { label: 'Project Brief & Scope', meta: 'Updated 2h ago', tag: 'Shared' },
      { label: 'Service Request #19', meta: 'Assigned to Delivery', tag: 'Open' },
      { label: 'Technical Handover Pack', meta: 'PDF + Repo Guide', tag: 'Ready' },
    ],
  },
  {
    id: 'booking-platforms',
    number: '02',
    title: 'Booking Platforms',
    description:
      'Custom booking and scheduling workflows involving availability, appointments, rules and confirmation processes.',
    previewTitle: 'Resource & Slot Allocation',
    previewType: 'booking',
    items: [
      { label: '09:30 – 10:30 · Consultation Room A', meta: 'Rule: 15m buffer', tag: 'Available' },
      { label: '11:00 – 12:00 · Specialist Team B', meta: 'Auto-assigned', tag: 'Reserved' },
      { label: '14:00 – 15:00 · Multi-Timezone Slot', meta: 'UTC+4 / UTC+0 sync', tag: 'Available' },
    ],
  },
  {
    id: 'admin-dashboards',
    number: '03',
    title: 'Admin Dashboards',
    description:
      'Centralized interfaces for managing business information, workflows and operational tasks.',
    previewTitle: 'Operations Control Table',
    previewType: 'dashboard',
    items: [
      { label: 'Pending Approvals', meta: '7 records awaiting review', tag: 'Queue' },
      { label: 'User Role Matrix', meta: 'Admin · Manager · Viewer', tag: '4 Roles' },
      { label: 'Activity Audit Log', meta: 'Timestamped state changes', tag: 'Tracked' },
    ],
  },
  {
    id: 'crm-systems',
    number: '04',
    title: 'CRM Systems',
    description:
      'Custom customer relationship workflows or integrations with existing CRM platforms.',
    previewTitle: 'Pipeline & Account Sync',
    previewType: 'crm',
    items: [
      { label: 'Inbound Qualification', meta: 'Auto-routed by service line', tag: 'Stage 1' },
      { label: 'Technical Discovery', meta: 'Synced with calendar & notes', tag: 'Stage 2' },
      { label: 'Proposal & Scope Review', meta: 'Linked to document vault', tag: 'Stage 3' },
    ],
  },
  {
    id: 'marketplace-platforms',
    number: '05',
    title: 'Marketplace Platforms',
    description:
      'Multi-user platforms involving listings, transactions, account roles and suitable moderation or administrative workflows.',
    previewTitle: 'Multi-Role Listing & Moderation',
    previewType: 'marketplace',
    items: [
      { label: 'Provider Verification Queue', meta: 'Document check & approval', tag: 'Moderation' },
      { label: 'Structured Catalog Schema', meta: 'Custom attributes & filters', tag: 'Indexed' },
      { label: 'Order & Payout Routing', meta: 'Configured gateway hooks', tag: 'Tracked' },
    ],
  },
  {
    id: 'business-tools',
    number: '06',
    title: 'Business Management Tools',
    description:
      'Purpose-built systems that support internal data, approvals, reporting or operational processes.',
    previewTitle: 'Internal Approval & Record Engine',
    previewType: 'tools',
    items: [
      { label: 'Department Intake Forms', meta: 'Conditional field validation', tag: 'Active' },
      { label: 'Multi-Step Sign-Off', meta: 'Manager -> Finance -> Ops', tag: 'Workflow' },
      { label: 'Structured CSV / PDF Export', meta: 'Scheduled or on-demand', tag: 'Ready' },
    ],
  },
  {
    id: 'api-apps',
    number: '07',
    title: 'API-Connected Applications',
    description:
      'Applications that connect with external services and exchange information using supported interfaces.',
    previewTitle: 'Service Bus & Webhook Monitor',
    previewType: 'api',
    items: [
      { label: 'CRM <-> Web App Sync', meta: 'Bidirectional REST payload', tag: 'Connected' },
      { label: 'Payment Gateway Events', meta: 'Signed webhook verification', tag: 'Verified' },
      { label: 'Notification Dispatch', meta: 'Email & transactional triggers', tag: 'Queued' },
    ],
  },
  {
    id: 'custom-calculators',
    number: '08',
    title: 'Custom Calculators & Tools',
    description:
      'Interactive tools that help users estimate costs, configure services or process business-specific inputs.',
    previewTitle: 'Interactive Configuration Estimator',
    previewType: 'calculator',
    items: [
      { label: 'Input Parameters', meta: 'Units, tiers & region rules', tag: 'Step 1' },
      { label: 'Conditional Logic Engine', meta: 'Transparent formula rules', tag: 'Step 2' },
      { label: 'Summary & Inquiry Handoff', meta: 'Pre-fills consultation brief', tag: 'Step 3' },
    ],
  },
];

const TECH_STACK_GROUPS = [
  {
    category: 'Frontend',
    note: 'Component-driven interfaces, responsive layouts and accessible client experiences.',
    items: [
      { name: 'React', role: 'UI Components', mark: 'react' },
      { name: 'Next.js', role: 'SSR / App Routing', mark: 'nextjs' },
      { name: 'TypeScript', role: 'Typed Logic', mark: 'ts' },
      { name: 'Tailwind CSS', role: 'Design Systems', mark: 'tailwind' },
    ],
  },
  {
    category: 'Backend',
    note: 'Server-side business logic, authentication, validation and API orchestration.',
    items: [
      { name: 'Node.js', role: 'Runtime & APIs', mark: 'node' },
      { name: 'Express', role: 'HTTP Services', mark: 'express' },
      { name: 'PHP / Laravel', role: 'Web Backends', mark: 'laravel' },
      { name: 'Python', role: 'Data & Services', mark: 'python' },
    ],
  },
  {
    category: 'Databases',
    note: 'Relational and document data layers selected around query patterns and integrity.',
    items: [
      { name: 'PostgreSQL', role: 'Relational Data', mark: 'postgres' },
      { name: 'MySQL', role: 'Structured SQL', mark: 'mysql' },
      { name: 'MongoDB', role: 'Document Store', mark: 'mongo' },
      { name: 'Redis', role: 'Caching where justified', mark: 'redis' },
    ],
  },
  {
    category: 'Integrations',
    note: 'Structured connectivity with external platforms, identity and payment services.',
    items: [
      { name: 'REST APIs', role: 'Service Contracts', mark: 'api' },
      { name: 'Webhooks', role: 'Event Listeners', mark: 'webhook' },
      { name: 'CRM & ERP', role: 'System Sync', mark: 'crm' },
      { name: 'Auth & Payments', role: 'Verified Providers', mark: 'auth' },
    ],
  },
];

const PLATFORM_COLUMNS = [
  {
    id: 'wordpress',
    title: 'WordPress',
    route: WORDPRESS_ROUTE,
    linkLabel: 'Explore WordPress Development',
    appropriateFor: [
      'Business websites',
      'Content publishing platforms',
      'Service-based websites',
      'Standard CMS requirements',
      'WooCommerce implementations',
    ],
    considerations: [
      'Theme and plugin architecture',
      'Hosting responsibilities',
      'Content management',
      'Maintenance needs',
    ],
  },
  {
    id: 'shopify',
    title: 'Shopify',
    route: SHOPIFY_ROUTE,
    linkLabel: 'Explore Shopify Development',
    appropriateFor: [
      'Online stores',
      'Product catalogs',
      'Hosted commerce operations',
      'Standard e-commerce workflows',
      'Supported commerce integrations',
    ],
    considerations: [
      'Shopify plans',
      'Platform-specific limitations',
      'Supported checkout capabilities',
      'Provider availability',
    ],
  },
  {
    id: 'custom',
    title: 'Custom Development',
    route: null,
    linkLabel: 'Current Page',
    appropriateFor: [
      'Specialized web applications',
      'Complex workflows',
      'Purpose-built portals',
      'Custom business systems',
      'Advanced integrations',
      'Unique application functionality',
    ],
    considerations: [
      'Development complexity',
      'Hosting',
      'Maintenance',
      'Security',
      'Ongoing engineering requirements',
    ],
  },
];

const ARCHITECTURE_PILLARS = [
  {
    title: 'Application Architecture',
    points: [
      'Modular components & clear separation of responsibilities',
      'Appropriate API design & maintainable business logic',
      'Suitable infrastructure & documented technical decisions',
    ],
  },
  {
    title: 'Security Practices',
    points: [
      'Authentication, authorization & role-based permissions',
      'Input validation, secure data handling & secrets management',
      'Dependency maintenance & security testing (without claiming immunity)',
    ],
  },
  {
    title: 'Performance',
    points: [
      'Efficient rendering & optimized asset delivery',
      'Appropriate caching & database query performance',
      'Network efficiency & Core Web Vitals for public-facing experiences',
    ],
  },
  {
    title: 'Scalability',
    points: [
      'Depends on architecture, infrastructure, data access patterns & operations',
      'Planned realistically around expected load rather than assuming infinite scale',
    ],
  },
  {
    title: 'Maintainability',
    points: [
      'Organized codebases, documentation & testing',
      'Monitoring, dependency management & structured handover practices',
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Requirements',
    description:
      'We discuss your objectives, intended users, workflows, essential features, integrations and technical constraints.',
  },
  {
    step: '02',
    title: 'Solution Architecture',
    description:
      'We evaluate suitable frameworks, system structure, data requirements, APIs and infrastructure needs.',
  },
  {
    step: '03',
    title: 'UI/UX Design & Prototyping',
    description:
      'We plan user journeys, information architecture, wireframes and interfaces for review before full implementation.',
  },
  {
    step: '04',
    title: 'Frontend & Backend Development',
    description:
      'We implement approved functionality and build the relevant application components according to the agreed technical scope.',
  },
  {
    step: '05',
    title: 'Quality Assurance & Security Review',
    description:
      'We test user workflows, responsiveness, integrations, data handling, relevant security controls and expected performance.',
  },
  {
    step: '06',
    title: 'Deployment, Documentation & Handover',
    description:
      'We prepare the application for production, document the agreed system components and arrange appropriate access, handover and ongoing support.',
  },
];

const HANDOVER_DELIVERABLES = [
  'Approved source-code deliverables',
  'Repository access',
  'Deployment information',
  'Database documentation',
  'Technical setup instructions',
  'Relevant administrator credentials',
  'API integration documentation',
  'Agreed maintenance guidance',
];

const WHY_OPTIMIZERS = [
  {
    number: '01',
    title: 'Requirements Before Code',
    description: 'We focus on understanding the problem before recommending a development approach.',
  },
  {
    number: '02',
    title: 'Business-Focused UX',
    description: 'Interfaces are planned around the tasks and needs of real users.',
  },
  {
    number: '03',
    title: 'Full-Stack Perspective',
    description: 'We consider frontend experiences, backend logic, data structures and integrations together.',
  },
  {
    number: '04',
    title: 'Practical Architecture',
    description: 'Technical decisions reflect the project’s requirements, complexity and maintenance needs.',
  },
  {
    number: '05',
    title: 'Transparent Communication',
    description: 'We aim to establish clear deliverables, review points and responsibilities.',
  },
  {
    number: '06',
    title: 'Long-Term Thinking',
    description: 'We consider documentation, maintainability and future development when planning the solution.',
  },
];

const PRICING_FACTORS = [
  { title: 'Functionality', description: 'Number and complexity of features.' },
  { title: 'User Roles', description: 'Authentication, access rules and permissions.' },
  { title: 'UI/UX Complexity', description: 'Custom layouts, workflows and interaction design.' },
  { title: 'Backend Requirements', description: 'Business logic, data processing and integrations.' },
  { title: 'Database Architecture', description: 'Data structures, performance needs and operational complexity.' },
  { title: 'APIs & Third-Party Services', description: 'External integrations and provider limitations.' },
  { title: 'Hosting & Infrastructure', description: 'Deployment environment, storage, monitoring and operational requirements.' },
  { title: 'Maintenance', description: 'Ongoing updates, monitoring and support.' },
];

const TIMELINE_STAGES = [
  { stage: '01', name: 'Requirements', note: 'Workflows, user roles & technical scope' },
  { stage: '02', name: 'Architecture', note: 'Data models, APIs & stack decisions' },
  { stage: '03', name: 'Design', note: 'Wireframes, UI system & prototypes' },
  { stage: '04', name: 'Development', note: 'Frontend, backend & integrations' },
  { stage: '05', name: 'Testing', note: 'QA, responsiveness & security checks' },
  { stage: '06', name: 'Deployment', note: 'Production release, docs & handover' },
];

const CUSTOM_FAQS = [
  {
    id: 'custom-faq-01',
    question: 'What is custom web development?',
    answer:
      'Custom web development involves building websites, applications or digital systems around specific business requirements. It may include custom user interfaces, backend logic, databases, APIs and integrations rather than relying entirely on a standard website platform.',
  },
  {
    id: 'custom-faq-02',
    question: 'When should I choose custom development instead of WordPress?',
    answer:
      'Custom development is worth considering when a project requires specialized workflows, complex application logic, unique user roles or integrations that cannot be implemented effectively with WordPress or existing solutions.',
  },
  {
    id: 'custom-faq-03',
    question: 'What is the difference between a custom website and a web application?',
    answer:
      'A custom website generally focuses on presenting content and enabling relevant visitor interactions. A web application often includes more complex functionality such as authenticated user accounts, data processing, dashboards, workflows or business operations.',
  },
  {
    id: 'custom-faq-04',
    question: 'Can Optimizers Global build custom web applications?',
    answer:
      'Yes. Custom web applications, portals, dashboards, integrations and business-focused digital systems are among the stated development capabilities. Specific functionality is defined during discovery and technical scoping.',
  },
  {
    id: 'custom-faq-05',
    question: 'What technologies are used for custom development?',
    answer:
      'Technology choices depend on project requirements. Common options may include React or Next.js for frontend work, suitable backend frameworks such as Node.js or Laravel, and databases such as PostgreSQL, MySQL or MongoDB. The final stack should be selected based on the application.',
  },
  {
    id: 'custom-faq-06',
    question: 'Can you integrate third-party APIs and business software?',
    answer:
      'Custom applications can be designed to integrate with compatible third-party systems through available APIs and supported integration methods. Feasibility depends on provider access, documentation, permissions and project requirements.',
  },
  {
    id: 'custom-faq-07',
    question: 'Can you develop client portals and dashboards?',
    answer:
      'Yes. Custom portal and dashboard solutions can be planned around user roles, permissions, business data and relevant workflows, subject to the agreed project scope.',
  },
  {
    id: 'custom-faq-08',
    question: 'How much does custom web development cost?',
    answer:
      'Costs vary depending on functionality, UI/UX requirements, backend complexity, integrations, infrastructure and ongoing support. A project quotation is prepared after reviewing the requirements.',
  },
  {
    id: 'custom-faq-09',
    question: 'How long does a custom web application take to build?',
    answer:
      'The timeline depends on project complexity, approved features, integrations, design approvals and testing requirements. A realistic delivery schedule is established during technical discovery.',
  },
  {
    id: 'custom-faq-10',
    question: 'Will I own the source code?',
    answer:
      'Source-code ownership and handover are governed by the agreed contract, including payment terms, pre-existing intellectual property and third-party licenses. Deliverables and access should be clearly defined before work begins.',
  },
  {
    id: 'custom-faq-11',
    question: 'Are custom websites more secure and faster than CMS websites?',
    answer:
      'Not automatically. Security and performance depend on architecture, implementation, infrastructure, testing and ongoing maintenance. Both custom-built systems and CMS-based websites can perform well when developed responsibly.',
  },
  {
    id: 'custom-faq-12',
    question: 'Do you provide maintenance after deployment?',
    answer:
      'Maintenance, monitoring and ongoing development support may be available according to the agreed project scope. Support responsibilities should be specified before launch.',
  },
];

const RELATED_SERVICES = [
  {
    title: 'WordPress Development',
    description:
      'For businesses that need a flexible CMS-based website rather than specialized application functionality.',
    href: WORDPRESS_ROUTE,
    cta: 'Explore WordPress Development',
  },
  {
    title: 'Shopify Development',
    description:
      'For businesses that need a managed e-commerce platform with established commerce workflows.',
    href: SHOPIFY_ROUTE,
    cta: 'Explore Shopify Development',
  },
  {
    title: 'SEO Services',
    description:
      'Support public-facing websites through technical SEO, useful content and search visibility strategy.',
    href: `${SERVICES_ROUTE}#seo`,
    cta: 'Explore SEO Services',
  },
  {
    title: 'Lead Generation',
    description:
      'Connect suitable digital experiences with lead capture, campaign strategy and customer follow-up.',
    href: `${SERVICES_ROUTE}#lead-generation`,
    cta: 'Explore Lead Generation',
  },
];

function TechLogoMark({ mark }) {
  switch (mark) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#3DADEC" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" fill="none" stroke="#3DADEC" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" fill="none" stroke="#3DADEC" strokeWidth="1.6" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" fill="none" stroke="#3DADEC" strokeWidth="1.6" transform="rotate(120 16 16)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#171717" />
          <path d="M11.5 21V11l10.2 13M20.5 11v7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'ts':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#3178C6" />
          <text x="16" y="21.5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Montserrat, sans-serif">
            TS
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path
            d="M16 9c-3.5 0-5.7 1.8-6.6 5.2 1.3-1.7 2.9-2.4 4.6-1.9 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.8 6 2.8 3.5 0 5.7-1.8 6.6-5.2-1.3 1.7-2.9 2.4-4.6 1.9-1-.2-1.7-1-2.5-1.8C20.7 10.5 19.2 9 16 9Zm-6.6 7.8c-3.5 0-5.7 1.8-6.6 5.2 1.3-1.7 2.9-2.4 4.6-1.9 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.8 6 2.8 3.5 0 5.7-1.8 6.6-5.2-1.3 1.7-2.9 2.4-4.6 1.9-1-.2-1.7-1-2.5-1.8-1.3-1.3-2.8-2.8-6-2.8Z"
            fill="#3DADEC"
          />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <polygon points="16,4 27,10.2 27,21.8 16,28 5,21.8 5,10.2" fill="none" stroke="#363636" strokeWidth="2.2" />
          <text x="16" y="19.5" textAnchor="middle" fill="#E26D22" fontSize="9.5" fontWeight="800" fontFamily="Montserrat, sans-serif">
            JS
          </text>
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="4" fill="#FAF9F6" stroke="#363636" strokeWidth="1.8" />
          <text x="16" y="19.5" textAnchor="middle" fill="#171717" fontSize="9.5" fontWeight="800" fontFamily="Montserrat, sans-serif">
            EX
          </text>
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path d="M6 10l6-3.5L18 10v8l6-3.5V9.5L27 11v8.5l-9 5.2-6-3.5v-7.8L6 10Z" fill="none" stroke="#E26D22" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path d="M16 5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H9.9S6.5 9.1 6.5 14s3 4.7 3 4.7h1.8v-2.3s-.1-3 2.9-3h4.9s2.8 0 2.8-2.7V7.6S22.3 5 16 5Z" fill="#3DADEC" />
          <path d="M16 27c4.4 0 4.1-1.9 4.1-1.9v-2h-4.2v-.6h6.2s3.4.4 3.4-4.5-3-4.7-3-4.7h-1.8v2.3s.1 3-2.9 3h-4.9s-2.8 0-2.8 2.7v3.1S9.7 27 16 27Z" fill="#E26D22" />
        </svg>
      );
    case 'postgres':
      return <Database className="w-6 h-6 text-[#3178C6]" aria-hidden="true" />;
    case 'mysql':
      return <Database className="w-6 h-6 text-[#E26D22]" aria-hidden="true" />;
    case 'mongo':
      return <Layers className="w-6 h-6 text-[#363636]" aria-hidden="true" />;
    case 'redis':
      return <Server className="w-6 h-6 text-[#E26D22]" aria-hidden="true" />;
    case 'api':
      return <Code2 className="w-6 h-6 text-[#171717]" aria-hidden="true" />;
    case 'webhook':
      return <Workflow className="w-6 h-6 text-[#E26D22]" aria-hidden="true" />;
    case 'crm':
      return <GitBranch className="w-6 h-6 text-[#3DADEC]" aria-hidden="true" />;
    default:
      return <Lock className="w-6 h-6 text-[#363636]" aria-hidden="true" />;
  }
}

export default function CustomWebDevelopmentPage() {
  const pageRef = useRef(null);
  const [heroTab, setHeroTab] = useState(0);
  const [activeCapability, setActiveCapability] = useState(0);
  const [activeSolution, setActiveSolution] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState('custom');
  const [activeReason, setActiveReason] = useState(0);
  const [openFaqId, setOpenFaqId] = useState('custom-faq-01');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-cwd-hero-text]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-cwd-hero-visual]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const scrollSections = gsap.utils.toArray('[data-cwd-reveal]');
      scrollSections.forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.from('[data-cwd-arch-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#custom-architecture',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-cwd-process-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#custom-process',
          start: 'top 82%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const currentHeroTab = HERO_WORKSPACE_TABS[heroTab];
  const currentCapability = CUSTOM_CAPABILITIES[activeCapability];
  const currentSolution = CUSTOM_SOLUTIONS[activeSolution];

  const handleFaqToggle = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const scrollToCapabilities = (e) => {
    e.preventDefault();
    const el = document.getElementById('custom-included');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={pageRef}
      className="bg-[#FAF9F6] text-[#171717] font-sans select-text"
    >
      {/* SECTION 01: HERO */}
      <section
        id="custom-hero"
        className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            data-cwd-hero-text
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#626262] mb-6"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="hover:text-[#E26D22] transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(SERVICES_ROUTE);
              }}
              className="hover:text-[#E26D22] transition-colors"
            >
              Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#9A958D]" aria-hidden="true" />
            <span className="text-[#171717] font-semibold">Custom Web Development</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p
                data-cwd-hero-text
                className="text-[12px] sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-4"
              >
                CUSTOM WEB DEVELOPMENT
              </p>

              <h1
                data-cwd-hero-text
                className="text-[32px] sm:text-[42px] lg:text-[48px] xl:text-[52px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#171717] mb-6"
              >
                Custom Web Development Services
                <span className="block mt-1">Built Around Your Business.</span>
                <span className="block mt-1 text-[#E26D22]">Not a Template.</span>
              </h1>

              <p
                data-cwd-hero-text
                className="text-[16px] sm:text-[17px] leading-[1.7] text-[#363636] font-medium mb-4 max-w-2xl"
              >
                Some business ideas need more than a standard website builder or an off-the-shelf platform.
              </p>

              <p
                data-cwd-hero-text
                className="text-[15px] sm:text-[16px] leading-[1.75] text-[#626262] mb-5 max-w-2xl"
              >
                At Optimizers Global, we design and develop custom websites, web applications, client portals and digital systems shaped around your workflows, users and business goals. From frontend experiences to backend architecture, APIs and databases, we create solutions designed for practical performance, flexibility and long-term development.
              </p>

              <p
                data-cwd-hero-text
                className="text-[14px] sm:text-[15px] font-semibold text-[#171717] border-l-2 border-[#E26D22] pl-4 mb-8"
              >
                Unique requirements. Thoughtful architecture. Purpose-built digital experiences.
              </p>

              <div data-cwd-hero-text className="flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(CONTACT_ROUTE);
                  }}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-all duration-200 shadow-[0_8px_24px_rgba(226,109,34,0.28)]"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#custom-included"
                  onClick={scrollToCapabilities}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[14.5px] font-bold tracking-wide transition-colors"
                >
                  <span>Explore Our Capabilities</span>
                </a>
              </div>
            </div>

            {/* Right Editorial Application Showcase */}
            <div data-cwd-hero-visual className="lg:col-span-6 relative">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl shadow-[0_18px_50px_rgba(23,23,23,0.06)] overflow-hidden">
                {/* Browser Chrome */}
                <div className="px-4 py-3 bg-[#FAF9F6] border-b border-[#E8E5E0] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E26D22]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D8D4CC]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D8D4CC]" />
                    <span className="ml-2 text-[11px] font-semibold text-[#626262]">
                      app.workspace.demo
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#E26D22] bg-[#FAF9F6] border border-[#E8E5E0] px-2.5 py-0.5 rounded-full">
                    {currentHeroTab.badge}
                  </span>
                </div>

                {/* Interactive Module Switcher */}
                <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-[#E8E5E0] flex flex-wrap items-center gap-2">
                  {HERO_WORKSPACE_TABS.map((tab, idx) => {
                    const active = heroTab === idx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setHeroTab(idx)}
                        className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors ${
                          active
                            ? 'bg-[#171717] text-white'
                            : 'bg-[#FAF9F6] text-[#626262] hover:text-[#171717] border border-[#E8E5E0]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Application Workspace Body */}
                <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  {/* Sidebar */}
                  <div className="sm:col-span-4 bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-3.5 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#626262]">
                      Architecture Modules
                    </p>
                    {['Workflow Engine', 'User Roles', 'API Sync', 'Audit Logs'].map((item, i) => (
                      <div
                        key={item}
                        className={`px-3 py-2 rounded-lg text-[12px] font-semibold flex items-center justify-between ${
                          i === 0
                            ? 'bg-[#FFFFFF] text-[#171717] border border-[#E26D22]/40'
                            : 'text-[#626262]'
                        }`}
                      >
                        <span>{item}</span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            i === 0 ? 'bg-[#E26D22]' : 'bg-[#3DADEC]'
                          }`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Main View */}
                  <div className="sm:col-span-8 space-y-3.5">
                    <p className="text-[12.5px] font-medium text-[#626262]">
                      {currentHeroTab.summary}
                    </p>

                    <div className="grid grid-cols-3 gap-2.5">
                      {currentHeroTab.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-2.5"
                        >
                          <div className="text-[15px] font-extrabold text-[#171717]">{m.value}</div>
                          <div className="text-[11px] text-[#626262]">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="border border-[#E8E5E0] rounded-xl divide-y divide-[#E8E5E0]">
                      {currentHeroTab.rows.map((row) => (
                        <div
                          key={row.id}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]"
                        >
                          <div className="min-w-0">
                            <span className="font-bold text-[#E26D22] mr-2">{row.id}</span>
                            <span className="font-semibold text-[#171717]">{row.title}</span>
                          </div>
                          <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E8E5E0] text-[#363636]">
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile Companion Preview */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-3 sm:w-56 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-3.5 shadow-[0_14px_34px_rgba(23,23,23,0.08)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
                    Mobile Companion
                  </span>
                  <span className="text-[10px] font-semibold text-[#3DADEC]">Responsive UI</span>
                </div>
                <div className="space-y-1.5 text-[11.5px]">
                  <div className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E8E5E0] flex items-center justify-between">
                    <span className="font-semibold text-[#171717]">Approval Queue</span>
                    <span className="font-bold text-[#E26D22]">Ready</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E8E5E0] flex items-center justify-between">
                    <span className="font-semibold text-[#171717]">Portal Session</span>
                    <span className="font-semibold text-[#626262]">Role-Scoped</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: WHAT IS CUSTOM WEB DEVELOPMENT? */}
      <section
        id="custom-what-is"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Editorial Copy */}
            <div className="lg:col-span-7">
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
                UNDERSTANDING CUSTOM DEVELOPMENT
              </p>
              <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-6">
                Custom Web Development,
                <span className="block">Explained Simply.</span>
              </h2>

              <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#626262]">
                <p>
                  Custom web development is the process of designing and building a website, web application or digital system around specific requirements instead of relying entirely on the standard functionality of an existing website platform.
                </p>
                <p>
                  It may involve a custom frontend, backend services, databases, business logic, APIs and integrations that work together to support particular workflows.
                </p>
                <p>
                  For example, a business may need a booking platform with unique scheduling rules, a secure client portal, an internal operations dashboard or a web application that connects several existing systems.
                </p>
                <p>
                  Custom development can provide greater flexibility over how these experiences are designed and implemented. However, it also introduces responsibilities for technical maintenance, hosting, security and ongoing development.
                </p>
                <p className="text-[#171717] font-medium">
                  At Optimizers Global, our approach begins by understanding what the business actually needs. If WordPress, Shopify or an established solution meets the requirements more efficiently, that option should be considered before recommending a fully custom build.
                </p>
              </div>
            </div>

            {/* Conceptual Architecture + Highlights */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#626262] mb-4">
                  CONCEPTUAL SYSTEM LAYERS
                </p>
                <div className="space-y-3">
                  {[
                    { layer: '01 · Interface Layer', detail: 'Browser UI, responsive views & accessible workflows' },
                    { layer: '02 · Application & API Layer', detail: 'Authentication, permissions & business rules' },
                    { layer: '03 · Data & Integrations', detail: 'Structured database storage & external system sync' },
                  ].map((item, idx) => (
                    <div
                      key={item.layer}
                      className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-xl p-4 flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="text-[13px] font-bold text-[#171717]">{item.layer}</div>
                        <div className="text-[13px] text-[#626262] mt-0.5">{item.detail}</div>
                      </div>
                      <span
                        className={`shrink-0 w-2 h-2 rounded-full mt-1.5 ${
                          idx === 1 ? 'bg-[#E26D22]' : 'bg-[#3DADEC]'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E8E5E0] pt-6 space-y-5">
                {[
                  {
                    title: 'Purpose-Built Functionality',
                    text: 'Features designed around the business’s actual processes.',
                  },
                  {
                    title: 'Flexible Architecture',
                    text: 'Technical decisions guided by project requirements.',
                  },
                  {
                    title: 'Long-Term Maintainability',
                    text: 'Code, documentation and development practices designed to support future improvements.',
                  },
                ].map((h) => (
                  <div key={h.title} className="border-l-2 border-[#E26D22] pl-4">
                    <h3 className="text-[15.5px] font-bold text-[#171717]">{h.title}</h3>
                    <p className="text-[14px] text-[#626262] mt-1">{h.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: WHEN DO YOU NEED CUSTOM DEVELOPMENT? */}
      <section
        id="custom-when"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              WHEN A TEMPLATE ISN&apos;T ENOUGH
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              When Your Business Workflow
              <span className="block">Needs Its Own Technology.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              WordPress and Shopify are useful platforms for many websites and online stores. Custom development becomes worth considering when important requirements cannot be supported effectively through existing platform features, plugins or integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {WHEN_SCENARIOS.map((item) => (
              <div
                key={item.number}
                className="border-t-2 border-[#E26D22] pt-5"
              >
                <div className="text-[28px] font-extrabold text-[#E26D22] leading-none mb-3">
                  {item.number}
                </div>
                <h3 className="text-[18px] font-bold text-[#171717] mb-2">{item.title}</h3>
                <p className="text-[14.5px] leading-[1.65] text-[#626262]">{item.description}</p>
              </div>
            ))}
          </div>

          <p className="mt-12 pt-8 border-t border-[#E8E5E0] text-[16px] sm:text-[18px] font-bold text-[#171717] max-w-3xl">
            The right solution is not always the most customized one. It is the one that solves the business problem reliably.
          </p>
        </div>
      </section>

      {/* SECTION 04: CUSTOM WEB DEVELOPMENT SERVICES (12 CAPABILITIES) */}
      <section
        id="custom-included"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro + Active Detail */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
                WHAT WE BUILD
              </p>
              <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
                From Complex Ideas
                <span className="block">to Working Digital Products.</span>
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#626262] mb-6">
                Our custom web development capabilities bring frontend design, backend engineering, databases and integrations together around each project&apos;s requirements.
              </p>

              {/* Selected Capability Spotlight */}
              <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-5 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22] mb-1">
                  Selected Capability · {currentCapability.number}
                </div>
                <h3 className="text-[18px] font-bold text-[#171717] mb-2">
                  {currentCapability.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#626262] mb-3">
                  {currentCapability.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentCapability.deliverables.map((d) => (
                    <span
                      key={d}
                      className="text-[12px] font-semibold text-[#363636] bg-[#FFFFFF] border border-[#E8E5E0] px-2.5 py-1 rounded-full"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(CONTACT_ROUTE);
                }}
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
              >
                <span>Discuss Your Technical Requirements</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Right 12 Numbered Capabilities */}
            <div className="lg:col-span-7 divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
              {CUSTOM_CAPABILITIES.map((cap, idx) => {
                const isActive = activeCapability === idx;
                return (
                  <div
                    key={cap.number}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveCapability(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCapability(idx);
                      }
                    }}
                    className={`py-5 px-4 transition-colors cursor-pointer border-l-2 ${
                      isActive
                        ? 'border-[#E26D22] bg-[#FAF9F6]'
                        : 'border-transparent hover:bg-[#FAF9F6]/60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-[14px] font-extrabold mt-0.5 ${
                          isActive ? 'text-[#E26D22]' : 'text-[#626262]'
                        }`}
                      >
                        {cap.number}
                      </span>
                      <div>
                        <h3 className="text-[16.5px] font-bold text-[#171717] mb-1">
                          {cap.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.65] text-[#626262]">
                          {cap.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: CUSTOM DIGITAL SOLUTIONS (8 SOLUTIONS) */}
      <section
        id="custom-solutions"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              SOLUTIONS FOR REAL BUSINESS NEEDS
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              Different Problems.
              <span className="block">Purpose-Built Solutions.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              Custom development can be applied to many business workflows. The right architecture depends on the users, information, integrations and functionality involved.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Solution Selector Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CUSTOM_SOLUTIONS.map((sol, idx) => {
                const active = activeSolution === idx;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => setActiveSolution(idx)}
                    className={`text-left p-5 rounded-2xl border transition-all ${
                      active
                        ? 'bg-[#FFFFFF] border-[#E26D22] shadow-[0_8px_24px_rgba(23,23,23,0.05)]'
                        : 'bg-[#FFFFFF] border-[#E8E5E0] hover:border-[#171717]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] font-extrabold text-[#E26D22]">
                        SOLUTION {sol.number}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          active ? 'bg-[#E26D22]' : 'bg-[#D8D4CC]'
                        }`}
                      />
                    </div>
                    <h3 className="text-[16px] font-bold text-[#171717] mb-1.5">{sol.title}</h3>
                    <p className="text-[13.5px] leading-[1.6] text-[#626262]">{sol.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Solution Preview Window */}
            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl overflow-hidden lg:sticky lg:top-28">
              <div className="px-5 py-3.5 bg-[#FAF9F6] border-b border-[#E8E5E0] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
                    {currentSolution.number} · {currentSolution.title}
                  </span>
                  <h3 className="text-[15px] font-bold text-[#171717]">
                    {currentSolution.previewTitle}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-[#626262] border border-[#E8E5E0] bg-[#FFFFFF] px-2.5 py-0.5 rounded-full">
                  Demo UI
                </span>
              </div>

              <div className="p-5 space-y-3">
                <p className="text-[13.5px] text-[#626262] leading-[1.6]">
                  {currentSolution.description}
                </p>

                <div className="divide-y divide-[#E8E5E0] border border-[#E8E5E0] rounded-xl bg-[#FAF9F6]">
                  {currentSolution.items.map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-[13.5px] font-bold text-[#171717]">{item.label}</div>
                        <div className="text-[12px] text-[#626262]">{item.meta}</div>
                      </div>
                      <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E8E5E0] text-[#E26D22]">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-[11.5px] text-[#626262] pt-1">
                  Illustrative interface preview for capability demonstration. Actual workflows are scoped around your requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: TECHNOLOGY STACK */}
      <section
        id="custom-tech"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              TECHNOLOGIES &amp; ARCHITECTURE
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              The Right Technology
              <span className="block">for the Right Requirements.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              Choosing a technology stack is an architectural decision, not a branding exercise. We consider project complexity, developer experience, long-term maintenance, data requirements, integration needs and deployment environment before recommending technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECH_STACK_GROUPS.map((group) => (
              <div
                key={group.category}
                className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E8E5E0]">
                  <h3 className="text-[18px] font-bold text-[#171717]">{group.category}</h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
                    Potential Stack
                  </span>
                </div>
                <p className="text-[13.5px] text-[#626262] mb-5">{group.note}</p>

                <div className="grid grid-cols-2 gap-3">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-xl p-3.5 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#E8E5E0] flex items-center justify-center shrink-0">
                        <TechLogoMark mark={tech.mark} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-bold text-[#171717] truncate">
                          {tech.name}
                        </div>
                        <div className="text-[11.5px] text-[#626262] truncate">{tech.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: CUSTOM DEVELOPMENT VS WORDPRESS VS SHOPIFY */}
      <section
        id="custom-comparison"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              CHOOSING THE RIGHT PLATFORM
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              Custom Code, WordPress or Shopify?
              <span className="block">Choose Based on What You Need.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              Different platforms solve different problems. The most practical choice depends on how the website or application must function, how it will be maintained and what resources are available.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PLATFORM_COLUMNS.map((col) => {
              const isSelected = selectedPlatform === col.id;
              return (
                <div
                  key={col.id}
                  onClick={() => setSelectedPlatform(col.id)}
                  className={`bg-[#FFFFFF] rounded-2xl p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#E26D22] shadow-[0_10px_30px_rgba(226,109,34,0.08)]'
                      : 'border-[#E8E5E0] hover:border-[#171717]/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E8E5E0]">
                      <h3 className="text-[20px] font-extrabold text-[#171717]">{col.title}</h3>
                      {isSelected && (
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
                          Selected
                        </span>
                      )}
                    </div>

                    <p className="text-[12px] font-bold uppercase tracking-wider text-[#626262] mb-2.5">
                      Appropriate for
                    </p>
                    <ul className="space-y-2 mb-6">
                      {col.appropriateFor.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-[14px] text-[#171717]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E26D22] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-[12px] font-bold uppercase tracking-wider text-[#626262] mb-2.5">
                      Considerations
                    </p>
                    <ul className="space-y-2 mb-6">
                      {col.considerations.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-[14px] text-[#626262]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3DADEC] mt-2 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E8E5E0]">
                    {col.route ? (
                      <a
                        href={col.route}
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          navigateTo(col.route);
                        }}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
                      >
                        <span>{col.linkLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#E26D22]">
                        <span>{col.linkLabel}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-10 text-[16px] font-bold text-[#171717]">
            We recommend technology based on the project—not the platform we would prefer to sell.
          </p>
        </div>
      </section>

      {/* SECTION 08: ARCHITECTURE, SECURITY & PERFORMANCE */}
      <section
        id="custom-architecture"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              BUILT ON STRONG FOUNDATIONS
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              Thoughtful Architecture.
              <span className="block">Reliable Digital Experiences.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              Custom development creates opportunities for specialized functionality, but long-term success depends on careful engineering decisions. We approach architecture, performance, security and maintainability as connected project considerations.
            </p>
          </div>

          {/* Architectural Flow Diagram */}
          <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#626262]">
                CONCEPTUAL APPLICATION DATA FLOW
              </span>
              <span className="text-[12px] font-semibold text-[#E26D22]">
                Separated Responsibilities · Validated Boundaries
              </span>
            </div>

            <div className="relative">
              <div
                data-cwd-arch-line
                className="hidden lg:block absolute top-1/2 left-8 right-8 h-[2px] bg-[#E26D22]/40 -translate-y-1/2"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    step: '01',
                    title: 'User Interface',
                    sub: 'Responsive React / Web Views, Validation & Accessibility',
                  },
                  {
                    step: '02',
                    title: 'API Layer',
                    sub: 'Auth Checks, Rate Controls & Structured Endpoints',
                  },
                  {
                    step: '03',
                    title: 'Business Logic',
                    sub: 'Workflow Rules, Permissions & State Transitions',
                  },
                  {
                    step: '04',
                    title: 'Database / Integrations',
                    sub: 'Indexed Storage, Backups & External Webhooks',
                  },
                ].map((node) => (
                  <div
                    key={node.step}
                    className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-xl p-4 relative"
                  >
                    <div className="text-[11px] font-extrabold text-[#E26D22] mb-1">
                      NODE {node.step}
                    </div>
                    <div className="text-[15px] font-bold text-[#171717] mb-1">{node.title}</div>
                    <div className="text-[12.5px] leading-[1.55] text-[#626262]">{node.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5 Engineering Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-[#E8E5E0] rounded-2xl p-6 bg-[#FAF9F6]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                  <h3 className="text-[17px] font-bold text-[#171717]">{pillar.title}</h3>
                </div>
                <ul className="space-y-2 text-[14px] leading-[1.6] text-[#626262]">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3DADEC] mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09: OUR DEVELOPMENT PROCESS (6 STAGES) */}
      <section
        id="custom-process"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              HOW WE DEVELOP
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              From Initial Requirements
              <span className="block">to a Working Digital Product.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              Custom development benefits from a structured process that aligns business needs, technical decisions and delivery milestones.
            </p>
          </div>

          <div className="relative">
            <div
              data-cwd-process-line
              className="hidden lg:block h-[2px] bg-[#E26D22]/45 mb-8"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[24px] font-extrabold text-[#E26D22]">{item.step}</span>
                    <span className="h-[2px] w-8 bg-[#E8E5E0]" aria-hidden="true" />
                  </div>
                  <h3 className="text-[17px] font-bold text-[#171717] mb-2">{item.title}</h3>
                  <p className="text-[14px] leading-[1.65] text-[#626262]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: SOURCE CODE OWNERSHIP & HANDOVER */}
      <section
        id="custom-ownership"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
                OWNERSHIP &amp; CONTINUITY
              </p>
              <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-5">
                Built for Your Business.
                <span className="block">Documented for What Comes Next.</span>
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#626262] mb-4">
                Custom development should be supported by clear agreements around project deliverables, access, documentation and ongoing maintenance. We believe these expectations should be discussed before development begins.
              </p>
              <p className="text-[14.5px] leading-[1.7] text-[#626262] mb-6">
                Actual ownership depends on signed agreements, payment completion, pre-existing intellectual property, third-party packages, open-source licenses, hosting agreements and software subscriptions.
              </p>
              <p className="text-[15px] font-bold text-[#171717] bg-[#FAF9F6] border-l-2 border-[#E26D22] p-4 rounded-r-xl">
                Ownership, licensing and handover responsibilities are defined in the applicable project agreement, so clients know what they will receive before development begins.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E8E5E0]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
                    REPOSITORY &amp; HANDOVER CHECKLIST
                  </span>
                  <h3 className="text-[17px] font-bold text-[#171717]">
                    Depending on the Agreement, Handover May Include
                  </h3>
                </div>
                <GitBranch className="w-5 h-5 text-[#363636]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HANDOVER_DELIVERABLES.map((item) => (
                  <div
                    key={item}
                    className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-xl px-4 py-3 text-[13.5px] font-semibold text-[#171717] flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E26D22] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: WHY OPTIMIZERS GLOBAL? */}
      <section
        id="custom-why-us"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
                WHY WORK WITH US
              </p>
              <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
                Business Understanding.
                <span className="block">Technical Thinking.</span>
                <span className="block text-[#E26D22]">Connected Execution.</span>
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#626262]">
                Custom web development is most effective when the development team understands the business process behind the features. Optimizers Global approaches projects by bringing business strategy, UI/UX and technical planning together.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
              {WHY_OPTIMIZERS.map((reason, idx) => {
                const active = activeReason === idx;
                return (
                  <div
                    key={reason.number}
                    onClick={() => setActiveReason(idx)}
                    className={`py-4 px-4 cursor-pointer transition-colors border-l-2 ${
                      active ? 'border-[#E26D22] bg-[#FFFFFF]' : 'border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-[14px] font-extrabold text-[#E26D22] mt-0.5">
                        {reason.number}
                      </span>
                      <div>
                        <h3 className="text-[16px] font-bold text-[#171717]">{reason.title}</h3>
                        <p className="text-[14px] text-[#626262] mt-1">{reason.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: INTERNATIONAL CUSTOM DEVELOPMENT */}
      <section
        id="custom-international"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
                CONNECTED COLLABORATION
              </p>
              <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-5">
                Digital Solutions
                <span className="block">Designed Beyond One Market.</span>
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#626262]">
                <p>
                  Businesses operating across markets may need digital systems that accommodate different users, processes, languages, integrations and operational requirements.
                </p>
                <p>
                  Optimizers Global approaches custom development with careful discovery and project-specific technical planning. Remote collaboration, structured approvals and clear documentation can help teams coordinate digital projects across locations.
                </p>
                <p className="text-[#171717] font-medium">
                  The exact implementation depends on the business&apos;s operational needs, technical constraints and applicable requirements.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-6 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#626262]">
                CROSS-MARKET DELIVERY PRACTICE
              </p>
              {[
                { label: 'Discovery & Scoping', value: 'Aligned around local & cross-border workflows' },
                { label: 'Structured Reviews', value: 'Milestone demos & documented feedback cycles' },
                { label: 'Technical Handover', value: 'Clear documentation for distributed teams' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-xl p-4"
                >
                  <div className="text-[13.5px] font-bold text-[#171717]">{item.label}</div>
                  <div className="text-[13px] text-[#626262] mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: CUSTOM WEB DEVELOPMENT COST */}
      <section
        id="custom-pricing"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              PROJECT ESTIMATES
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              What Determines
              <span className="block">Custom Development Cost?</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              Custom development pricing depends on the requirements, complexity, integrations and technical responsibilities involved. A focused internal dashboard has different development needs from a multi-user marketplace or a complex business application. We recommend defining the scope before preparing a project quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {PRICING_FACTORS.map((factor) => (
              <div
                key={factor.title}
                className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-5"
              >
                <h3 className="text-[16px] font-bold text-[#171717] mb-1.5">{factor.title}</h3>
                <p className="text-[13.5px] leading-[1.6] text-[#626262]">{factor.description}</p>
              </div>
            ))}
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo(CONTACT_ROUTE);
            }}
            className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-colors shadow-[0_8px_24px_rgba(226,109,34,0.25)]"
          >
            <span>Request a Custom Development Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* SECTION 14: DEVELOPMENT TIMELINES */}
      <section
        id="custom-timelines"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              PLANNING DELIVERY
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              How Long Does
              <span className="block">Custom Web Development Take?</span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#626262]">
              Development timelines vary according to the number of features, technical complexity, integrations, design requirements, testing and stakeholder approvals. A narrowly scoped application may be developed faster than a complex platform involving multiple roles, external systems or significant data processing. The project timeline should be established through technical discovery and documented milestones.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TIMELINE_STAGES.map((item) => (
              <div
                key={item.stage}
                className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-4"
              >
                <div className="text-[12px] font-extrabold text-[#E26D22] mb-1">
                  STAGE {item.stage}
                </div>
                <div className="text-[15px] font-bold text-[#171717] mb-1">{item.name}</div>
                <div className="text-[12.5px] leading-[1.5] text-[#626262]">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: CUSTOM DEVELOPMENT FAQs */}
      <section
        id="custom-faq"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717]">
              Custom Web Development Questions,
              <span className="block">Answered Clearly.</span>
            </h2>
          </div>

          <div className="divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0] bg-[#FFFFFF] rounded-2xl px-5 sm:px-7">
            {CUSTOM_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    id={`${faq.id}-trigger`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => handleFaqToggle(faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E26D22]' : 'text-[#626262]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      role="region"
                      aria-labelledby={`${faq.id}-trigger`}
                      className="pt-3 pr-6 text-[14.5px] leading-[1.7] text-[#626262]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6">
            <div>
              <h3 className="text-[16px] font-bold text-[#171717]">
                Need clarity on your technical scope?
              </h3>
              <p className="text-[14px] text-[#626262]">
                Share your requirements for a structured discovery conversation.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(CONTACT_ROUTE);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#171717] hover:bg-[#E26D22] text-white text-[14px] font-bold transition-colors"
            >
              <span>Ask Our Team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 16: RELATED SERVICES */}
      <section
        id="custom-related"
        data-cwd-reveal
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-3">
              CONNECTED DIGITAL CAPABILITIES
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#171717]">
              Technology Works Better
              <span className="block">With the Right Digital Strategy.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {RELATED_SERVICES.map((srv) => (
              <a
                key={srv.title}
                href={srv.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(srv.href);
                }}
                className="group bg-[#FAF9F6] border border-[#E8E5E0] hover:border-[#E26D22] rounded-2xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <h3 className="text-[17px] font-bold text-[#171717] group-hover:text-[#E26D22] transition-colors mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#626262] mb-5">
                    {srv.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#171717] group-hover:text-[#E26D22] transition-colors">
                  <span>{srv.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 17: FINAL CTA */}
      <section
        id="custom-cta"
        data-cwd-reveal
        className="py-20 sm:py-24 lg:py-28 bg-[#FAF9F6]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#E26D22] mb-4">
            LET&apos;S BUILD YOUR IDEA
          </p>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#171717] mb-5">
            Have a Project That
            <span className="block">Needs More Than a Template?</span>
          </h2>
          <p className="text-[16px] leading-[1.7] text-[#626262] max-w-2xl mx-auto mb-8">
            Whether you are planning a custom website, a business portal, an internal dashboard or a more complex web application, our team is ready to understand the challenge. Share your requirements and let&apos;s explore a practical development approach.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(CONTACT_ROUTE);
              }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[15px] font-bold tracking-wide transition-colors shadow-[0_10px_28px_rgba(226,109,34,0.28)]"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={GLOBAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[15px] font-bold tracking-wide transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
              <span>Discuss Your Project on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
