import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, BarChart3, BriefcaseBusiness, ChevronRight, Heart, MessageCircle, MousePointer2, Play, Search, Send, Target } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT_ROUTE, navigateTo } from '../../utils/navigation';
import {
  ServiceBreadcrumb,
  ServiceFaqAccordion,
  ServiceFinalCta,
  ServiceRelatedLinks,
  useServicePageAnimations,
} from './ServiceSharedPrimitives';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const image = {
  strategy: '/images/services/gallery/service-01-strategy.webp',
  performance: '/images/services/gallery/service-02-performance.webp',
  web: '/images/YouTube Studio Analytics Workspace.jpg',
  meta: '/images/meta.jpg',
  tiktok: '/images/Global Brand Growth Reel.jpg',
  social: '/images/Creator-Led Studio Product Demo.jpg',
  hospitality: '/images/Grow Your Brand Globally.jpg',
  beauty: '/images/Instagram Ads Workspace in Dubai.jpg',
  ecommerce: '/images/Smartwatch Lifestyle Feature Promo.jpg',
  business: '/images/LinkedIn Ads Campaign Analytics.jpg',
};

function YouTubeExperience() {
  const formats = [
    ['Skippable In-Stream', 'A 5-second hook followed by considered product or service storytelling.', image.performance],
    ['Non-Skippable In-Stream', 'A concise, complete video message for viewers with a maximum expected duration.', image.hospitality],
    ['Bumper Ads', 'A short, memorable six-second reminder built around one clear proposition.', image.beauty],
    ['In-Feed Video Ads', 'Discovery-led video creative shown alongside relevant YouTube content.', image.web],
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="relative">
      <div className="rounded-[28px] overflow-hidden bg-[#171717] shadow-[0_24px_70px_rgba(23,23,23,.16)]">
        <div className="aspect-[16/10] relative overflow-hidden">
          <img key={formats[active][2]} src={formats[active][2]} alt="Illustrative YouTube video advertising creative" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
          <button type="button" aria-label="Play illustrative video" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/95 text-[#171717] grid place-items-center shadow-xl"><Play className="w-6 h-6 fill-current" /></button>
          <div className="absolute left-5 right-5 bottom-4">
            <div className="h-1 bg-white/35 rounded-full"><div className="h-full w-[38%] bg-[#FF4D0A] rounded-full" /></div>
            <div className="mt-2 flex justify-between text-[10px] text-white/85"><span>0:18</span><span>Illustrative 9:16 / 16:9 creative</span></div>
          </div>
        </div>
      </div>
      <div className="absolute -left-3 sm:-left-8 bottom-10 w-[112px] sm:w-[150px] aspect-[9/16] rounded-[20px] border-[5px] border-[#171717] bg-[#171717] shadow-2xl overflow-hidden">
        <img src={image.tiktok} alt="Illustrative YouTube Shorts advertising preview" className="w-full h-full object-cover" />
        <div className="absolute bottom-3 left-2 right-2 text-[8px] text-white font-bold">Shorts ad · Demo</div>
      </div>
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {formats.map(([label], index) => (
          <button key={label} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`min-h-16 rounded-xl border px-3 py-2 text-left text-[11px] font-bold transition-colors ${active === index ? 'border-[#FF4D0A] bg-[#FFF5EF] text-[#171717]' : 'border-[#E8E5E0] bg-white text-[#626262]'}`}>{label}</button>
        ))}
      </div>
      <p className="mt-3 text-[12.5px] leading-6 text-[#626262]">{formats[active][1]}</p>
    </div>
  );
}

function MetaExperience() {
  const placements = [
    ['Facebook Feed', image.meta, '4:5'],
    ['Instagram Feed', image.beauty, '4:5'],
    ['Instagram Stories', image.hospitality, '9:16'],
    ['Reels', image.tiktok, '9:16'],
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
      <div className="sm:col-span-7 rounded-2xl border border-[#E8E5E0] bg-[#242424] p-5 text-white">
        <div className="flex items-center justify-between mb-5"><span className="text-[12px] font-bold">Campaign Structure</span><span className="text-[10px] rounded-full border border-[#5A5A5A] px-2 py-1">Demo data</span></div>
        <div className="relative h-64">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 250" fill="none" aria-hidden="true">
            {[0, 1, 2, 3].map((n) => <path key={n} d={`M250 125 C ${180-n*12} 40, ${80+n*35} ${55+n*22}, ${70+n*98} ${70+n*28}`} stroke="#E26D22" strokeOpacity=".7" strokeWidth="2" />)}
          </svg>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-[#E26D22] grid place-items-center text-center text-[11px] font-bold bg-[#171717]">Campaign<br />Optimization</div>
          {placements.map(([label], i) => <button key={label} type="button" onClick={() => setActive(i)} className={`absolute rounded-lg border px-2 py-2 text-[9.5px] font-bold ${active === i ? 'bg-[#E26D22] border-[#E26D22]' : 'bg-[#303030] border-[#484848]'}`} style={{left:`${12+(i%2)*68}%`,top:`${10+Math.floor(i/2)*68}%`}}>{label}</button>)}
        </div>
      </div>
      <div className="sm:col-span-5">
        <div className={`${placements[active][2] === '9:16' ? 'aspect-[9/16] max-h-[390px] mx-auto' : 'aspect-[4/5]'} overflow-hidden rounded-2xl border border-[#E8E5E0] bg-white shadow-xl`}>
          <img src={placements[active][1]} alt={`${placements[active][0]} advertising demonstration`} className="w-full h-full object-cover" />
        </div>
        <div className="mt-3 text-center text-[11px] font-bold text-[#626262]">{placements[active][0]} · Illustrative placement</div>
      </div>
    </div>
  );
}

function FacebookExperience() {
  const [stage, setStage] = useState(0);
  const stages = ['Sponsored post', 'Lead form', 'CRM routing', 'Conversion'];
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-7 bg-white border border-[#E8E5E0] rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3"><div className="w-8 h-8 rounded-full bg-[#1877F2] text-white grid place-items-center text-xs font-bold">OG</div><div><div className="text-[12px] font-bold">Optimizers Global</div><div className="text-[9.5px] text-[#626262]">Sponsored · Illustrative</div></div></div>
          <p className="text-[12px] leading-5 mb-3">A clearer customer journey starts with a relevant offer and a simple next step.</p>
          <img src={image.hospitality} alt="Illustrative Facebook sponsored advertisement" className="w-full aspect-[4/3] object-cover rounded-xl" />
          <button type="button" onClick={() => setStage(Math.min(3, stage + 1))} className="mt-3 w-full rounded-lg bg-[#1877F2] text-white py-3 text-[12px] font-bold">Learn More</button>
        </div>
        <div className="sm:col-span-5 rounded-2xl bg-[#FAF9F6] border border-[#E8E5E0] p-5">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#626262] mb-4">Acquisition journey</div>
          {stages.map((label, i) => (
            <button key={label} type="button" onClick={() => setStage(i)} className={`w-full flex items-center gap-3 py-3 border-b border-[#E8E5E0] last:border-0 text-left ${i <= stage ? 'text-[#171717]' : 'text-[#9A958D]'}`}>
              <span className={`w-7 h-7 rounded-full grid place-items-center text-[10px] font-bold ${i <= stage ? 'bg-[#1877F2] text-white' : 'bg-[#E8E5E0]'}`}>{i + 1}</span>
              <span className="text-[12px] font-bold">{label}</span>
            </button>
          ))}
          {stage >= 1 && <div className="mt-4 rounded-xl bg-white border border-[#E8E5E0] p-3"><div className="text-[11px] font-bold mb-2">Demonstration form</div><div className="h-8 rounded-md bg-[#F3F1ED] mb-2" /><div className="h-8 rounded-md bg-[#F3F1ED]" /></div>}
        </div>
      </div>
    </div>
  );
}

function InstagramExperience() {
  const formats = [
    ['Feed Ads', '4:5', image.beauty],
    ['Stories Ads', '9:16', image.hospitality],
    ['Reels Ads', '9:16', image.tiktok],
    ['Carousel Ads', '4:5', image.ecommerce],
  ];
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_220px] gap-5 items-center">
        <div className="relative min-h-[390px] flex items-center justify-center">
          {[1, 0, 2].map((offset, i) => {
            const index = i === 1 ? active : (active + offset) % formats.length;
            const item = formats[index];
            return (
              <button key={`${item[0]}-${i}`} type="button" onClick={() => setActive(index)} aria-label={`Preview ${item[0]}`} className={`absolute rounded-[26px] overflow-hidden border-[6px] border-[#171717] bg-black shadow-2xl transition-all ${i === 1 ? 'z-20 w-[210px] h-[390px]' : i === 0 ? 'z-10 w-[120px] h-[260px] -translate-x-[88px] sm:w-[150px] sm:h-[300px] sm:-translate-x-[145px] rotate-[-3deg]' : 'z-10 w-[120px] h-[260px] translate-x-[88px] sm:w-[150px] sm:h-[300px] sm:translate-x-[145px] rotate-[3deg]'}`}>
                <img src={item[2]} alt={`${item[0]} illustrative advertisement`} className="w-full h-full object-cover" />
                {i === 1 && <div className="absolute left-3 right-3 bottom-3 rounded-lg bg-white px-3 py-2 text-[10px] font-bold text-[#171717]">Explore Collection</div>}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
          {formats.map(([label, ratio], i) => <button key={label} type="button" onClick={() => setActive(i)} className={`rounded-xl border px-3 py-3 text-left ${active === i ? 'border-[#E26D22] bg-[#FFF5EF]' : 'border-[#E8E5E0] bg-white'}`}><span className="block text-[12px] font-bold">{label}</span><span className="text-[10px] text-[#626262]">{ratio} · Demonstration</span></button>)}
        </div>
      </div>
    </div>
  );
}

function TikTokExperience() {
  const styles = [
    ['Product Demonstration', 'Hook · Benefit · Proof', image.ecommerce],
    ['Creator-Led', 'Personal · Natural · Relevant', image.social],
    ['Lifestyle Story', 'Moment · Desire · CTA', image.hospitality],
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
      <div className="sm:col-span-7 grid grid-cols-3 gap-2">
        {styles.map(([label, detail, src], i) => <button key={label} type="button" onClick={() => setActive(i)} className={`rounded-xl overflow-hidden border text-left ${active === i ? 'border-[#E26D22]' : 'border-[#E8E5E0]'}`}><img src={src} alt={`${label} short-form creative demonstration`} className="w-full aspect-[4/5] object-cover" /><div className="p-2 bg-white"><span className="block text-[9.5px] font-bold">{label}</span><span className="text-[8.5px] text-[#626262]">{detail}</span></div></button>)}
      </div>
      <div className="sm:col-span-5">
        <div className="w-[210px] max-w-full mx-auto aspect-[9/16] rounded-[28px] border-[7px] border-[#171717] overflow-hidden relative bg-black shadow-2xl">
          <img key={styles[active][2]} src={styles[active][2]} alt="Illustrative vertical TikTok advertisement" className="w-full h-full object-cover" />
          <div className="absolute right-3 bottom-16 flex flex-col gap-3 text-white items-center text-[8px]"><Heart className="w-5 h-5 fill-white" /><MessageCircle className="w-5 h-5" /><Send className="w-5 h-5" /></div>
          <div className="absolute left-3 right-12 bottom-4 text-[9px] font-bold text-white">Demo creative · {styles[active][0]}</div>
        </div>
      </div>
    </div>
  );
}

function LinkedInExperience() {
  const [industry, setIndustry] = useState('Technology');
  const [seniority, setSeniority] = useState('Decision Makers');
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
      <div className="sm:col-span-5 rounded-2xl border border-[#E8E5E0] bg-white p-4">
        <div className="text-[11px] font-bold uppercase tracking-widest text-[#626262] mb-4">Audience builder · Demo</div>
        {[
          ['Industry', ['Technology', 'Professional Services', 'Industrial']],
          ['Seniority', ['Decision Makers', 'Manager', 'Director']],
        ].map(([label, options]) => (
          <div key={label} className="mb-4"><div className="text-[10.5px] font-bold mb-2">{label}</div><div className="flex flex-wrap gap-2">{options.map((option) => <button key={option} type="button" onClick={() => label === 'Industry' ? setIndustry(option) : setSeniority(option)} className={`rounded-full border px-2.5 py-2 text-[9.5px] font-bold ${(label === 'Industry' ? industry : seniority) === option ? 'bg-[#0A66C2] text-white border-[#0A66C2]' : 'border-[#E8E5E0] text-[#626262]'}`}>{option}</button>)}</div></div>
        ))}
      </div>
      <div className="sm:col-span-7 rounded-2xl border border-[#E8E5E0] bg-[#FAF9F6] p-4">
        <div className="bg-white border border-[#E8E5E0] rounded-xl p-4">
          <div className="flex gap-3"><div className="w-9 h-9 rounded bg-[#0A66C2] grid place-items-center text-white font-bold">OG</div><div><div className="text-[12px] font-bold">Optimizers Global LLC</div><div className="text-[9.5px] text-[#626262]">Sponsored · Illustrative</div></div></div>
          <p className="text-[12px] leading-5 my-3">Build a clearer B2B audience and campaign strategy for <span className="font-bold">{industry}</span> professionals.</p>
          <img src={image.business} alt="Illustrative LinkedIn sponsored content" className="w-full aspect-[16/8] object-cover rounded-lg" />
          <div className="mt-3 flex justify-between text-[9.5px]"><span>{seniority}</span><span className="text-[#0A66C2] font-bold">Learn More</span></div>
        </div>
      </div>
    </div>
  );
}

function CROExperience() {
  const [position, setPosition] = useState(52);
  const [heatmap, setHeatmap] = useState('Click');
  const [version, setVersion] = useState('A');
  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-[#E8E5E0] aspect-[16/10] bg-white">
        <div className="absolute inset-0 bg-[#FAF9F6] p-5">
          <div className="w-2/3 h-5 bg-[#171717] rounded mb-3" /><div className="w-1/2 h-3 bg-[#BFBAB2] rounded mb-6" /><div className="grid grid-cols-2 gap-3"><img src={image.ecommerce} alt="Optimized product presentation" className="w-full h-32 object-cover rounded-lg" /><div><div className="h-4 bg-[#171717] rounded mb-3" /><div className="h-3 bg-[#C8C3BB] rounded mb-2" /><button type="button" className="mt-4 w-28 h-9 rounded-full bg-[#E26D22] text-white text-[10px] font-bold">Request a Quote</button></div></div>
        </div>
        <div className="absolute inset-0 overflow-hidden border-r-2 border-[#E26D22]" style={{width:`${position}%`}}>
          <div className="w-[62vw] max-w-[620px] h-full p-5 bg-white">
            <div className="w-2/3 h-5 bg-[#D7D2CA] rounded mb-3" /><div className="w-1/2 h-3 bg-[#E7E3DD] rounded mb-6" /><div className="grid grid-cols-2 gap-3"><div className="h-32 rounded-lg border-2 border-dashed border-[#E26D22] bg-[#FFF8F3] grid place-items-center text-[10px] text-[#626262]">Weak product hierarchy</div><div><div className="h-4 bg-[#D7D2CA] rounded mb-3" /><div className="h-3 bg-[#E7E3DD] rounded mb-2" /><button type="button" className="mt-4 w-28 h-9 rounded-full border border-[#626262] text-[10px] font-bold">Learn More</button></div></div>
          </div>
        </div>
        <input aria-label="Compare before and after website experience" type="range" min="8" max="92" value={position} onChange={(e) => setPosition(Number(e.target.value))} className="absolute inset-x-5 bottom-4 z-20 accent-[#E26D22]" />
        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[9.5px] font-bold">Before</div><div className="absolute right-3 top-3 rounded-full bg-[#171717] text-white px-3 py-1 text-[9.5px] font-bold">After</div>
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#E8E5E0] p-4">
          <div className="flex gap-2 mb-3">{['Click', 'Scroll', 'Journey'].map((mode) => <button key={mode} type="button" onClick={() => setHeatmap(mode)} className={`rounded-full border px-3 py-1.5 text-[10px] font-bold ${heatmap === mode ? 'bg-[#171717] text-white border-[#171717]' : 'border-[#E8E5E0]'}`}>{mode} Heatmap</button>)}</div>
          <div className="relative h-24 rounded-lg bg-[#FAF9F6] overflow-hidden"><div className="absolute w-20 h-20 rounded-full bg-[#E26D22]/25 blur-lg" style={{left:heatmap==='Scroll'?'60%':'25%',top:heatmap==='Journey'?'35%':'20%'}} /><div className="absolute bottom-3 left-3 text-[10px] font-bold text-[#626262]">Illustrative {heatmap} data</div></div>
        </div>
        <div className="rounded-xl border border-[#E8E5E0] p-4">
          <div className="text-[10.5px] font-bold mb-3">A/B experiment preview</div>
          <div className="grid grid-cols-2 gap-2">{['A','B'].map((v) => <button key={v} type="button" onClick={() => setVersion(v)} className={`rounded-lg border p-3 text-left ${version===v?'border-[#E26D22] bg-[#FFF5EF]':'border-[#E8E5E0]'}`}><div className="text-[12px] font-bold">Version {v}</div><div className="text-[9.5px] text-[#626262] mt-1">{v==='A'?'Original hierarchy':'Clearer CTA + proof'}</div></button>)}</div>
        </div>
      </div>
    </div>
  );
}

export default function AdvertisingServiceExperience({ service }) {
  const ref = useRef(null);
  useServicePageAnimations(ref, service.route);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-ad-hero-copy] > *', { y: 24, opacity: 0, duration: 0.72, stagger: 0.09, ease: 'power3.out' });
      gsap.from('[data-ad-hero-visual]', { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power4.out', delay: 0.18 });
      gsap.from('[data-ad-section]', { y: 18, opacity: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } });
    }, ref);
    return () => ctx.revert();
  }, [service.route]);

  const routeVisual = {
    '/services/youtube-ads': <YouTubeExperience />,
    '/services/meta-ads': <MetaExperience />,
    '/services/facebook-ads': <FacebookExperience />,
    '/services/instagram-ads': <InstagramExperience />,
    '/services/tiktok-ads': <TikTokExperience />,
    '/services/linkedin-ads': <LinkedInExperience />,
    '/services/conversion-rate-optimization': <CROExperience />,
  }[service.route];

  const eyebrowByRoute = {
    '/services/youtube-ads': 'YOUTUBE ADVERTISING · DUBAI, UAE',
    '/services/meta-ads': 'META ADS MANAGEMENT · DUBAI, UAE',
    '/services/facebook-ads': 'FACEBOOK ADVERTISING · DUBAI, UAE',
    '/services/instagram-ads': 'INSTAGRAM ADVERTISING · DUBAI, UAE',
    '/services/tiktok-ads': 'TIKTOK ADS MANAGEMENT · DUBAI, UAE',
    '/services/linkedin-ads': 'LINKEDIN ADVERTISING · DUBAI, UAE',
    '/services/conversion-rate-optimization': 'CONVERSION RATE OPTIMIZATION · DUBAI, UAE',
  };
  const h1ByRoute = {
    '/services/youtube-ads': <>Be Seen.<br /><span className="text-[#E26D22]">Be Remembered.</span></>,
    '/services/meta-ads': <>Smarter Campaigns.<br /><span className="text-[#E26D22]">Stronger Connections.</span></>,
    '/services/facebook-ads': <>Turn Attention<br /><span className="text-[#E26D22]">Into Opportunity.</span></>,
    '/services/instagram-ads': <>Make Every Scroll<br /><span className="text-[#E26D22]">Count.</span></>,
    '/services/tiktok-ads': <>Stop the Scroll.<br /><span className="text-[#E26D22]">Start the Action.</span></>,
    '/services/linkedin-ads': <>Reach Decision-Makers.<br /><span className="text-[#E26D22]">Build Business Opportunities.</span></>,
    '/services/conversion-rate-optimization': <>More Than Traffic.<br /><span className="text-[#E26D22]">More Meaningful Actions.</span></>,
  };
  const introByRoute = {
    '/services/youtube-ads': 'Reach relevant audiences with strategic YouTube advertising services in Dubai, combining compelling video creatives, audience targeting, and measurable campaign optimization.',
    '/services/meta-ads': 'Strategic Meta Ads management in Dubai, connecting Facebook and Instagram advertising with creative testing, audience insights, and conversion-focused optimization.',
    '/services/facebook-ads': 'Reach potential customers through targeted Facebook advertising campaigns designed around relevant audiences, compelling creatives, and clear business objectives.',
    '/services/instagram-ads': 'Create meaningful brand visibility with Instagram advertising in Dubai, combining premium visual creatives, strategic targeting, and conversion-focused campaigns.',
    '/services/tiktok-ads': 'Reach relevant audiences through TikTok advertising campaigns built around authentic short-form content, creative testing, and performance-focused strategy.',
    '/services/linkedin-ads': 'Strategic LinkedIn advertising in Dubai, helping B2B companies reach relevant professionals, communicate their value, and generate qualified business inquiries.',
    '/services/conversion-rate-optimization': 'Conversion rate optimization services in Dubai, helping businesses identify friction, improve website experiences, and turn more relevant visitors into customers.',
  };

  return (
    <div ref={ref} className="bg-white text-[#171717] font-sans">
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#FAF9F6] border-b border-[#E8E5E0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceBreadcrumb categoryTitle="Paid Advertising" serviceTitle={service.title} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div data-ad-hero-copy className="lg:col-span-5">
              <p className="text-[11.5px] font-bold tracking-[0.19em] text-[#E26D22] mb-5">{eyebrowByRoute[service.route]}</p>
              <h1 className="text-[38px] sm:text-[52px] lg:text-[64px] leading-[1.02] font-extrabold tracking-[-0.035em] mb-6">{h1ByRoute[service.route]}</h1>
              <p className="text-[15.5px] leading-[1.75] text-[#626262] max-w-xl mb-7">{introByRoute[service.route]}</p>
              <div className="flex flex-wrap gap-3">
                <a href="/contact" onClick={(e) => {e.preventDefault(); navigateTo(CONTACT_ROUTE);}} className="min-h-[52px] inline-flex items-center gap-2 rounded-full bg-[#E26D22] text-white px-7 text-[14px] font-bold shadow-[0_10px_28px_rgba(226,109,34,.25)] hover:-translate-y-0.5 transition-transform">Get Free Consultation <ArrowRight className="w-4 h-4" /></a>
                <a href="#service-demonstration" onClick={(e) => {e.preventDefault(); document.getElementById('service-demonstration')?.scrollIntoView({behavior:'smooth'});}} className="min-h-[52px] inline-flex items-center rounded-full border border-[#D8D4CC] bg-white px-7 text-[14px] font-bold">Explore {service.title}</a>
              </div>
            </div>
            <div data-ad-hero-visual className="lg:col-span-7">{routeVisual}</div>
          </div>
        </div>
      </section>

      <section id="service-demonstration" data-ad-section className="py-16 sm:py-20 lg:py-24 border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10"><p className="text-[11.5px] font-bold tracking-[0.18em] text-[#E26D22] mb-3">SERVICE SCOPE</p><h2 className="text-[30px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.025em]">{service.title} by Optimizers Global</h2></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5"><p className="text-[15.5px] leading-[1.75] text-[#626262]">{service.definition}</p><p className="mt-4 text-[15px] leading-[1.75] text-[#171717] font-medium">{service.offerSummary}</p></div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">{(service.capabilities || []).slice(0,6).map((cap, i) => <div key={cap.title} className="border-t border-[#E8E5E0] pt-4"><span className="text-[10.5px] font-bold text-[#E26D22]">0{i+1}</span><h3 className="text-[15px] font-bold mt-1">{cap.title}</h3><p className="text-[12.5px] leading-6 text-[#626262] mt-1">{cap.description}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section data-ad-section className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10"><p className="text-[11.5px] font-bold tracking-[0.18em] text-[#E26D22] mb-3">CAMPAIGN PROCESS</p><h2 className="text-[30px] sm:text-[42px] font-extrabold leading-[1.12]">From strategy to measured improvement</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{(service.process || []).map((step, i) => <article key={step.title} className="bg-white border border-[#E8E5E0] rounded-2xl p-5"><div className="text-[13px] font-extrabold text-[#E26D22] mb-5">0{i+1}</div><h3 className="text-[15.5px] font-bold mb-2">{step.title}</h3><p className="text-[12.5px] leading-6 text-[#626262]">{step.description}</p></article>)}</div>
        </div>
      </section>

      <section data-ad-section className="py-16 sm:py-20 lg:py-24 border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5"><p className="text-[11.5px] font-bold tracking-[0.18em] text-[#E26D22] mb-3">SUITABLE FOR</p><h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.12]">Built around the offer, audience, and customer journey</h2></div>
          <div className="lg:col-span-7"><p className="text-[15px] leading-[1.75] text-[#626262] mb-5">{service.suitableFor}</p><div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{(service.pricingFactors || []).map((factor) => <div key={factor} className="rounded-xl bg-[#FAF9F6] border border-[#E8E5E0] px-4 py-3 text-[12.5px] font-bold">{factor}</div>)}</div></div>
        </div>
      </section>

      <ServiceRelatedLinks related={service.related} />
      <ServiceFaqAccordion faqs={service.faqs} heading={`${service.title} FAQs`} />
      <ServiceFinalCta serviceTitle={service.title} />
    </div>
  );
}
