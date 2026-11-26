import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Lock, ChevronDown, Check, AlertCircle } from 'lucide-react';
import LiquidButton from './LiquidButton';

export default function ConsultationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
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
      } else if (!/^[0-9\s-]{7,15}$/.test(formData.phone.trim())) {
        err = 'Please enter a valid phone number';
      }
    } else if (field === 'message' && !formData.message.trim()) {
      err = 'Please tell us about your project';
    }

    setErrors((prev) => ({ ...prev, [field]: err }));
    return err;
  };

  const handleSubmit = (e) => {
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
    // Simulate high-end agency form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        countryCode: '+971',
        budget: '',
        message: '',
      });
    }, 700);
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
          <div className="absolute top-[14%] xl:top-[17.5%] left-[6.8%] w-[35%] max-w-[480px] z-10 flex flex-col pointer-events-auto">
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
                    <div className="relative flex items-center">
                      {/* Interactive Country Selector */}
                      <div ref={countryDropdownRef} className="absolute left-3.5 z-20">
                        <button
                          type="button"
                          onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                          className="flex items-center gap-1.5 text-[#111111] font-semibold text-[13px] xl:text-[14px] hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          {/* UAE Flag SVG */}
                          <svg
                            viewBox="0 0 24 16"
                            className="w-5 h-3.5 rounded-[2px] shadow-xs flex-shrink-0"
                            aria-hidden="true"
                          >
                            <rect x="0" y="0" width="6" height="16" fill="#FF0000" />
                            <rect x="6" y="0" width="18" height="5.33" fill="#00732F" />
                            <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
                            <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
                          </svg>
                          <ChevronDown className="w-3 h-3 text-[#666666]" />
                          <span className="text-[#111111] ml-0.5">{formData.countryCode}</span>
                          <span className="h-4 w-[1px] bg-[#D1D5DB] ml-1 inline-block" />
                        </button>

                        {/* Country Dropdown Menu */}
                        {countryDropdownOpen && (
                          <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-neutral-200 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150">
                            {countries.map((c) => (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() => {
                                  setFormData((prev) => ({ ...prev, countryCode: c.code }));
                                  setCountryDropdownOpen(false);
                                }}
                                className="w-full px-3 py-2 flex items-center justify-between text-left hover:bg-neutral-50 text-[13px] text-[#111111]"
                              >
                                <span className="flex items-center gap-2">
                                  <span>{c.flag}</span>
                                  <span>{c.name}</span>
                                </span>
                                <span className="text-[#666666] font-medium">{c.code}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <input
                        id="desktop-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={() => handleBlur('phone')}
                        placeholder="50 123 4567"
                        className={`w-full h-[50px] xl:h-[58px] pl-[118px] pr-4 rounded-[12px] border ${
                          errors.phone && touched.phone ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                        } text-[#111111] placeholder:text-[#9CA3AF] text-[14px] xl:text-[15px] focus:outline-none focus:border-[#FF4D0A] focus:ring-3 focus:ring-[#FF4D0A]/10 transition-all shadow-2xs`}
                      />
                    </div>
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
        {/* MOBILE & TABLET LAYOUT (< 1024px): Stacked & Fully Responsive */}
        {/* ============================================================ */}
        <div className="block lg:hidden relative bg-white rounded-[24px] sm:rounded-[36px] border border-[#EAEAEA] shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden p-4 min-[380px]:p-6 sm:p-10">
          {/* Top Left Content */}
          <div className="mb-6">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-[2px] bg-[#FF4D0A] rounded-full inline-block" />
              <span className="text-[#FF4D0A] font-bold text-[12px] sm:text-[13px] tracking-[0.16em] uppercase">
                LET'S TALK
              </span>
            </div>

            <h2 className="text-[28px] min-[380px]:text-[32px] sm:text-[40px] font-extrabold text-[#111111] leading-[1.1] tracking-[-0.03em] mb-4">
              Get a Free Consultation
            </h2>

            <p className="text-[#666666] text-[14px] sm:text-[16px] leading-[1.65] font-normal mb-6">
              Share your requirements and our team will get in touch with a tailored plan for your business.
            </p>

            <ul className="space-y-3 mb-6">
              {benefitPoints.map((point, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-[3px] h-[18px] bg-[#FF4D0A] rounded-full flex-shrink-0" />
                  <span className="text-[#111111] font-bold text-[14.5px] sm:text-[16px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Decorative Skyline Visual on Mobile / Tablet (from approved design.jpg) */}
          <div className="relative w-full h-40 min-[380px]:h-48 sm:h-64 rounded-2xl overflow-hidden mb-6 sm:mb-8 border border-neutral-100 shadow-xs">
            <img
              src="/images/design.jpg"
              alt="Dubai Skyline"
              className="w-full h-full object-cover object-left-bottom"
            />
          </div>

          {/* Form Area on Mobile / Tablet */}
          <div>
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
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Your Name * */}
                <div>
                  <label
                    htmlFor="mobile-name"
                    className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                  >
                    Your Name <span className="text-[#FF4D0A]">*</span>
                  </label>
                  <input
                    id="mobile-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur('name')}
                    placeholder="Enter your name"
                    className={`w-full h-[52px] sm:h-[54px] px-4 rounded-[12px] border ${
                      errors.name && touched.name ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                    } text-[#111111] placeholder:text-[#9CA3AF] text-[14.5px] sm:text-[15px] focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/10 transition-all`}
                  />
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
                  <input
                    id="mobile-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    placeholder="name@company.com"
                    className={`w-full h-[52px] sm:h-[54px] px-4 rounded-[12px] border ${
                      errors.email && touched.email ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                    } text-[#111111] placeholder:text-[#9CA3AF] text-[14.5px] sm:text-[15px] focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/10 transition-all`}
                  />
                  {errors.email && touched.email && (
                    <p className="text-red-500 text-[12px] mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone Number * */}
                <div>
                  <label
                    htmlFor="mobile-phone"
                    className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                  >
                    Phone Number <span className="text-[#FF4D0A]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <div ref={mobileCountryDropdownRef} className="absolute left-3 z-20">
                      <button
                        type="button"
                        onClick={() => setMobileCountryDropdownOpen(!mobileCountryDropdownOpen)}
                        className="flex items-center gap-1.5 text-[#111111] font-semibold text-[13.5px] cursor-pointer focus:outline-none"
                      >
                        <svg
                          viewBox="0 0 24 16"
                          className="w-4 h-3 rounded-[2px] shadow-xs flex-shrink-0"
                          aria-hidden="true"
                        >
                          <rect x="0" y="0" width="6" height="16" fill="#FF0000" />
                          <rect x="6" y="0" width="18" height="5.33" fill="#00732F" />
                          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
                          <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
                        </svg>
                        <ChevronDown className="w-3 h-3 text-[#666666]" />
                        <span className="text-[#111111]">{formData.countryCode}</span>
                        <span className="h-4 w-[1px] bg-[#D1D5DB] ml-0.5 inline-block" />
                      </button>

                      {/* Mobile Country Dropdown Menu */}
                      {mobileCountryDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-neutral-200 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150">
                          {countries.map((c) => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, countryCode: c.code }));
                                setMobileCountryDropdownOpen(false);
                              }}
                              className="w-full px-3 py-2 flex items-center justify-between text-left hover:bg-neutral-50 text-[13px] text-[#111111]"
                            >
                              <span className="flex items-center gap-2">
                                <span>{c.flag}</span>
                                <span>{c.name}</span>
                              </span>
                              <span className="text-[#666666] font-medium">{c.code}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <input
                      id="mobile-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur('phone')}
                      placeholder="50 123 4567"
                      className={`w-full h-[52px] sm:h-[54px] pl-[105px] pr-4 rounded-[12px] border ${
                        errors.phone && touched.phone ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                      } text-[#111111] placeholder:text-[#9CA3AF] text-[14.5px] sm:text-[15px] focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/10 transition-all`}
                    />
                  </div>
                  {errors.phone && touched.phone && (
                    <p className="text-red-500 text-[12px] mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Monthly Budget */}
                <div>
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
                      className={`w-full h-[52px] sm:h-[54px] px-4 pr-10 rounded-[12px] border border-[#D1D5DB] bg-white text-[14.5px] sm:text-[15px] appearance-none focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/10 transition-all cursor-pointer ${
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

                {/* Tell Us About Your Project * */}
                <div>
                  <label
                    htmlFor="mobile-message"
                    className="block text-[13.5px] sm:text-[14px] font-bold text-[#111111] mb-1.5"
                  >
                    Tell Us About Your Project <span className="text-[#FF4D0A]">*</span>
                  </label>
                  <textarea
                    id="mobile-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    placeholder="What would you like to achieve?"
                    className={`w-full h-[110px] sm:h-[120px] p-4 rounded-[12px] border ${
                      errors.message && touched.message ? 'border-red-500 bg-red-50/20' : 'border-[#D1D5DB] bg-white'
                    } text-[#111111] placeholder:text-[#9CA3AF] text-[14.5px] sm:text-[15px] resize-none focus:outline-none focus:border-[#FF4D0A] focus:ring-2 focus:ring-[#FF4D0A]/10 transition-all`}
                  />
                  {errors.message && touched.message && (
                    <p className="text-red-500 text-[12px] mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <LiquidButton
                    type="submit"
                    disabled={loading}
                    size="none"
                    fillColor="#111111"
                    textColor="#FFFFFF"
                    activeTextColor="#FFFFFF"
                    borderColor="#FF4D0A"
                    className="w-full h-[54px] sm:h-[58px] bg-gradient-to-r from-[#FF4D0A] to-[#FF6200] font-bold text-[15.5px] sm:text-[16px] tracking-wide shadow-[0_10px_25px_rgba(255,77,10,0.3)]"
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
                  <Lock className="w-3.5 h-3.5 text-[#71717A] flex-shrink-0" />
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
