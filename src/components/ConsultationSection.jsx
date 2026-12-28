import React, { useState, useRef, useEffect, useId } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Lock, ChevronDown, Check, AlertCircle, User, Mail, MessageSquare } from 'lucide-react';
import LiquidButton from './LiquidButton';
import InternationalPhoneInput from './InternationalPhoneInput';

gsap.registerPlugin(ScrollTrigger);

export default function ConsultationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    phoneE164: '',
    phoneIso: 'AE',
    phoneValid: false,
    countryCode: '+971',
    budget: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [mobileCountryDropdownOpen, setMobileCountryDropdownOpen] = useState(false);
  const countryDropdownRef = useRef(null);
  const mobileCountryDropdownRef = useRef(null);
  const mobileCardRef = useRef(null);
  const skylineClipId = `consult-skyline-clip-${useId().replace(/[^a-zA-Z0-9-_]/g, '')}`;

  const countries = [
    { code: '+971', name: 'UAE', flag: '🇦🇪' },
    { code: '+966', name: 'Saudi Arabia', flag: '🇸🇦' },
    { code: '+974', name: 'Qatar', flag: '🇶🇦' },
    { code: '+968', name: 'Oman', flag: '🇴🇲' },
    { code: '+965', name: 'Kuwait', flag: '🇰🇼' },
    { code: '+973', name: 'Bahrain', flag: '🇧🇭' },
    { code: '+44', name: 'United Kingdom', flag: '🇬🇧' },
    { code: '+1', name: 'United States', flag: '🇺🇸' },
  ];

  // Close country dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
        setCountryDropdownOpen(false);
      }
      if (mobileCountryDropdownRef.current && !mobileCountryDropdownRef.current.contains(event.target)) {
        setMobileCountryDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Subtle mobile/tablet entrance animation (respects prefers-reduced-motion)
  useEffect(() => {
    const el = mobileCardRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth >= 1024) return;

    const ctx = gsap.context(() => {
      const introItems = el.querySelectorAll('[data-mob-intro]');
      const benefits = el.querySelectorAll('[data-mob-benefit]');
      const skyline = el.querySelector('[data-mob-skyline]');
      const formWrap = el.querySelector('[data-mob-form]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });

      if (introItems.length) {
        tl.fromTo(
          introItems,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
      }
      if (benefits.length) {
        tl.fromTo(
          benefits,
          { opacity: 0, x: -12 },
          { opacity: 1, x: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' },
          0.2
        );
      }
      if (skyline) {
        tl.fromTo(
          skyline,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform,opacity' },
          0.22
        );
      }
      if (formWrap) {
        tl.fromTo(
          formWrap,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' },
          0.32
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field);
  };

  const validateField = (field) => {
    let err = '';
    if (field === 'name' && !formData.name.trim()) {
      err = 'Your name is required';
    } else if (field === 'email') {
      if (!formData.email.trim()) {
        err = 'Corporate email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        err = 'Please enter a valid corporate email';
      }
    } else if (field === 'phone') {
      if (!formData.phone.trim()) {
        err = 'Phone number is required';
      } else if (!formData.phoneValid && !/^[0-9\s().+-]{7,18}$/.test(formData.phone.trim())) {
        err = 'Please enter a valid international phone number';
      }
    } else if (field === 'message' && !formData.message.trim()) {
      err = 'Please tell us about your project';
    }

    setErrors((prev) => ({ ...prev, [field]: err }));
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nameErr = validateField('name');
    const emailErr = validateField('email');
    const phoneErr = validateField('phone');
    const msgErr = validateField('message');

    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true,
    });

    if (nameErr || emailErr || phoneErr || msgErr) {
      return;
    }

    setLoading(true);
    try {
      const ctx = {
        page_url: window.location.pathname + window.location.search,
        referrer: document.referrer || '',
        utm_source: new URLSearchParams(window.location.search).get('utm_source') || '',
        utm_medium: new URLSearchParams(window.location.search).get('utm_medium') || '',
        utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign') || '',
      };
      const res = await fetch('/api/public/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phoneE164 || `${formData.countryCode} ${formData.phone.trim()}`.trim(),
          phone_iso_code: formData.phoneIso || 'AE',
          phone_country_code: formData.countryCode || '+971',
          budget: formData.budget || '',
          message: formData.message.trim(),
          source_page: window.location.pathname || '/',
          ...ctx,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        phoneE164: '',
        phoneIso: 'AE',
        phoneValid: false,
        countryCode: '+971',
        budget: '',
        message: '',
      });
    } catch {
      setErrors((prev) => ({ ...prev, message: 'Unable to submit right now. Please try WhatsApp or email.' }));
    } finally {
      setLoading(false);
    }
  };

  const benefitPoints = [
    'Expert Guidance',
    'Tailored Strategy',
    'Real Business Growth',
  ];

  return (
    <section
      id="contact"
      className="w-full bg-[#FAFAF8] py-8 sm:py-12 lg:py-16 scroll-mt-20 lg:scroll-mt-24 selection:bg-[#FF4D0A] selection:text-white"
    >
      <div className="max-w-[1540px] 2xl:max-w-[1672px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* ============================================================ */}
        {/* DESKTOP LAYOUT (>= 1024px): Exact design.jpg Background Overlay */}
        {/* ============================================================ */}
        <div className="hidden lg:block relative w-full min-h-[730px] xl:min-h-[820px] 2xl:min-h-[880px] 2xl:aspect-[1672/941] rounded-[36px] overflow-hidden select-none">
          {/* Approved Untouched Background Image */}
          <img
            src="/images/design.jpg"
            alt="Optimizers Global Consultation Background"
            className="absolute inset-0 w-full h-full object-cover 2xl:object-fill object-center pointer-events-none z-0"
          />

          {/* Left Column Content - Positioned with exact proportions */}
          <div className="absolute top-[14%] xl:top-[17.5%] left-[6.8%] w-[35%] max-w-[480px] z-10 flex flex-col pointer-events-auto select-text">
            {/* Small Eyebrow Heading */}
            <div className="flex items-center gap-2.5 mb-2.5 xl:mb-3.5">
              <span className="w-5 h-[2px] bg-[#FF4D0A] rounded-full inline-block" />
              <span className="text-[#FF4D0A] font-bold text-[12px] xl:text-[13px] tracking-[0.16em] uppercase">
                LET'S TALK
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-[34px] xl:text-[45px] 2xl:text-[52px] font-extrabold text-[#111111] leading-[1.08] tracking-[-0.03em] mb-3 xl:mb-4">
              Get a Free
              <br />
              Consultation
            </h2>

            {/* Description */}
            <p className="text-[#666666] text-[14px] xl:text-[16px] leading-[1.6] xl:leading-[1.65] font-normal max-w-[420px] mb-5 xl:mb-8">
              Share your requirements and our team will get in touch with a tailored plan for your business.
            </p>

            {/* Three Benefits */}
            <ul className="space-y-3 xl:space-y-4">
              {benefitPoints.map((point, idx) => (
                <li key={idx} className="flex items-center gap-3 xl:gap-3.5">
                  <span className="w-[3px] h-[16px] xl:h-[18px] bg-[#FF4D0A] rounded-full flex-shrink-0" />
                  <span className="text-[#111111] font-bold text-[14px] xl:text-[16px] tracking-[-0.01em]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column (Form) - Positioned with exact proportions on top of design.jpg */}
          <div className="absolute top-[14%] xl:top-[17.5%] left-[43.7%] w-[49.9%] z-10 pointer-events-auto pb-6">
            {submitted ? (
              <div className="p-10 xl:p-14 text-center bg-[#FFF8F5]/90 backdrop-blur-xs rounded-3xl border border-[#FFE2D6] animate-in fade-in zoom-in-95 duration-300 shadow-sm">
                <div className="w-16 h-16 bg-[#FF4D0A] rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-[0_10px_24px_rgba(255,77,10,0.35)]">
                  <Check className="w-8 h-8 stroke-[2.5]" />
                </div>
                <h3 className="text-[26px] font-extrabold text-[#111111] mb-2 tracking-tight">
                  Request Received!
                </h3>
                <p className="text-[#666666] text-[15px] max-w-[420px] mx-auto leading-relaxed mb-6">
                  Thank you for reaching out. Our global strategy team has received your project details and will contact you with a customized roadmap within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-7 py-3 rounded-full bg-[#111111] text-white text-[14px] font-bold hover:bg-[#FF4D0A] transition-colors duration-200 shadow-md cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 xl:space-y-5" noValidate>
                {/* Row 1 — Two Columns */}
                <div className="grid grid-cols-2 gap-x-4 xl:gap-x-6">
                  {/* Your Name * */}
                  <div>
                    <label
                      htmlFor="desktop-name"
                      className="block text-[13px] xl:text-[14px] font-bold text-[#111111] mb-1.5"
                    >
                      Your Name <span className="text-[#FF4D0A]">*</span>
                    </label>
                    <input
                      id="desktop-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      placeholder="Enter your name"
                      className={`w-full h-[50px] xl:h-[58px] px-4 rounded-[12px] border ${
                        errors.name && touched.name ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                      } text-[#111111] placeholder:text-[#9CA3AF] text-[14px] xl:text-[15px] focus:outline-none focus:border-[#FF4D0A] focus:ring-3 focus:ring-[#FF4D0A]/10 transition-all shadow-2xs`}
                    />
                    {errors.name && touched.name && (
                      <p className="text-red-500 text-[11px] xl:text-[12px] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Corporate Email * */}
                  <div>
                    <label
                      htmlFor="desktop-email"
                      className="block text-[13px] xl:text-[14px] font-bold text-[#111111] mb-1.5"
                    >
                      Corporate Email <span className="text-[#FF4D0A]">*</span>
                    </label>
                    <input
                      id="desktop-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      placeholder="name@company.com"
                      className={`w-full h-[50px] xl:h-[58px] px-4 rounded-[12px] border ${
                        errors.email && touched.email ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                      } text-[#111111] placeholder:text-[#9CA3AF] text-[14px] xl:text-[15px] focus:outline-none focus:border-[#FF4D0A] focus:ring-3 focus:ring-[#FF4D0A]/10 transition-all shadow-2xs`}
                    />
                    {errors.email && touched.email && (
                      <p className="text-red-500 text-[11px] xl:text-[12px] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2 — Two Columns */}
                <div className="grid grid-cols-2 gap-x-4 xl:gap-x-6">
                  {/* Phone Number * */}
                  <div>
                    <label
                      htmlFor="desktop-phone"
                      className="block text-[13px] xl:text-[14px] font-bold text-[#111111] mb-1.5"
                    >
                      Phone Number <span className="text-[#FF4D0A]">*</span>
                    </label>
                    <InternationalPhoneInput
                      value={formData.phone}
                      defaultCountry={formData.phoneIso}
                      hasError={Boolean(errors.phone && touched.phone)}
                      onBlur={() => handleBlur('phone')}
                      onChange={(info) => {
                        setFormData((prev) => ({
                          ...prev,
                          phone: info.raw,
                          phoneE164: info.e164,
                          phoneIso: info.isoCode,
                          phoneValid: info.valid,
                          countryCode: info.dialCode,
                        }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                    />
                    {errors.phone && touched.phone && (
                      <p className="text-red-500 text-[11px] xl:text-[12px] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Monthly Budget */}
                  <div>
                    <label
                      htmlFor="desktop-budget"
                      className="block text-[13px] xl:text-[14px] font-bold text-[#111111] mb-1.5"
                    >
                      Monthly Budget
                    </label>
                    <div className="relative">
                      <select
                        id="desktop-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`w-full h-[50px] xl:h-[58px] px-4 pr-10 rounded-[12px] border border-[#D1D5DB] bg-white text-[14px] xl:text-[15px] appearance-none focus:outline-none focus:border-[#FF4D0A] focus:ring-3 focus:ring-[#FF4D0A]/10 transition-all cursor-pointer shadow-2xs ${
                          formData.budget ? 'text-[#111111] font-medium' : 'text-[#6B7280]'
                        }`}
                      >
                        <option value="" disabled>
                          Select budget
                        </option>
                        <option value="under-5k" className="text-[#111111]">
                          &lt; $5,000
                        </option>
                        <option value="5k-10k" className="text-[#111111]">
                          $5,000 - $10,000
                        </option>
                        <option value="10k-25k" className="text-[#111111]">
                          $10,000 - $25,000
                        </option>
                        <option value="25k-50k" className="text-[#111111]">
                          $25,000 - $50,000
                        </option>
                        <option value="50k-plus" className="text-[#111111]">
                          $50,000+
                        </option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#111111] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Row 3 — Full Width Textarea */}
                <div>
                  <label
                    htmlFor="desktop-message"
                    className="block text-[13px] xl:text-[14px] font-bold text-[#111111] mb-1.5"
                  >
                    Tell Us About Your Project <span className="text-[#FF4D0A]">*</span>
                  </label>
                  <textarea
                    id="desktop-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    placeholder="What would you like to achieve?"
                    className={`w-full h-[110px] xl:h-[135px] p-4 rounded-[12px] border ${
                      errors.message && touched.message ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                    } text-[#111111] placeholder:text-[#9CA3AF] text-[14px] xl:text-[15px] resize-none focus:outline-none focus:border-[#FF4D0A] focus:ring-3 focus:ring-[#FF4D0A]/10 transition-all shadow-2xs`}
                  />
                  {errors.message && touched.message && (
                    <p className="text-red-500 text-[11px] xl:text-[12px] mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Row 4 — Submit Button */}
                <div className="pt-0.5 xl:pt-1">
                  <LiquidButton
                    type="submit"
                    disabled={loading}
                    size="none"
                    fillColor="#111111"
                    textColor="#FFFFFF"
                    activeTextColor="#FFFFFF"
                    borderColor="#FF4D0A"
                    className="w-full h-[58px] xl:h-[68px] bg-gradient-to-r from-[#FF4D0A] via-[#FF5500] to-[#FF6A28] font-bold text-[16px] xl:text-[18px] tracking-wide shadow-[0_12px_28px_rgba(255,77,10,0.32)] hover:shadow-[0_16px_34px_rgba(255,77,10,0.42)]"
                    contentClassName="gap-2.5"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        <span>Processing...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Request</span>
                        <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                      </>
                    )}
                  </LiquidButton>
                </div>

                {/* Row 5 — Privacy Note */}
                <div className="flex items-center justify-center gap-2 pt-0.5 xl:pt-1 text-[#666666] text-[12px] xl:text-[14px]">
                  <Lock className="w-3.5 h-3.5 text-[#71717A] flex-shrink-0" />
                  <span>No spam. Your information stays private.</span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* MOBILE & TABLET LAYOUT (< 1024px): Curved Skyline + Editorial Form */}
        {/* ============================================================ */}
        <div
          ref={mobileCardRef}
          className="block lg:hidden relative max-w-[660px] mx-auto bg-[#FDFBF8] rounded-[28px] sm:rounded-[34px] border border-[#EDE7DF] shadow-[0_24px_64px_rgba(17,17,17,0.06)] overflow-hidden"
        >
          {/* Decorative Soft Pale-Peach Architectural Shapes in Upper Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 w-[260px] sm:w-[360px] h-[300px] sm:h-[380px] rounded-full opacity-75"
            style={{
              background:
                'radial-gradient(circle at 65% 35%, rgba(252, 224, 204, 0.75) 0%, rgba(253, 241, 232, 0.35) 55%, transparent 80%)',
            }}
          />

          {/* AREA A — Introductory Content */}
          <div className="relative z-20 px-4 min-[375px]:px-5 sm:px-8 pt-6 sm:pt-9 pb-2">
            {/* Eyebrow */}
            <div data-mob-intro className="flex items-center gap-2.5 mb-2.5 sm:mb-3">
              <span className="w-5 h-[2px] bg-[#FF4D0A] rounded-full inline-block" aria-hidden="true" />
              <span className="text-[#FF4D0A] font-bold text-[11.5px] sm:text-[13px] tracking-[0.18em] uppercase">
                LET&apos;S TALK
              </span>
            </div>

            {/* Two-Line Editorial Headline */}
            <h2
              data-mob-intro
              className="text-[32px] min-[360px]:text-[36px] min-[400px]:text-[39px] sm:text-[46px] font-extrabold text-[#111111] leading-[1.06] tracking-[-0.03em] mb-3 sm:mb-4"
            >
              Get a Free
              <br />
              Consultation
            </h2>

            {/* Supporting Description */}
            <p
              data-mob-intro
              className="text-[#555555] text-[14px] min-[375px]:text-[14.5px] sm:text-[16px] leading-[1.58] font-normal max-w-[340px] sm:max-w-[440px] mb-5 sm:mb-6"
            >
              Share your requirements and our team will get in touch with a tailored plan for your business.
            </p>

            {/* Three Benefits with Orange Vertical Strokes */}
            <ul className="space-y-2.5 sm:space-y-3 relative z-20 max-w-[65%] min-[400px]:max-w-[60%]">
              {benefitPoints.map((point, idx) => (
                <li key={idx} data-mob-benefit className="flex items-center gap-2.5 sm:gap-3">
                  <span className="w-[3px] h-[16px] sm:h-[18px] bg-[#FF4D0A] rounded-full flex-shrink-0" aria-hidden="true" />
                  <span className="text-[#111111] font-bold text-[13.5px] min-[375px]:text-[14.5px] sm:text-[16px] leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* AREA B — Curved Dubai Skyline Composition (Burj Khalifa on Right) */}
          <div
            data-mob-skyline
            className="relative w-full h-[225px] min-[375px]:h-[250px] sm:h-[310px] -mt-20 min-[375px]:-mt-24 sm:-mt-32 pointer-events-none select-none overflow-hidden"
          >
            {/* Responsive Normalized SVG ClipPath (scales cleanly across all mobile/tablet widths) */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id={skylineClipId} clipPathUnits="objectBoundingBox">
                  <path d="M 0 0.88 C 0.28 0.76, 0.62 0.42, 1 0.0 L 1 0.68 C 0.72 0.96, 0.36 0.94, 0 0.88 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Pale Peach Background Sweeping Curve */}
            <svg
              viewBox="0 0 400 220"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <path
                d="M 0 192 C 115 162, 245 88, 400 0 L 400 220 L 0 220 Z"
                fill="#FCE8DA"
                opacity="0.72"
              />
            </svg>

            {/* Standalone Dubai Skyline Asset Clipped to Curved Wave */}
            <div
              className="absolute inset-0 w-full h-full z-10 overflow-hidden"
              style={{
                clipPath: `url(#${skylineClipId})`,
                WebkitClipPath: `url(#${skylineClipId})`,
              }}
            >
              <img
                src="/images/burj_khalifa.jpg"
                alt="Dubai Skyline featuring Burj Khalifa"
                className="w-[120%] max-w-none h-full object-cover object-[50%_18%] translate-x-[4%]"
              />
              {/* Subtle warm golden-hour tint matching reference */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#FDF6EE]/75 via-transparent to-[#FFB87A]/10"
              />
            </div>

            {/* Smooth Orange Curved Accent & Seamless White Form Transition */}
            <svg
              viewBox="0 0 400 220"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full z-20"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`${skylineClipId}-orange`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF7A28" />
                  <stop offset="55%" stopColor="#FF5500" />
                  <stop offset="100%" stopColor="#FF6B1A" />
                </linearGradient>
              </defs>
              {/* Smooth Orange Crescent Wave near bottom-left */}
              <path
                d="M 0 198 C 58 158, 128 160, 195 186 C 142 184, 72 192, 0 212 Z"
                fill={`url(#${skylineClipId}-orange)`}
              />
              {/* White Form Base Flowing Out of the Curved Skyline */}
              <path
                d="M 0 206 C 100 174, 175 188, 255 194 C 325 199, 370 178, 400 148 L 400 220 L 0 220 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* AREA C — Consultation Form (Flows seamlessly out of the white curve) */}
          <div data-mob-form className="relative z-20 bg-white px-4 min-[375px]:px-5 sm:px-8 pt-2 sm:pt-3 pb-7 sm:pb-10">
            {submitted ? (
              <div className="p-6 sm:p-8 text-center bg-[#FFF8F5] rounded-2xl border border-[#FFE2D6]">
                <div className="w-14 h-14 bg-[#FF4D0A] rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-md">
                  <Check className="w-7 h-7 stroke-[2.5]" />
                </div>
                <h3 className="text-[22px] font-extrabold text-[#111111] mb-2">Request Received!</h3>
                <p className="text-[#666666] text-[14px] leading-relaxed mb-6">
                  Thank you for reaching out. Our global strategy team has received your project details and will contact you with a customized roadmap within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#111111] text-white text-[13px] font-bold hover:bg-[#FF4D0A] transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4" noValidate>
                {/* Your Name * */}
                <div>
                  <label
                    htmlFor="mobile-name"
                    className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                  >
                    Your Name <span className="text-[#FF4D0A]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <User
                      className="w-[18px] h-[18px] text-[#8E95A2] absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="mobile-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      placeholder="Enter your name"
                      className={`w-full min-h-[46px] h-[48px] sm:h-[52px] pl-10 pr-4 rounded-[12px] border ${
                        errors.name && touched.name ? 'border-red-500 bg-red-50/20' : 'border-[#D6D9DF] bg-white'
                      } text-[#111111] placeholder:text-[#9CA3AF] text-[16px] focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/15 transition-all`}
                    />
                  </div>
                  {errors.name && touched.name && (
                    <p className="text-red-500 text-[12px] mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Corporate Email * */}
                <div>
                  <label
                    htmlFor="mobile-email"
                    className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                  >
                    Corporate Email <span className="text-[#FF4D0A]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-[18px] h-[18px] text-[#8E95A2] absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="mobile-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      placeholder="name@company.com"
                      className={`w-full min-h-[46px] h-[48px] sm:h-[52px] pl-10 pr-4 rounded-[12px] border ${
                        errors.email && touched.email ? 'border-red-500 bg-red-50/20' : 'border-[#D6D9DF] bg-white'
                      } text-[#111111] placeholder:text-[#9CA3AF] text-[16px] focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/15 transition-all`}
                    />
                  </div>
                  {errors.email && touched.email && (
                    <p className="text-red-500 text-[12px] mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone Number * + Monthly Budget (stacked <390px, side-by-side >=390px) */}
                <div className="grid grid-cols-1 min-[390px]:grid-cols-[1.24fr_1fr] gap-3.5 sm:gap-4">
                  {/* Phone Number * */}
                  <div className="min-w-0">
                    <label
                      htmlFor="mobile-phone"
                      className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                    >
                      Phone Number <span className="text-[#FF4D0A]">*</span>
                    </label>
                    <InternationalPhoneInput
                      value={formData.phone}
                      defaultCountry={formData.phoneIso}
                      hasError={Boolean(errors.phone && touched.phone)}
                      onBlur={() => handleBlur('phone')}
                      onChange={(info) => {
                        setFormData((prev) => ({
                          ...prev,
                          phone: info.raw,
                          phoneE164: info.e164,
                          phoneIso: info.isoCode,
                          phoneValid: info.valid,
                          countryCode: info.dialCode,
                        }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                    />
                    {errors.phone && touched.phone && (
                      <p className="text-red-500 text-[12px] mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Monthly Budget */}
                  <div className="min-w-0">
                    <label
                      htmlFor="mobile-budget"
                      className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                    >
                      Monthly Budget
                    </label>
                    <div className="relative">
                      <select
                        id="mobile-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`w-full min-h-[46px] h-[48px] sm:h-[52px] px-2.5 sm:px-3.5 pr-7 sm:pr-9 rounded-[12px] border border-[#D6D9DF] bg-white text-[16px] appearance-none focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/15 transition-all cursor-pointer ${
                          formData.budget ? 'text-[#111111] font-medium' : 'text-[#6B7280]'
                        }`}
                      >
                        <option value="" disabled>
                          Select budget
                        </option>
                        <option value="under-5k" className="text-[#111111]">
                          &lt; $5,000
                        </option>
                        <option value="5k-10k" className="text-[#111111]">
                          $5,000 - $10,000
                        </option>
                        <option value="10k-25k" className="text-[#111111]">
                          $10,000 - $25,000
                        </option>
                        <option value="25k-50k" className="text-[#111111]">
                          $25,000 - $50,000
                        </option>
                        <option value="50k-plus" className="text-[#111111]">
                          $50,000+
                        </option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#111111] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Tell Us About Your Project * */}
                <div>
                  <label
                    htmlFor="mobile-message"
                    className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                  >
                    Tell Us About Your Project <span className="text-[#FF4D0A]">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare
                      className="w-[18px] h-[18px] text-[#8E95A2] absolute left-3.5 top-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <textarea
                      id="mobile-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={() => handleBlur('message')}
                      placeholder="What would you like to achieve?"
                      className={`w-full min-h-[104px] sm:min-h-[116px] pl-10 pr-4 py-3 rounded-[12px] border ${
                        errors.message && touched.message ? 'border-red-500 bg-red-50/20' : 'border-[#D6D9DF] bg-white'
                      } text-[#111111] placeholder:text-[#9CA3AF] text-[16px] resize-y focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/15 transition-all`}
                    />
                  </div>
                  {errors.message && touched.message && (
                    <p className="text-red-500 text-[12px] mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-1.5">
                  <LiquidButton
                    type="submit"
                    disabled={loading}
                    size="none"
                    fillColor="#111111"
                    textColor="#FFFFFF"
                    activeTextColor="#FFFFFF"
                    borderColor="#FF4D0A"
                    className="w-full h-[52px] sm:h-[56px] bg-gradient-to-r from-[#FF4D0A] to-[#FF6200] font-bold text-[16px] tracking-wide shadow-[0_12px_28px_rgba(255,77,10,0.3)]"
                    contentClassName="gap-2.5"
                  >
                    {loading ? (
                      <span>Processing...</span>
                    ) : (
                      <>
                        <span>Send Request</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </LiquidButton>
                </div>

                {/* Privacy Note */}
                <div className="flex items-center justify-center gap-2 pt-1 text-[#666666] text-[12.5px] sm:text-[13px]">
                  <Lock className="w-3.5 h-3.5 text-[#71717A] flex-shrink-0" aria-hidden="true" />
                  <span>No spam. Your information stays private.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
