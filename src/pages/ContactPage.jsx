import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PRIVACY_ROUTE, navigateTo } from '../utils/navigation';
import InternationalPhoneInput from '../components/InternationalPhoneInput';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const GLOBAL_EMAIL = 'info@optimizersglobal.com';
const GLOBAL_PHONE_DISPLAY = '+971 4 123 4567';
const GLOBAL_PHONE_TEL = 'tel:+97141234567';
const GLOBAL_WHATSAPP_URL =
  'https://wa.me/97141234567?text=Hello%20Optimizers%20Global%20Team%2C%20I%20would%20like%20to%20discuss%20a%20digital%20marketing%20consultation.';

const COUNTRIES = [
  { code: '+971', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: '+966', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+974', name: 'Qatar', flag: '🇶🇦' },
  { code: '+968', name: 'Oman', flag: '🇴🇲' },
  { code: '+965', name: 'Kuwait', flag: '🇰🇼' },
  { code: '+973', name: 'Bahrain', flag: '🇧🇭' },
  { code: '+44', name: 'United Kingdom', flag: '🇬🇧' },
  { code: '+1', name: 'United States / Canada', flag: '🇺🇸' },
  { code: '+61', name: 'Australia', flag: '🇦🇺' },
  { code: '+49', name: 'Germany', flag: '🇩🇪' },
  { code: '+65', name: 'Singapore', flag: '🇸🇬' },
  { code: '+92', name: 'Pakistan', flag: '🇵🇰' },
  { code: '+91', name: 'India', flag: '🇮🇳' },
];

const SERVICE_OPTIONS = [
  'Digital Marketing Strategy',
  'Search Engine Optimization (SEO)',
  'Google Ads',
  'Meta Ads',
  'Social Media Marketing',
  'Website Development',
  'E-commerce Marketing',
  'Branding & Creative Design',
  'Video Production & Reels',
  'Content Marketing',
  'WhatsApp & Marketing Automation',
  'B2B Lead Generation',
  'Multiple Services',
  'Not Sure Yet',
];

const BUDGET_OPTIONS = [
  'Not decided yet',
  'Under $1,000',
  '$1,000–$3,000',
  '$3,000–$10,000',
  '$10,000+',
  'Prefer not to say',
];

const WORKING_STEPS = [
  {
    step: 'Step 01',
    title: 'Share Your Goals',
    description:
      'Tell us about your business, target audience, current challenges and what you want to achieve.',
  },
  {
    step: 'Step 02',
    title: 'We Review Your Inquiry',
    description:
      'Our team considers your requirements and identifies which areas of expertise may be most relevant.',
  },
  {
    step: 'Step 03',
    title: 'Explore the Opportunities',
    description:
      'We discuss your goals, priorities, expectations and potential digital marketing approaches.',
  },
  {
    step: 'Step 04',
    title: 'Define the Next Steps',
    description:
      'If there is a good fit, we outline the recommended scope, delivery approach and next actions.',
  },
];

const CONTACT_FAQS = [
  {
    id: 'faq-01',
    question: 'How can I contact Optimizers Global?',
    answer:
      'You can contact Optimizers Global through the inquiry form on this page or through the approved business email, phone and WhatsApp contact options displayed above.',
  },
  {
    id: 'faq-02',
    question: 'Can I request a free digital marketing consultation?',
    answer:
      'Yes. You can request an initial consultation to discuss your business goals, marketing priorities and the services you may need. Any additional audit, strategy document or deliverable will be explained separately where applicable.',
  },
  {
    id: 'faq-03',
    question: 'What services can I discuss with your team?',
    answer:
      'You can contact us about SEO, Google Ads, Meta Ads, social media marketing, branding, website development, content creation, video production, lead generation and digital marketing strategy.',
  },
  {
    id: 'faq-04',
    question: 'Does Optimizers Global work with international businesses?',
    answer:
      'Optimizers Global is positioned to discuss digital marketing opportunities with businesses operating across markets. Service availability, project delivery arrangements and market-specific requirements are confirmed during the initial consultation.',
  },
  {
    id: 'faq-05',
    question: 'What should I prepare before contacting you?',
    answer:
      'It helps to share your website, business objectives, target customers, current marketing challenges, relevant markets and an approximate budget if available. You can still contact us if your project is at an early stage.',
  },
  {
    id: 'faq-06',
    question: 'How soon will I receive a response?',
    answer:
      'Our team reviews inquiries and follows up through the contact details provided. Response times may vary depending on business hours and the nature of the request.',
  },
  {
    id: 'faq-07',
    question: 'Do I need to know which digital marketing service I need?',
    answer:
      'No. You can select "Not Sure Yet" in the form and explain your business goals. The team can help explore which capabilities may be relevant to your needs.',
  },
];

export default function ContactPage() {
  const pageRef = useRef(null);
  const countryDropdownRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+971',
    phone: '',
    company: '',
    website: '',
    service: '',
    budget: '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const [openFaqId, setOpenFaqId] = useState('faq-01');

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  // Close country selector on outside click or Escape
  useEffect(() => {
    const onClickOutside = (e) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target)) {
        setCountryDropdownOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCountryDropdownOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Restrained GSAP animations (respects prefers-reduced-motion)
  useEffect(() => {
    const root = pageRef.current;
    if (!root || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-contact-hero]',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '[data-contact-channel]',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#contact-channels', start: 'top 82%', once: true },
        }
      );

      const approachLine = root.querySelector('[data-contact-approach-line]');
      if (approachLine) {
        gsap.fromTo(
          approachLine,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#contact-approach', start: 'top 80%', once: true },
          }
        );
      }

      gsap.fromTo(
        '[data-contact-step]',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#contact-approach', start: 'top 80%', once: true },
        }
      );

      gsap.fromTo(
        '[data-contact-cta]',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#contact-cta', start: 'top 85%', once: true },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const validateField = (field, value = formData[field]) => {
    let err = '';
    if (field === 'name' && !String(value || '').trim()) {
      err = 'Full name is required.';
    } else if (field === 'email') {
      const v = String(value || '').trim();
      if (!v) {
        err = 'Business email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        err = 'Please enter a valid business email address.';
      }
    } else if (field === 'phone') {
      const v = String(value || '').trim();
      if (!v) {
        err = 'Phone or WhatsApp number is required.';
      } else if (!/^[0-9\s().-]{6,18}$/.test(v)) {
        err = 'Please enter a valid international phone number.';
      }
    } else if (field === 'website') {
      const v = String(value || '').trim();
      if (v && !/^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/.test(v)) {
        err = 'Please enter a valid website URL (e.g. https://yourwebsite.com).';
      }
    } else if (field === 'service' && !String(value || '').trim()) {
      err = 'Please select the service you need.';
    } else if (field === 'message' && !String(value || '').trim()) {
      err = 'Please tell us about your project or goals.';
    } else if (field === 'consent' && !value) {
      err = 'Please confirm that you agree to the Privacy Policy to proceed.';
    }

    setErrors((prev) => ({ ...prev, [field]: err }));
    return err;
  };

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const nextVal = type === 'checkbox' ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: nextVal }));
    if (touched[name] || errors[name]) {
      validateField(name, nextVal);
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field);
  };

  const scrollToForm = (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById('inquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Consultation Inquiry — ${formData.service || 'Optimizers Global'}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${formData.name}`,
        `Business Email: ${formData.email}`,
        `Phone / WhatsApp: ${formData.countryCode} ${formData.phone}`,
        formData.company ? `Company: ${formData.company}` : null,
        formData.website ? `Website: ${formData.website}` : null,
        `Service Needed: ${formData.service}`,
        formData.budget ? `Estimated Monthly Marketing Budget: ${formData.budget}` : null,
        '',
        'Project Details:',
        formData.message,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${GLOBAL_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const fieldsToValidate = ['name', 'email', 'phone', 'website', 'service', 'message', 'consent'];
    const nextTouched = {};
    let hasError = false;

    fieldsToValidate.forEach((f) => {
      nextTouched[f] = true;
      if (validateField(f)) hasError = true;
    });
    setTouched((prev) => ({ ...prev, ...nextTouched }));

    if (hasError) return;

    const endpoint = import.meta.env?.VITE_CONTACT_ENDPOINT || '/api/public/leads';

    setLoading(true);
    setSubmitState({ status: 'idle', message: '' });

    try {
      const qs = new URLSearchParams(window.location.search);
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          phone: formData.phoneE164 || `${formData.countryCode} ${formData.phone.trim()}`,
          phone_iso_code: formData.phoneIso || 'AE',
          phone_country_code: formData.countryCode || '+971',
          fullPhone: formData.phoneE164 || `${formData.countryCode} ${formData.phone.trim()}`,
          source_page: window.location.pathname || '/contact',
          page_url: window.location.href,
          referrer: document.referrer || '',
          utm_source: qs.get('utm_source') || '',
          utm_medium: qs.get('utm_medium') || '',
          utm_campaign: qs.get('utm_campaign') || '',
          submittedAt: new Date().toISOString(),
          source: window.location.href,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }

      setSubmitState({
        status: 'success',
        message: 'Thank you. Your inquiry has been received and will be reviewed by our team.',
      });
      setFormData({
        name: '',
        email: '',
        countryCode: '+971',
        phone: '',
        company: '',
        website: '',
        service: '',
        budget: '',
        message: '',
        consent: false,
      });
      setTouched({});
      setErrors({});
    } catch (err) {
      setSubmitState({
        status: 'error',
        message:
          'We could not deliver your inquiry right now due to a server connection error. Please try again or reach us directly via email or WhatsApp below.',
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedCountry = COUNTRIES.find((c) => c.code === formData.countryCode) || COUNTRIES[0];

  return (
    <div
      ref={pageRef}
      className="bg-[#FAF9F6] text-[#171717] selection:bg-[#E26D22] selection:text-white"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* =====================================================================
          SECTION 01 — HERO (Editorial Split Layout)
         ===================================================================== */}
      <section
        id="contact-hero"
        aria-label="Contact Optimizers Global"
        className="pt-[118px] sm:pt-[132px] lg:pt-[148px] pb-16 sm:pb-20 lg:pb-24 border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <p
                data-contact-hero
                className="text-[#E26D22] font-bold text-[11.5px] sm:text-[12.5px] tracking-[0.22em] uppercase mb-4"
              >
                GET IN TOUCH
              </p>

              <h1
                data-contact-hero
                className="text-[14px] sm:text-[15px] font-bold text-[#363636] tracking-tight mb-3"
              >
                Contact Optimizers Global — Let&apos;s Talk About Your Business Growth
              </h1>

              <p
                data-contact-hero
                className="text-[clamp(2rem,4.3vw,3.85rem)] font-extrabold text-[#171717] leading-[1.06] tracking-[-0.03em] mb-6"
              >
                Every Great Partnership{' '}
                <span className="text-[#E26D22]">Starts With a Conversation.</span>
              </p>

              <div
                data-contact-hero
                className="space-y-3.5 text-[#626262] text-[15.5px] sm:text-[17px] leading-[1.75] max-w-[630px] mb-8"
              >
                <p>
                  Have a project in mind, a marketing challenge to solve or an opportunity you want to explore?
                </p>
                <p>
                  At Optimizers Global, we bring together digital strategy, paid media, SEO, creative services and web development to help businesses make informed decisions and pursue meaningful growth.
                </p>
                <p className="text-[#171717] font-medium">
                  Tell us what you are working toward. We would love to understand your goals and explore how our team can help.
                </p>
              </div>

              <div data-contact-hero className="flex flex-wrap items-center gap-4 mb-6">
                <a
                  href="#inquiry-form"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[14.5px] font-bold tracking-wide transition-all duration-200 shadow-[0_8px_24px_rgba(226,109,34,0.28)] hover:-translate-y-0.5"
                >
                  <span>Request Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={GLOBAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[14.5px] font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <p
                data-contact-hero
                className="text-[13px] font-semibold tracking-[0.04em] text-[#626262]"
              >
                Strategy first. Clear communication. Connected expertise.
              </p>
            </div>

            {/* Right Column: Restrained Typography-Led Agency Consultation Panel */}
            <div data-contact-hero className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-7 sm:p-9">
                <div
                  aria-hidden="true"
                  className="w-full h-[3px] bg-gradient-to-r from-[#E26D22] via-[#E26D22]/40 to-[#3DADEC] mb-7 rounded-full"
                />

                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E26D22] mb-3">
                  INTERNATIONAL CONSULTATION
                </p>

                <p className="text-[21px] sm:text-[24px] font-extrabold text-[#171717] leading-[1.28] tracking-[-0.02em] mb-6">
                  Practical digital marketing guidance tailored to your market and objectives.
                </p>

                <div className="border-t border-[#E8E5E0] pt-5 space-y-3 text-[13.5px] text-[#626262]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-medium">Business Email</span>
                    <a
                      href={`mailto:${GLOBAL_EMAIL}`}
                      className="font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
                    >
                      {GLOBAL_EMAIL}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#F2EFEA]">
                    <span className="font-medium">UAE Business Hub</span>
                    <a
                      href={GLOBAL_PHONE_TEL}
                      className="font-bold text-[#171717] hover:text-[#E26D22] transition-colors"
                    >
                      {GLOBAL_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — CONTACT CHANNELS (Three-Column Editorial Arrangement)
         ===================================================================== */}
     

      {/* =====================================================================
          SECTION 03 — FREE STRATEGY CONSULTATION & FORM
         ===================================================================== */}
      <section
        id="inquiry-form"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0] scroll-mt-[100px] lg:scroll-mt-[112px]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Consultation Intro */}
            <div className="lg:col-span-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
                LET&apos;S PLAN YOUR NEXT MOVE
              </p>

              <h2 className="text-[clamp(1.85rem,3.3vw,2.75rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em] mb-5">
                Tell Us About Your Business. We&apos;ll Start With the Right Questions.
              </h2>

              <p className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#626262] mb-8">
                Every business has different customers, challenges and growth opportunities. Share a few details about your goals, current digital presence and the support you are looking for. Our team will review your inquiry and follow up to discuss the most relevant next steps.
              </p>

              <div className="space-y-6 border-t border-[#E8E5E0] pt-7">
                <div>
                  <h3 className="text-[16px] font-bold text-[#171717] mb-1">
                    No Pressure. Just a Conversation.
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#626262]">
                    Explore your options and understand how our capabilities may fit your business goals.
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E8E5E0]">
                  <h3 className="text-[16px] font-bold text-[#171717] mb-1">
                    Built Around Your Objectives.
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#626262]">
                    We focus on your priorities before recommending marketing channels or services.
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E8E5E0]">
                  <h3 className="text-[16px] font-bold text-[#171717] mb-1">
                    Clear Next Steps.
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#626262]">
                    Our team will explain the appropriate follow-up process after reviewing your inquiry.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Accessible Lead-Generation Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8 lg:p-10">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 1. Full Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                      >
                        Full Name <span className="text-[#E26D22]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={() => handleBlur('name')}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name && touched.name)}
                        className={`w-full min-h-[48px] px-4 rounded-xl border bg-[#FAF9F6] text-[16px] text-[#171717] placeholder:text-[#8E8A84] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#E26D22] focus:ring-2 focus:ring-[#E26D22]/15 transition-colors ${
                          errors.name && touched.name ? 'border-red-500' : 'border-[#DCD7CF]'
                        }`}
                      />
                      {errors.name && touched.name && (
                        <p role="alert" className="text-red-600 text-[12px] mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* 2. Business Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                      >
                        Business Email <span className="text-[#E26D22]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={() => handleBlur('email')}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email && touched.email)}
                        className={`w-full min-h-[48px] px-4 rounded-xl border bg-[#FAF9F6] text-[16px] text-[#171717] placeholder:text-[#8E8A84] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#E26D22] focus:ring-2 focus:ring-[#E26D22]/15 transition-colors ${
                          errors.email && touched.email ? 'border-red-500' : 'border-[#DCD7CF]'
                        }`}
                      />
                      {errors.email && touched.email && (
                        <p role="alert" className="text-red-600 text-[12px] mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 3. Phone / WhatsApp with International Country Detection */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                    >
                      Phone / WhatsApp <span className="text-[#E26D22]">*</span>
                    </label>
                    <InternationalPhoneInput
                      value={formData.phone}
                      defaultCountry={formData.phoneIso || 'AE'}
                      hasError={Boolean(errors.phone && touched.phone)}
                      onBlur={() => handleBlur('phone')}
                      onChange={(info) => {
                        setFormData((prev) => ({
                          ...prev,
                          phone: info.raw,
                          phoneE164: info.e164,
                          phoneIso: info.isoCode,
                          countryCode: info.dialCode,
                        }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                    />
                    {errors.phone && touched.phone && (
                      <p role="alert" className="text-red-600 text-[12px] mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 4. Company / Business Name */}
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                      >
                        Company / Business Name
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className="w-full min-h-[48px] px-4 rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] text-[16px] text-[#171717] placeholder:text-[#8E8A84] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#E26D22] focus:ring-2 focus:ring-[#E26D22]/15 transition-colors"
                      />
                    </div>

                    {/* 5. Website URL */}
                    <div>
                      <label
                        htmlFor="contact-website"
                        className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                      >
                        Website URL
                      </label>
                      <input
                        id="contact-website"
                        name="website"
                        type="url"
                        autoComplete="url"
                        value={formData.website}
                        onChange={handleChange}
                        onBlur={() => handleBlur('website')}
                        placeholder="https://yourwebsite.com"
                        aria-invalid={Boolean(errors.website && touched.website)}
                        className={`w-full min-h-[48px] px-4 rounded-xl border bg-[#FAF9F6] text-[16px] text-[#171717] placeholder:text-[#8E8A84] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#E26D22] focus:ring-2 focus:ring-[#E26D22]/15 transition-colors ${
                          errors.website && touched.website ? 'border-red-500' : 'border-[#DCD7CF]'
                        }`}
                      />
                      {errors.website && touched.website && (
                        <p role="alert" className="text-red-600 text-[12px] mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.website}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 6. Service Needed */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                      >
                        Service Needed <span className="text-[#E26D22]">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        onBlur={() => handleBlur('service')}
                        aria-invalid={Boolean(errors.service && touched.service)}
                        className={`w-full min-h-[48px] px-4 rounded-xl border bg-[#FAF9F6] text-[16px] text-[#171717] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#E26D22] focus:ring-2 focus:ring-[#E26D22]/15 transition-colors ${
                          errors.service && touched.service ? 'border-red-500' : 'border-[#DCD7CF]'
                        }`}
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && touched.service && (
                        <p role="alert" className="text-red-600 text-[12px] mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    {/* 7. Estimated Monthly Marketing Budget */}
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                      >
                        Estimated Monthly Marketing Budget
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full min-h-[48px] px-4 rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] text-[16px] text-[#171717] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#E26D22] focus:ring-2 focus:ring-[#E26D22]/15 transition-colors"
                      >
                        <option value="">Select planning range (optional)</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <p className="text-[12px] text-[#626262] mt-1">
                        Indicative planning range only, not a price quote.
                      </p>
                    </div>
                  </div>

                  {/* 8. Project Details */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13.5px] font-semibold text-[#171717] mb-1.5"
                    >
                      Tell Us About Your Project <span className="text-[#E26D22]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={() => handleBlur('message')}
                      placeholder="Tell us about your business, goals, challenges, target markets or the services you are interested in."
                      aria-invalid={Boolean(errors.message && touched.message)}
                      className={`w-full px-4 py-3 rounded-xl border bg-[#FAF9F6] text-[16px] text-[#171717] placeholder:text-[#8E8A84] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#E26D22] focus:ring-2 focus:ring-[#E26D22]/15 transition-colors resize-y ${
                        errors.message && touched.message ? 'border-red-500' : 'border-[#DCD7CF]'
                      }`}
                    />
                    {errors.message && touched.message && (
                      <p role="alert" className="text-red-600 text-[12px] mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* 9. Privacy Consent (unchecked by default) */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer select-text">
                      <input
                        id="contact-consent"
                        name="consent"
                        type="checkbox"
                        checked={formData.consent}
                        onChange={handleChange}
                        onBlur={() => handleBlur('consent')}
                        className="mt-1 w-5 h-5 rounded border-[#DCD7CF] text-[#E26D22] focus:ring-[#E26D22] shrink-0"
                      />
                      <span className="text-[13.5px] leading-[1.6] text-[#626262]">
                        I have read the{' '}
                        <a
                          href="/privacy-policy"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(PRIVACY_ROUTE);
                          }}
                          className="text-[#E26D22] font-semibold underline underline-offset-2 hover:text-[#171717]"
                        >
                          Privacy Policy
                        </a>{' '}
                        and agree to the processing of my information for this inquiry.
                      </span>
                    </label>
                    {errors.consent && touched.consent && (
                      <p role="alert" className="text-red-600 text-[12px] mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.consent}</span>
                      </p>
                    )}
                  </div>

                  {/* Honest Submission Status Banners */}
                  {submitState.status === 'success' && (
                    <div
                      role="status"
                      className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[14px] flex items-start gap-3"
                    >
                      <Check className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitState.message}</span>
                    </div>
                  )}

                  {(submitState.status === 'unconfigured' || submitState.status === 'error') && (
                    <div
                      role="alert"
                      className="p-5 rounded-xl bg-[#FFF0E5] border border-[#E26D22]/40 text-[#171717] text-[14px] space-y-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-5 h-5 text-[#E26D22] shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="leading-[1.6]">{submitState.message}</p>
                      </div>
                      <div className="flex flex-wrap gap-3 pl-7">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#E26D22] text-white text-[13px] font-bold hover:bg-[#C95C16] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send via Email</span>
                        </a>
                        <a
                          href={GLOBAL_WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] text-[#171717] text-[13px] font-bold hover:border-[#171717] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#E26D22]" aria-hidden="true" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] disabled:opacity-60 text-white text-[15px] font-bold tracking-wide shadow-[0_8px_24px_rgba(226,109,34,0.28)] transition-all duration-200 cursor-pointer"
                    >
                      <span>{loading ? 'Sending Inquiry...' : 'Send My Inquiry'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <span className="text-[13px] text-[#626262]">
                      Your inquiry will be reviewed by our team.
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — OUR WORKING APPROACH
         ===================================================================== */}
      {/* <section
        id="contact-approach"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[740px] mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              WHAT HAPPENS NEXT
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em] mb-4">
              A Clear Path From Conversation to Action.
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#626262]">
              Starting with Optimizers Global should feel straightforward. We focus on understanding your needs, explaining opportunities and identifying practical next steps.
            </p>
          </div>

          <div className="relative pt-4">
            <div
              data-contact-approach-line
              aria-hidden="true"
              className="hidden lg:block h-[2px] bg-[#E26D22] mb-8"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {WORKING_STEPS.map((item) => (
                <div
                  key={item.step}
                  data-contact-step
                  className="border-t-2 border-[#E26D22] lg:border-t-0 pt-5 lg:pt-0"
                >
                  <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#E26D22] block mb-2">
                    {item.step}
                  </span>
                  <h3 className="text-[19px] font-extrabold text-[#171717] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.75] text-[#626262]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* =====================================================================
          SECTION 05 — INTERNATIONAL COLLABORATION
         ===================================================================== */}
      {/* <section
        id="international-collaboration"
        className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase">
                WORKING ACROSS MARKETS
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em]">
                Your Business Goals. Our Connected Digital Perspective.
              </h2>
              <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#626262] pt-2">
                <p>
                  Digital growth often requires an understanding of more than one audience, channel or market.
                </p>
                <p>
                  Optimizers Global combines strategic planning, creative production, performance marketing and web technology to support businesses building stronger digital experiences and pursuing new growth opportunities.
                </p>
                <p>
                  With a UAE business foundation and experience across regional digital marketing disciplines, our approach emphasizes research, audience relevance, measurement and clear communication.
                </p>
                <p className="text-[#171717] font-medium">
                  Whether your goals are local, regional or international, we begin by understanding the market you want to reach and the outcomes that matter to your business.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#E8E5E0] rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E8E5E0]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E26D22]">
                    UAE BUSINESS FOUNDATION
                  </span>
                  <span className="text-[13px] font-semibold text-[#171717]">
                    Office JVC, Dubai, UAE
                  </span>
                </div>

                <svg
                  viewBox="0 0 560 220"
                  className="w-full h-auto my-5"
                  fill="none"
                  role="img"
                  aria-label="Editorial geographic lines illustrating UAE foundation and international digital collaboration"
                >
                  <line x1="20" y1="110" x2="540" y2="110" stroke="#E8E5E0" strokeWidth="1.2" />
                  <ellipse cx="280" cy="110" rx="220" ry="88" stroke="#E8E5E0" strokeWidth="1.2" />
                  <ellipse cx="280" cy="110" rx="135" ry="88" stroke="#EFECE6" strokeWidth="1.1" />
                  <path d="M 290 110 Q 210 55 125 78" stroke="#E26D22" strokeWidth="1.8" strokeDasharray="4 4" />
                  <path d="M 290 110 Q 375 60 450 86" stroke="#3DADEC" strokeWidth="1.8" strokeDasharray="4 4" />
                  <circle cx="290" cy="110" r="12" fill="#E26D22" fillOpacity="0.16" />
                  <circle cx="290" cy="110" r="5" fill="#E26D22" />
                </svg>

                <div className="pt-4 border-t border-[#E8E5E0] flex flex-wrap gap-3 text-[13px]">
                  <a
                    href="/about-us"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/about-us');
                    }}
                    className="font-semibold text-[#171717] hover:text-[#E26D22] underline underline-offset-4 transition-colors"
                  >
                    About Optimizers Global
                  </a>
                  <span className="text-[#D0C9BE]" aria-hidden="true">•</span>
                  <a
                    href="/#services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#services');
                    }}
                    className="font-semibold text-[#171717] hover:text-[#E26D22] underline underline-offset-4 transition-colors"
                  >
                    Our Services
                  </a>
                  <span className="text-[#D0C9BE]" aria-hidden="true">•</span>
                  <a
                    href="/#website-development"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#website-development');
                    }}
                    className="font-semibold text-[#171717] hover:text-[#E26D22] underline underline-offset-4 transition-colors"
                  >
                    Website Development
                  </a>
                  <span className="text-[#D0C9BE]" aria-hidden="true">•</span>
                  <a
                    href="/#portfolio"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#portfolio');
                    }}
                    className="font-semibold text-[#171717] hover:text-[#E26D22] underline underline-offset-4 transition-colors"
                  >
                    Case Studies
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
       <section
        id="contact-channels"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[740px] mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              CONNECT WITH OUR TEAM
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em] mb-4">
              Choose the Conversation That Works for You.
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#626262]">
              Whether you are exploring a new project, reviewing your current marketing or looking for specialist support, our team is ready to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-[#E8E5E0]">
            {/* 01 — Email Our Team */}
            <div
              data-contact-channel
              className="py-8 lg:py-10 lg:pr-10 lg:border-r border-[#E8E5E0] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[13px] font-bold text-[#E26D22] tabular-nums">01</span>
                  <span className="h-[2px] w-7 bg-[#E26D22]" aria-hidden="true" />
                </div>
                <h3 className="text-[21px] font-extrabold text-[#171717] mb-3">
                  Email Our Team
                </h3>
                <p className="text-[15px] leading-[1.75] text-[#626262] mb-4">
                  For project inquiries, proposals and business conversations.
                </p>
                <p className="text-[14.5px] font-bold text-[#171717] mb-6 break-all">
                  {GLOBAL_EMAIL}
                </p>
              </div>
              <div>
                <a
                  href={`mailto:${GLOBAL_EMAIL}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#D8D4CC] hover:border-[#E26D22] text-[#171717] hover:text-[#E26D22] text-[13.5px] font-bold transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>
              </div>
            </div>

            {/* 02 — Talk to Us */}
            <div
              data-contact-channel
              className="py-8 lg:py-10 lg:px-10 border-t lg:border-t-0 lg:border-r border-[#E8E5E0] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[13px] font-bold text-[#E26D22] tabular-nums">02</span>
                  <span className="h-[2px] w-7 bg-[#E26D22]" aria-hidden="true" />
                </div>
                <h3 className="text-[21px] font-extrabold text-[#171717] mb-3">
                  Talk to Us
                </h3>
                <p className="text-[15px] leading-[1.75] text-[#626262] mb-4">
                  Prefer speaking directly? Reach our team through the approved UAE business contact number.
                </p>
                <p className="text-[14.5px] font-bold text-[#171717] mb-6">
                  {GLOBAL_PHONE_DISPLAY}
                </p>
              </div>
              <div>
                <a
                  href={GLOBAL_PHONE_TEL}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#D8D4CC] hover:border-[#E26D22] text-[#171717] hover:text-[#E26D22] text-[13.5px] font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                  <span>Call Our Team</span>
                </a>
              </div>
            </div>

            {/* 03 — Chat on WhatsApp */}
            <div
              data-contact-channel
              className="py-8 lg:py-10 lg:pl-10 border-t lg:border-t-0 border-[#E8E5E0] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[13px] font-bold text-[#E26D22] tabular-nums">03</span>
                  <span className="h-[2px] w-7 bg-[#E26D22]" aria-hidden="true" />
                </div>
                <h3 className="text-[21px] font-extrabold text-[#171717] mb-3">
                  Chat on WhatsApp
                </h3>
                <p className="text-[15px] leading-[1.75] text-[#626262] mb-4">
                  Have a quick question or want to discuss the next steps? Connect with our team through WhatsApp.
                </p>
                <p className="text-[14.5px] font-bold text-[#171717] mb-6">
                  {GLOBAL_PHONE_DISPLAY}
                </p>
              </div>
              <div>
                <a
                  href={GLOBAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#D8D4CC] hover:border-[#E26D22] text-[#171717] hover:text-[#E26D22] text-[13.5px] font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — CONTACT FAQ (Accessible Editorial Accordion)
         ===================================================================== */}
      <section
        id="contact-faq"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
      >
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[720px] mb-10 sm:mb-12">
            <p className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-3">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.12] tracking-[-0.025em]">
              Before We Start the Conversation.
            </h2>
          </div>

          <div className="divide-y divide-[#E8E5E0] border-t border-b border-[#E8E5E0]">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    id={`${faq.id}-trigger`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E26D22] rounded-lg cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[13px] font-bold text-[#E26D22] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[16.5px] sm:text-[18px] font-bold transition-colors ${
                          isOpen ? 'text-[#E26D22]' : 'text-[#171717]'
                        }`}
                      >
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E26D22]' : 'text-[#626262]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`${faq.id}-panel`}
                    role="region"
                    aria-labelledby={`${faq.id}-trigger`}
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="pl-8 sm:pl-9 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#626262] max-w-[780px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — FINAL CTA
         ===================================================================== */}
      <section
        id="contact-cta"
        className="py-20 sm:py-24 lg:py-28 bg-[#FAF9F6]"
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <p
            data-contact-cta
            className="text-[#E26D22] font-bold text-[11.5px] tracking-[0.22em] uppercase mb-4"
          >
            LET&apos;S GET STARTED
          </p>

          <h2
            data-contact-cta
            className="text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.03em] mb-5"
          >
            Your Next Chapter <span className="text-[#E26D22]">Starts With a Conversation.</span>
          </h2>

          <p
            data-contact-cta
            className="text-[#626262] text-[15.5px] sm:text-[17.5px] leading-[1.75] max-w-[660px] mx-auto mb-9"
          >
            Every meaningful project begins with understanding the challenge. Share your ideas, ask a question or tell us where you want your business to go next. We are ready to explore the possibilities with you.
          </p>

          <div
            data-contact-cta
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#inquiry-form"
              onClick={scrollToForm}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[15px] font-bold tracking-wide shadow-[0_10px_28px_rgba(226,109,34,0.3)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={GLOBAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-full bg-[#FFFFFF] border border-[#D8D4CC] hover:border-[#171717] text-[#171717] text-[15px] font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 text-[#E26D22]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
