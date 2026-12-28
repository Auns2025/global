import React from 'react';
import LegalDocumentLayout, { LegalContactCard } from '../components/LegalDocumentLayout';
import { CONTACT_ROUTE, PRIVACY_ROUTE, TERMS_ROUTE, navigateTo } from '../utils/navigation';

const PRIVACY_TOC_ITEMS = [
  { id: 'introduction', number: '01', label: 'Introduction' },
  { id: 'information', number: '02', label: 'Information we collect' },
  { id: 'use', number: '03', label: 'How we use information' },
  { id: 'cookies', number: '04', label: 'Cookies and analytics' },
  { id: 'third-party', number: '05', label: 'Third-party services' },
  { id: 'security', number: '06', label: 'Data security' },
  { id: 'retention', number: '07', label: 'Data retention' },
  { id: 'international-transfers', number: '08', label: 'International data transfers' },
  { id: 'rights', number: '09', label: 'Your privacy rights' },
  { id: 'links', number: '10', label: 'Third-party links' },
  { id: 'children', number: '11', label: "Children's privacy" },
  { id: 'changes', number: '12', label: 'Policy updates' },
  { id: 'legal-contact', number: '13', label: 'Contact us' },
];

export default function PrivacyPolicyPage() {
  const handleInternalRoute = (e, route) => {
    e.preventDefault();
    navigateTo(route);
  };

  return (
    <LegalDocumentLayout
      eyebrow="LEGAL & PRIVACY"
      title="Privacy Policy"
      description="How Optimizers Global collects, uses, stores and protects personal information when you interact with our website and services."
      companyLabel="Optimizers Global"
      lastUpdated="August 2026"
      routePath={PRIVACY_ROUTE}
      tocItems={PRIVACY_TOC_ITEMS}
    >
      {/* 01 — Introduction */}
      <section
        id="introduction"
        className="pb-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            01
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Introduction
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <p>
            At Optimizers Global, we respect your privacy and recognize the importance of protecting the personal information you share with us.
          </p>
          <p>
            This Privacy Policy explains how information may be collected, used, stored, disclosed and protected when you visit our website, contact our team, request a consultation or engage with our digital marketing and related services.
          </p>
          <p>
            Our approach is based on transparency, responsible information handling and respect for applicable privacy requirements. This Privacy Policy should be read alongside any relevant service agreement and our{' '}
            <a
              href="/terms-and-conditions"
              onClick={(e) => handleInternalRoute(e, TERMS_ROUTE)}
              className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#171717] transition-colors"
            >
              Terms and Conditions
            </a>
            .
          </p>
        </div>
      </section>

      {/* 02 — Information we collect */}
      <section
        id="information"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            02
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Information we collect
          </h2>
        </div>

        <div className="space-y-6 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-2">
              Information you provide
            </h3>
            <p className="mb-3">
              Depending on your interaction with Optimizers Global (such as submitting a consultation inquiry or contacting our team), this may include:
            </p>
            <ul className="list-disc pl-5 space-y-2 marker:text-[#E26D22]">
              <li>Full name</li>
              <li>Business email address</li>
              <li>Phone or WhatsApp number</li>
              <li>Company or organization name</li>
              <li>Website URL</li>
              <li>Business location or target market where supplied</li>
              <li>Services requested and project requirements</li>
              <li>Indicative marketing budget information voluntarily supplied</li>
              <li>Messages and consultation inquiries</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-2">
              Technical and website usage information
            </h3>
            <p className="mb-3">
              Where applicable when browsing our website, technical data may include:
            </p>
            <ul className="list-disc pl-5 space-y-2 marker:text-[#E26D22]">
              <li>IP address, device and browser information</li>
              <li>Operating system and website pages visited</li>
              <li>Referral source and approximate location derived from technical information</li>
              <li>Cookies, analytics and engagement information</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#171717] mb-2">
              Client and project information
            </h3>
            <p className="mb-3">
              Where required for contracted service delivery, we may process client-supplied information on behalf of our clients, distinct from website visitor inquiry data:
            </p>
            <ul className="list-disc pl-5 space-y-2 marker:text-[#E26D22]">
              <li>Authorized business account access and campaign information</li>
              <li>Website, analytics and performance reporting data</li>
              <li>Client-supplied creative assets and project communications</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 03 — How we use information */}
      <section
        id="use"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            03
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            How we use information
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <p>Information collected through Optimizers Global may be used to:</p>
          <ul className="list-disc pl-5 space-y-2 marker:text-[#E26D22]">
            <li>Respond to inquiries, arrange consultations and prepare proposals</li>
            <li>Provide contracted digital marketing and web development services</li>
            <li>Communicate about projects and support ongoing service delivery</li>
            <li>Improve website usability and understand website performance</li>
            <li>Maintain website security, prevent misuse and fulfill applicable legal obligations</li>
            <li>Carry out permitted marketing communications in accordance with applicable consent and preference requirements</li>
          </ul>
          <p className="pt-2 text-[#171717] font-semibold">
            We do not sell your personal information to third parties.
          </p>
        </div>
      </section>

      {/* 04 — Cookies and analytics */}
      <section
        id="cookies"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            04
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Cookies and analytics
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <p>
            Cookies are small text files stored on your device by your browser. Websites commonly use essential cookies for core functionality, as well as analytics or measurement cookies where configured to understand traffic and campaign performance.
          </p>
          <p>
            You can manage, restrict or disable cookies through your browser settings at any time, although certain website features may behave differently if cookies are disabled.
          </p>
        </div>
      </section>

      {/* 05 — Third-party services */}
      <section
        id="third-party"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            05
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Third-party services
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Depending on website configuration and client engagements, we may work with third-party service categories including website hosting, analytics, advertising platforms, CRM systems, email delivery, form processing, marketing automation, cloud storage and maintenance tools (such as Google Analytics, Google Ads, Meta, LinkedIn, TikTok or WhatsApp). These independent providers process information under their own privacy policies and terms.
        </p>
      </section>

      {/* 06 — Data security */}
      <section
        id="security"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            06
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Data security
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          We apply reasonable technical and organizational measures designed to protect personal information against unauthorized access, misuse, loss, unauthorized disclosure or accidental alteration. However, no online transmission or electronic storage method can be guaranteed completely secure.
        </p>
      </section>

      {/* 07 — Data retention */}
      <section
        id="retention"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            07
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Data retention
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          We retain personal information only for as long as reasonably necessary for the purpose it was collected, including fulfilling contractual and service needs, meeting applicable legal and recordkeeping obligations, and resolving disputes. When information is no longer required, it is securely deleted or anonymized where applicable.
        </p>
      </section>

      {/* 08 — International data transfers */}
      <section
        id="international-transfers"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            08
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            International data transfers
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Because Optimizers Global operates with a UAE business foundation and international digital operations, hosting providers, communication tools and third-party platforms may process information across jurisdictions. Where cross-border processing occurs, information is handled in accordance with the applicable contractual arrangement and relevant legal requirements.
        </p>
      </section>

      {/* 09 — Your privacy rights */}
      <section
        id="rights"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            09
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Your privacy rights
          </h2>
        </div>

        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          <p>
            Depending on your jurisdiction and applicable privacy laws, you may have rights to request access to, correction of, or deletion of your personal information; object to certain processing; withdraw consent where processing relies on consent; request data portability where supported; or raise a privacy concern.
          </p>
          <p>
            To submit a privacy request, please email{' '}
            <a
              href="mailto:info@optimizersglobal.com"
              className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#171717] transition-colors"
            >
              info@optimizersglobal.com
            </a>{' '}
            or reach us through our{' '}
            <a
              href="/contact"
              onClick={(e) => handleInternalRoute(e, CONTACT_ROUTE)}
              className="text-[#E26D22] font-semibold underline underline-offset-4 hover:text-[#171717] transition-colors"
            >
              Contact page
            </a>
            .
          </p>
        </div>
      </section>

      {/* 10 — Third-party links */}
      <section
        id="links"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            10
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Third-party links
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Our website may link to external websites operated by third parties. Optimizers Global is not responsible for the content or privacy practices of external sites, and we encourage you to review their respective terms and privacy policies.
        </p>
      </section>

      {/* 11 — Children's privacy */}
      <section
        id="children"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            11
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Children&apos;s privacy
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          Our website and B2B digital marketing services are intended for business professionals and adult users, not minors. We do not knowingly collect personal information from children or minors below the applicable legal age of consent in their jurisdiction, and we will remove such information if we become aware it has been provided.
        </p>
      </section>

      {/* 12 — Policy updates */}
      <section
        id="changes"
        className="py-10 border-b border-[#E8E5E0] scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            12
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Policy updates
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262]">
          We may update this Privacy Policy periodically to reflect operational changes, service updates, technology adjustments or applicable legal requirements. Any updates will be published on this page with an updated effective date.
        </p>
      </section>

      {/* 13 — Contact us */}
      <section
        id="legal-contact"
        className="pt-10 scroll-mt-[112px] lg:scroll-mt-[120px]"
      >
        <div className="flex items-baseline gap-3.5 mb-5">
          <span className="text-[#E26D22] font-bold text-[14px] tracking-[0.08em] tabular-nums">
            13
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#171717] tracking-[-0.02em] leading-[1.25]">
            Contact us
          </h2>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#626262] mb-6">
          Questions about this Privacy Policy or requests regarding your personal information can be directed to Optimizers Global through the verified channels below:
        </p>

        <LegalContactCard />
      </section>
    </LegalDocumentLayout>
  );
}
