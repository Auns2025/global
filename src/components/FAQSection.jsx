import React, { useState } from 'react';
import { Plus, Minus, ArrowRight, Check } from 'lucide-react';

const FAQ_DATA = [
  {
    id: '01',
    number: '01',
    question: 'How are digital marketing and growth engagements structured at Optimizers Global?',
    answer:
      'Our engagements are structured around clear commercial milestones and transparent retainers, ranging from dedicated channel optimization to full-funnel digital management. Every proposal is customized based on your business model, target geographies, competitive landscape, and growth velocity.',
  },
  {
    id: '02',
    number: '02',
    question: 'How long does organic SEO take to generate compounding commercial returns?',
    answer:
      'Most organic campaigns begin generating measurable visibility and high-intent traffic within 3 to 6 months. Low-competition keywords and technical fixes often demonstrate momentum within 60 to 90 days, while highly competitive sectors typically require 6 to 9 months of consistent technical foundation, on-page depth, and authoritative digital PR.',
  },
  {
    id: '03',
    number: '03',
    question: 'Which digital marketing channels deliver the highest ROI for ambitious brands?',
    answer:
      'The optimal channel mix depends on customer purchase intent and sales cycles. High-intent search (Google Ads and SEO) drives rapid, qualified inbound leads for B2B and corporate services. For consumer brands and lifestyle enterprises, Meta Ads (Instagram/Facebook) and short-form video create rapid top-of-funnel customer acquisition, while retention flows compound lifetime value.',
  },
  {
    id: '04',
    number: '04',
    question: 'Where are Optimizers Global clients located and how does the agency operate across borders?',
    answer:
      'With the UAE as our primary operational hub, Optimizers Global manages digital growth strategies for businesses across the GCC, Europe, North America, and emerging international markets. Our infrastructure, bilingual teams, and cross-border capabilities enable seamless campaign coordination across multiple time zones.',
  },
  {
    id: '05',
    number: '05',
    question: 'What distinguishes Optimizers Global from traditional digital agencies?',
    answer:
      'We prioritize measurable commercial outcomes—pipeline velocity, customer acquisition efficiency, and verified ROI—over vanity metrics. Every engagement is supported by strategy-led creative, direct specialist access, transparent real-time reporting dashboards, and a disciplined 4-stage growth framework.',
  },
  {
    id: '06',
    number: '06',
    question: 'Can Optimizers manage integrated search (SEO) and performance paid media simultaneously?',
    answer:
      'Yes. Integrating organic SEO and paid media creates an essential compounding advantage. Paid campaigns drive immediate high-intent customer acquisition from day one, while SEO builds sustainable long-term authority, systematically lowering blended customer acquisition costs over time.',
  },
  {
    id: '07',
    number: '07',
    question: 'Do you offer multilingual marketing and regional localization?',
    answer:
      'Yes. All core services—including SEO, paid ad creative, video marketing, and localized landing pages—are executed natively in Arabic, English, and key international languages, ensuring authentic cultural resonance across both regional GCC demographics and international markets.',
  },
  {
    id: '08',
    number: '08',
    question: 'How do we begin a strategic partnership with Optimizers Global?',
    answer:
      'Getting started is straightforward. Request a consultation or reach out via WhatsApp. Our team will review your current digital footprint, assess market opportunities, and present a tailored 90-day growth strategy with defined milestones, deliverables, and transparent investment terms.',
  },
];

export default function FAQSection() {
  // First item open by default
  const [activeId, setActiveId] = useState('01');

  const toggleFAQ = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-12 bg-white text-[#111111]"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* ── Background Subtle Light Grid ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #EAEAEA 1px, transparent 1px), linear-gradient(to bottom, #EAEAEA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* ── Background Soft Glows ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-[-10%] w-[550px] h-[550px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255, 77, 10, 0.04) 0%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-[-8%] w-[650px] h-[650px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 196, 214, 0.04) 0%, transparent 70%)',
          filter: 'blur(95px)',
        }}
      />

      {/* ── Main Section Container (1380px max) ── */}
      <div className="relative z-10 max-w-[1380px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-14 xl:gap-16">
          {/* ══════════════════════════════════════════════════════════════
              LEFT COLUMN — EDITORIAL HEADING & CONSULTATION CARD (~33%)
             ══════════════════════════════════════════════════════════════ */}
          <div className="w-full lg:w-[35%] xl:w-[33%] shrink-0 flex flex-col">
            {/* Small FAQ Label with Horizontal Orange Line */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#FF4D0A] shrink-0 rounded-full" />
              <p className="text-[#FF4D0A] text-[12px] font-bold tracking-[0.24em] uppercase font-neue">
                FAQ
              </p>
            </div>

            {/* Main Stacked Editorial Heading */}
            <h2 className="font-neue font-black text-[44px] sm:text-[54px] md:text-[60px] lg:text-[64px] leading-[1.04] tracking-[-0.035em] mb-8 sm:mb-10">
              <span className="block text-[#111111]">Common</span>
              <span className="block text-[#111111]">questions</span>
              <span className="block text-[#111111]">about</span>
              <span className="block text-[#777777]">strategy</span>
              <span className="block text-[#777777]">& digital</span>
              <span className="block text-[#777777]">growth</span>
            </h2>

            {/* ── Consultation Card ── */}
            <div className="group relative rounded-[22px] border border-[#EAEAEA] bg-[#FAFAF8] p-6 sm:p-8 overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_44px_rgba(255,77,10,0.1)] hover:border-[#FF4D0A]/50 transition-all duration-300">
              {/* Top-Left Orange Corner Glow & Accent */}
              <svg className="absolute top-0 left-0 w-14 h-14 pointer-events-none z-20" viewBox="0 0 56 56" fill="none">
                <path d="M 0 28 L 0 20 C 0 8.954 8.954 0 20 0 L 28 0" stroke="#FF4D0A" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              {/* Bottom-Right Orange Corner Accent */}
              <svg className="absolute bottom-0 right-0 w-14 h-14 pointer-events-none z-20" viewBox="0 0 56 56" fill="none">
                <path d="M 56 28 L 56 36 C 56 47.046 47.046 56 36 56 L 28 56" stroke="#FF4D0A" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col">
                <h3 className="text-[#111111] font-neue text-[20px] sm:text-[21px] font-bold leading-snug tracking-tight mb-2.5">
                  Have a specific question about your business?
                </h3>
                <p className="text-[#666666] text-[13.5px] sm:text-[14px] leading-[1.65] font-normal font-poppins mb-6">
                  Talk directly with our senior digital growth specialists. Free strategy consultation, transparent insights, and zero sales pressure.
                </p>

                {/* WhatsApp CTA Button */}
                <a
                  href="https://wa.me/97141234567?text=Hello%20Optimizers%20Team%2C%20I%20have%20a%20question%20about%20digital%20strategy%20and%20growth."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-[52px] sm:h-[56px] rounded-full bg-gradient-to-r from-[#25D366] to-[#1EBE5D] hover:brightness-105 text-white font-bold text-[15px] sm:text-[15.5px] font-poppins flex items-center justify-center gap-3 shadow-[0_8px_24px_rgba(37,211,102,0.3)] transition-all duration-300 group cursor-pointer hover:shadow-[0_12px_28px_rgba(37,211,102,0.45)] hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-10.416c-4.409 0-8 3.59-8 8 0 1.41.367 2.732 1.006 3.88l-1.069 3.91 4.026-1.055c1.107.604 2.375.946 3.725.946 4.409 0 8-3.591 8-8s-3.591-7.681-7.688-7.681z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                {/* Bottom Reassurance Row */}
                <div className="flex items-center justify-between gap-2 mt-6 pt-5 border-t border-[#EAEAEA]">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#FF4D0A]/10 text-[#FF4D0A] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="text-[#333333] text-[12px] font-medium font-poppins">
                      Free consultation
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#FF4D0A]/10 text-[#FF4D0A] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="text-[#333333] text-[12px] font-medium font-poppins">
                      No commitment
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              RIGHT COLUMN — EIGHT FAQ ACCORDION ROWS (~67%)
             ══════════════════════════════════════════════════════════════ */}
          <div className="w-full lg:w-[65%] xl:w-[67%] flex flex-col space-y-3.5">
            {FAQ_DATA.map((item) => {
              const isOpen = activeId === item.id;

              return (
                <div
                  key={item.id}
                  className={`group relative rounded-[18px] border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-[#FF4D0A] bg-[#FFFDFB] shadow-[0_8px_28px_rgba(255,77,10,0.08)]'
                      : 'border-[#EAEAEA] bg-white hover:border-[#FF4D0A]/50 shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)]'
                  }`}
                >
                  {isOpen && (
                    <svg className="absolute top-0 left-0 w-12 h-12 pointer-events-none z-20" viewBox="0 0 48 48" fill="none">
                      <path d="M 0 24 L 0 16 C 0 7.163 7.163 0 16 0 L 24 0" stroke="#FF4D0A" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleFAQ(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    className="w-full text-left p-5 sm:px-6 sm:py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 flex-1">
                      <span className="font-neue text-[16px] sm:text-[18px] font-bold text-[#FF4D0A] shrink-0 tracking-tight w-6 sm:w-7 text-center">
                        {item.number}
                      </span>

                      <span className="h-5 w-[1.5px] bg-[#EAEAEA] shrink-0" />

                      <span className="font-poppins text-[15px] sm:text-[16px] font-semibold text-[#111111] tracking-normal leading-snug group-hover:text-[#FF4D0A] transition-colors">
                        {item.question}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'border border-[#FF4D0A] bg-[#FF4D0A] text-white shadow-[0_0_12px_rgba(255,77,10,0.3)] rotate-180'
                          : 'border border-[#EAEAEA] bg-[#FAFAF8] text-[#666666] group-hover:border-[#FF4D0A] group-hover:text-[#FF4D0A] group-hover:scale-105'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${item.id}`}
                      className="relative z-10 px-5 sm:px-6 pb-6 pt-0 transition-all duration-300"
                    >
                      <div className="pl-[42px] sm:pl-[52px] pr-6 sm:pr-14">
                        <p className="text-[#555555] text-[13.5px] sm:text-[14px] leading-[1.75] font-normal font-poppins">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
