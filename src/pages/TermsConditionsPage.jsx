import React from 'react';
import LegalDocumentLayout, { LegalContactCard } from '../components/LegalDocumentLayout';
import { CONTACT_ROUTE, PRIVACY_ROUTE, TERMS_ROUTE, navigateTo } from '../utils/navigation';

const TERMS_TOC_ITEMS = [
  { id: 'who', number: '01', label: 'Who we are' },
  { id: 'our-services', number: '02', label: 'Our services' },
  { id: 'accepting', number: '03', label: 'Acceptance of terms' },
  { id: 'responsibilities', number: '04', label: 'Client responsibilities' },
  { id: 'scope', number: '05', label: 'Service scope and delivery' },
  { id: 'payments', number: '06', label: 'Payments and fees' },
  { id: 'refunds', number: '07', label: 'Refunds and cancellations' },
  { id: 'results', number: '08', label: 'Results disclaimer' },
  { id: 'ip', number: '09', label: 'Intellectual property' },
  { id: 'confidentiality', number: '10', label: 'Confidentiality' },
  { id: 'platforms', number: '11', label: 'Third-party platforms' },
  { id: 'website-use', number: '12', label: 'Acceptable website use' },
  { id: 'liability', number: '13', label: 'Limitation of liability' },
  { id: 'termination', number: '14', label: 'Termination' },
  { id: 'law', number: '15', label: 'Governing law and disputes' },
  { id: 'term-changes', number: '16', label: 'Changes to these terms' },
  { id: 'terms-contact', number: '17', label: 'Contact us' },
];

export default function TermsConditionsPage() {
  const handleInternalRoute = (e, route) => {
    e.preventDefault();
    navigateTo(route);
  };

  return (
    <LegalDocumentLayout
      eyebrow="LEGAL & BUSINESS"
      title="Terms and Conditions"
      description="The terms governing access to the Optimizers Global website and our professional digital marketing and technology services."
      companyLabel="Optimizers Global"
      lastUpdated="August 2026"
      routePath={TERMS_ROUTE}
      tocItems={TERMS_TOC_ITEMS}
    >
      {/* 01 — Who we are */}
      <section
        id="who"
        className="pb-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            01
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Who we are
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <p>
            Optimizers Global is a digital marketing brand bringing together strategy, performance marketing, search optimization, social media, creative services and web development. Our work is focused on helping businesses strengthen their digital presence, reach relevant audiences and pursue measurable growth through coordinated marketing and technology solutions.
          </p>
          <p>
            The specific contracting legal entity responsible for a particular service engagement (including Optimizers Global LLC or an affiliated operating entity) is identified in the applicable written proposal, invoice or service agreement.
          </p>
        </div>
      </section>

      {/* 02 — Our services */}
      <section
        id="our-services"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            02
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Our services
          </h2>
        </div>

        <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1">
              Digital Marketing Strategy
            </h3>
            <p>
              Business-focused marketing planning, audience research, campaign strategy and digital growth consultation.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1">
              Search Engine Optimization
            </h3>
            <p>
              Technical SEO, on-page SEO, content strategy, local SEO, e-commerce SEO and other applicable organic search services.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1">
              Paid Advertising
            </h3>
            <p>
              Google Ads, Meta Ads, TikTok Ads, LinkedIn advertising and relevant performance marketing services.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1">
              Social Media Marketing
            </h3>
            <p>
              Content strategy, creative production, platform management, community-related support and campaign execution where included in the agreement.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1">
              Website Development
            </h3>
            <p>
              WordPress, Shopify and custom website development according to approved project scope.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1">
              Branding and Creative Services
            </h3>
            <p>
              Brand identity, graphic design, campaign visuals, video editing, reels and creative production.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1">
              Marketing Automation
            </h3>
            <p>
              WhatsApp-related workflows, CRM integrations, email marketing and lead-management solutions where contracted.
            </p>
          </div>

          <p className="pt-2 text-[#171717] font-medium">
            Specific deliverables, timelines, fees and responsibilities are defined in individual written proposals or service agreements; not every engagement includes every listed service.
          </p>
        </div>
      </section>

      {/* 03 — Acceptance of terms */}
      <section
        id="accepting"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            03
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Acceptance of terms
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <p>
            By accessing this website, submitting an inquiry or requesting a proposal, you agree to the website-use terms set out on this page and acknowledge our{' '}
            <a
              href="/privacy-policy"
              onClick={(e) => handleInternalRoute(e, PRIVACY_ROUTE)}
              className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#171717] transition-colors"
            >
              Privacy Policy
            </a>
            .
          </p>
          <p>
            Paid client engagements are governed by a separate written proposal, statement of work or service agreement alongside these Terms and Conditions. If acting on behalf of a business, you confirm you have authority to bind that organization.
          </p>
        </div>
      </section>

      {/* 04 — Client responsibilities */}
      <section
        id="responsibilities"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            04
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Client responsibilities
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <ul className="list-disc pl-5 space-y-2 marker:text-[#E26D22]">
            <li>Provide accurate business information, goals and requirements</li>
            <li>Provide feedback, approvals, content and necessary platform access on time</li>
            <li>Ensure supplied content and assets are owned or properly licensed</li>
            <li>Notify us of changes affecting delivery</li>
            <li>Pay invoices by their stated due dates</li>
          </ul>
          <p className="pt-1 text-[#171717] font-medium">
            Client-caused delays, withheld access or missing approvals may affect delivery timelines.
          </p>
        </div>
      </section>

      {/* 05 — Service scope and delivery */}
      <section
        id="scope"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            05
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Service scope and delivery
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          The agreed scope of work, deliverables, project milestones, revision allowances, change-request procedures and third-party dependencies are defined in your signed proposal or service agreement. Additional requests outside the agreed scope may require a separate written estimate and timeline adjustment.
        </p>
      </section>

      {/* 06 — Payments and fees */}
      <section
        id="payments"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            06
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Payments and fees
          </h2>
        </div>

        <div className="space-y-6 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1.5">
              Service fees and currency
            </h3>
            <p>
              Fees, payment schedules and billing currency (whether USD, AED or another agreed currency) are specified in writing in the applicable proposal, invoice or service agreement before work begins.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1.5">
              Retainers and projects
            </h3>
            <p>
              Monthly retainers are billed at the start of each month. Project work generally requires a deposit, with the balance due at completion or agreed milestones.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1.5">
              Advertising budgets and third-party costs
            </h3>
            <p>
              Platform ad spend and third-party software or licensing costs are separate from agency management fees and are paid directly to the platform or invoiced as agreed in writing.
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-1.5">
              Late payment
            </h3>
            <p>
              Overdue invoices may result in paused services after notice until outstanding balances are settled.
            </p>
          </div>
        </div>
      </section>

      {/* 07 — Refunds and cancellations */}
      <section
        id="refunds"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            07
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Refunds and cancellations
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <p>
            Subject to applicable law and any specific terms in your signed service agreement, monthly retainer fees are non-refundable once work for that period begins, and project deposits become non-refundable after design or development starts. If a prepaid project is cancelled before work begins, unused fees will be refunded. Spent advertising budgets cannot be refunded by Optimizers Global.
          </p>
          <p>
            Please report suspected billing errors within 14 days at:{' '}
            <a
              href="mailto:info@optimizersglobal.com"
              className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#171717] transition-colors"
            >
              info@optimizersglobal.com
            </a>
          </p>
        </div>
      </section>

      {/* 08 — Results and performance disclaimer */}
      <section
        id="results"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            08
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Results and performance disclaimer
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Optimizers Global applies professional marketing strategies, research, creative execution and performance analysis to support client objectives. However, digital marketing outcomes are influenced by factors beyond any agency&apos;s direct control, including competition, market conditions, customer behavior, advertising budgets, search engine updates and third-party platform policies. Unless expressly stated in a signed agreement, specific search rankings, lead volumes, sales figures, revenue growth or return on investment are not guaranteed.
        </p>
      </section>

      {/* 09 — Intellectual property */}
      <section
        id="ip"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            09
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Intellectual property
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Your supplied materials remain yours. Ownership of commissioned deliverables is governed by full payment and the applicable service agreement. Our pre-existing website content, templates, processes, tools and methodologies remain Optimizers property. Third-party materials—such as stock imagery, fonts, themes, plugins, software licenses, external APIs and platform-owned assets—remain subject to their respective licence terms.
        </p>
      </section>

      {/* 10 — Confidentiality */}
      <section
        id="confidentiality"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            10
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Confidentiality
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          We treat client business information, campaign data, strategic plans and client assets as confidential, except where disclosure is necessary for authorized service delivery or required by applicable law. Clients must likewise protect Optimizers Global&apos;s confidential strategies, pricing, proprietary methods and non-public operational information.
        </p>
      </section>

      {/* 11 — Third-party platforms */}
      <section
        id="platforms"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            11
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Third-party platforms
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          External platforms and infrastructure providers—including Google, Meta, TikTok, LinkedIn, WhatsApp, WordPress, Shopify, payment providers and hosting companies—operate under their own terms and policies. Optimizers Global is not responsible for independent platform decisions, service availability, algorithm updates, account restrictions or policy changes.
        </p>
      </section>

      {/* 12 — Acceptable website use */}
      <section
        id="website-use"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            12
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Acceptable website use
          </h2>
        </div>

        <ul className="list-disc pl-5 space-y-2 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262] marker:text-[#E26D22]">
          <li>Use the website only for lawful purposes</li>
          <li>Do not attempt unauthorized access, hack, damage or disrupt the website</li>
          <li>Do not scrape, copy or reproduce protected website content without written permission</li>
          <li>Do not submit false or misleading information through inquiry forms</li>
        </ul>
      </section>

      {/* 13 — Limitation of liability */}
      <section
        id="liability"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            13
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Limitation of liability
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          To the fullest extent permitted by applicable law, Optimizers Global is not liable for indirect or consequential loss, lost revenue or opportunity, third-party platform decisions, or problems caused by inaccurate client data. Subject to mandatory legal exceptions and the governing service agreement, total liability will not exceed the amount paid to us in the three months preceding a claim.
        </p>
      </section>

      {/* 14 — Termination */}
      <section
        id="termination"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            14
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Termination
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Unless otherwise agreed in writing, clients may terminate monthly retainers with 30 days&apos; written notice before the next billing date. We may terminate services with notice for non-payment, breach or unlawful requests, and immediately for serious breaches. Paid completed work and relevant credentials will be transferred at termination, and outstanding invoices remain payable.
        </p>
      </section>

      {/* 15 — Governing law and disputes */}
      <section
        id="law"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            15
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Governing law and disputes
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Where services are contracted through the UAE operating entity, these terms are governed by UAE law and disputes are subject to the jurisdiction of the courts of Dubai, UAE, unless an individual signed service agreement specifies a different contracting entity, governing law or dispute-resolution forum.
        </p>
      </section>

      {/* 16 — Changes to these terms */}
      <section
        id="term-changes"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            16
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Changes to these terms
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          We may update these Terms and Conditions to reflect changes in business operations, service offerings, legal obligations or contractual practices, with the effective date shown on this page. Changes to existing signed engagements are governed by their written agreements and applicable law.
        </p>
      </section>

      {/* 17 — Contact us */}
      <section
        id="terms-contact"
        className="pt-10 scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            17
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Contact us
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262] mb-6">
          Questions regarding these Terms and Conditions, billing or contractual inquiries may be directed to Optimizers Global via our{' '}
          <a
            href="/contact"
            onClick={(e) => handleInternalRoute(e, CONTACT_ROUTE)}
            className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#171717] transition-colors"
          >
            Contact page
          </a>{' '}
          or the verified channels below:
        </p>

        <LegalContactCard />
      </section>
    </LegalDocumentLayout>
  );
}
