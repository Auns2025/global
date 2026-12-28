import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, CalendarDays, Heart, Inbox, MessageCircle, Play, Search, Send, UserRoundCheck } from 'lucide-react';
import { CONTACT_ROUTE, navigateTo } from '../../utils/navigation';
import {
  ServiceBreadcrumb,
  ServiceFaqAccordion,
  ServiceFinalCta,
  ServiceRelatedLinks,
  useServicePageAnimations,
} from './ServiceSharedPrimitives';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const photos = {
  strategy: '/images/Digital Marketing Learning in Action.jpg',
  performance: '/images/services/gallery/service-02-performance.webp',
  social: '/images/Building Stronger Online Communities.jpg',
  web: '/images/services/gallery/service-05-web.webp',
  meta: '/images/services/gallery/service-07-meta-ads.webp',
  tiktok: '/images/Facebook Reels Marketing Showcase.jpg',
  hospitality: '/images/Brand Awareness Social Media Mockup.jpg',
  beauty: '/images/Creator-Led Studio Storytelling.jpg',
  ecommerce: '/images/Dubai Product Showcase Display.jpg',
  realEstate: '/images/industries/visual-real-estate.png',
};

function FacebookOrganic() {
  const formats = [
    ['Brand Awareness', photos.hospitality],
    ['Educational', photos.strategy],
    ['Product Showcase', photos.ecommerce],
    ['Facebook Reels', photos.tiktok],
    ['Community', photos.social],
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
      <div className="sm:col-span-8 bg-white border border-[#E8E5E0] rounded-2xl p-4 shadow-[0_18px_50px_rgba(23,23,23,.08)]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-[#1877F2] text-white grid place-items-center text-[11px] font-bold">OG</div>
          <div><div className="text-[12px] font-bold">Optimizers Global · Brand Page</div><div className="text-[9.5px] text-[#626262]">Illustrative organic post</div></div>
        </div>
        <img key={formats[active][1]} src={formats[active][1]} alt={`${formats[active][0]} Facebook organic content demonstration`} className="w-full aspect-[16/10] object-cover rounded-xl" />
        <div className="mt-3 flex justify-between text-[10px] text-[#626262]"><span>Community response</span><span className="flex gap-3"><Heart className="w-3.5 h-3.5" /> <MessageCircle className="w-3.5 h-3.5" /> <Send className="w-3.5 h-3.5" /></span></div>
      </div>
      <div className="sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-2">
        {formats.map(([label], i) => <button key={label} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`rounded-xl border px-3 py-3 text-left text-[11px] font-bold ${active === i ? 'border-[#1877F2] bg-[#F3F7FF]' : 'border-[#E8E5E0] bg-white'}`}>{label}</button>)}
      </div>
    </div>
  );
}

function InstagramOrganic() {
  const industries = [
    ['Fashion', photos.beauty, photos.ecommerce, photos.hospitality],
    ['Beauty', photos.beauty, photos.social, photos.hospitality],
    ['Hospitality', photos.hospitality, photos.beauty, photos.performance],
    ['Real Estate', photos.realEstate, photos.strategy, photos.web],
    ['Lifestyle', photos.performance, photos.hospitality, photos.social],
  ];
  const [active, setActive] = useState(0);
  const [after, setAfter] = useState(true);
  const current = industries[active];
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_220px] gap-5 items-center">
        <div className="bg-white border border-[#E8E5E0] rounded-2xl p-4">
          <div className="flex items-center gap-3 pb-3 border-b border-[#E8E5E0] mb-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F9CE34] via-[#EE2A7B] to-[#6228D7] p-[2px]"><div className="w-full h-full rounded-full bg-white grid place-items-center text-[10px] font-bold">OG</div></div>
            <div><div className="text-[12px] font-bold">optimizers.global</div><div className="text-[9.5px] text-[#626262]">Illustrative curated brand feed</div></div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[0,1,2,3,4,5,6,7,8].map((i) => (
              <img key={i} src={after ? current[1 + (i % 3)] : (i % 2 ? photos.social : photos.performance)} alt={after ? `${current[0]} curated Instagram feed preview ${i + 1}` : `Before Instagram feed preview ${i + 1}`} className={`w-full aspect-square object-cover ${after ? '' : 'grayscale-[.25] opacity-[.72]'}`} />
            ))}
          </div>
        </div>
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 mb-3">
            {industries.map(([name], i) => <button key={name} type="button" onClick={() => setActive(i)} className={`rounded-xl border px-3 py-2.5 text-left text-[11px] font-bold ${active === i ? 'border-[#E26D22] bg-[#FFF5EF]' : 'border-[#E8E5E0] bg-white'}`}>{name}</button>)}
          </div>
          <button type="button" onClick={() => setAfter((v) => !v)} className="w-full rounded-xl bg-[#171717] text-white px-3 py-3 text-[11px] font-bold">{after ? 'Show Before' : 'Show Curated After'}</button>
        </div>
      </div>
    </div>
  );
}

function TikTokOrganic() {
  const formats = [
    ['Educational', 'Hook → Explanation → Takeaway', photos.strategy],
    ['Product Demonstration', 'Hook → Use → Proof', photos.ecommerce],
    ['Behind-the-Scenes', 'Scene → Process → Result', photos.social],
    ['Creator-Led', 'Personal → Story → Action', photos.beauty],
    ['Brand Entertainment', 'Moment → Twist → Brand', photos.hospitality],
    ['Trend-Inspired', 'Cue → Format → Relevance', photos.tiktok],
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
      <div className="sm:col-span-7 grid grid-cols-2 gap-2">
        {formats.map(([label, structure, src], i) => <button key={label} type="button" onClick={() => setActive(i)} className={`rounded-xl border p-2 text-left ${active === i ? 'border-[#E26D22] bg-[#FFF5EF]' : 'border-[#E8E5E0] bg-white'}`}><img src={src} alt={`${label} TikTok organic content demonstration`} className="w-full aspect-[16/8] object-cover rounded-lg mb-2" /><span className="block text-[10.5px] font-bold">{label}</span><span className="block text-[8.5px] text-[#626262]">{structure}</span></button>)}
      </div>
      <div className="sm:col-span-5">
        <div className="w-[210px] max-w-full mx-auto aspect-[9/16] rounded-[26px] border-[7px] border-[#171717] overflow-hidden relative bg-black shadow-2xl">
          <img key={formats[active][2]} src={formats[active][2]} alt={`${formats[active][0]} vertical organic TikTok preview`} className="w-full h-full object-cover" />
          <div className="absolute left-3 right-12 bottom-4 text-white"><div className="text-[9px] font-bold">Illustrative organic creative</div><div className="text-[8px] mt-1">{formats[active][1]}</div></div>
          <div className="absolute right-3 bottom-16 text-white flex flex-col gap-3"><Heart className="w-5 h-5" /><MessageCircle className="w-5 h-5" /><Send className="w-5 h-5" /></div>
        </div>
      </div>
    </div>
  );
}

function YouTubeOrganic() {
  const approaches = [
    ['Educational', 'How to Improve Product Discoverability', photos.strategy],
    ['Product-Focused', 'A Clearer Way to Present Your Product', photos.ecommerce],
    ['Interview', 'Inside a Modern Business Story', photos.performance],
    ['Documentary', 'How an International Brand Takes Shape', photos.hospitality],
    ['Brand Story', 'The Thinking Behind the Experience', photos.social],
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
      <div className="sm:col-span-8 bg-[#171717] rounded-2xl p-4 text-white">
        <div className="aspect-[16/9] relative rounded-xl overflow-hidden">
          <img key={approaches[active][2]} src={approaches[active][2]} alt={`${approaches[active][0]} YouTube thumbnail demonstration`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <button type="button" aria-label="Play illustrative YouTube video" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/95 text-[#171717] grid place-items-center"><Play className="w-5 h-5 fill-current" /></button>
          <div className="absolute left-4 right-4 bottom-3"><div className="h-1 bg-white/35 rounded-full"><div className="h-full w-[42%] bg-[#FF0000]" /></div></div>
        </div>
        <div className="mt-3 flex items-start gap-3"><div className="w-9 h-9 rounded-full bg-[#E26D22] grid place-items-center text-[9px] font-bold shrink-0">OG</div><div><div className="text-[12px] font-bold">{approaches[active][1]}</div><div className="text-[9.5px] text-[#BEBEBE] mt-1">Illustrative title and thumbnail · 8:24</div></div></div>
      </div>
      <div className="sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-2">
        {approaches.map(([label], i) => <button key={label} type="button" onClick={() => setActive(i)} className={`rounded-xl border px-3 py-3 text-left text-[10.5px] font-bold ${active === i ? 'border-[#FF0000] bg-[#FFF4F4]' : 'border-[#E8E5E0] bg-white'}`}>{label}</button>)}
      </div>
    </div>
  );
}

function LinkedInOrganic() {
  const formats = [
    ['Industry Insights', 'A practical view of a developing market question.', photos.strategy],
    ['Executive Thought Leadership', 'A senior perspective supported by experience and evidence.', photos.performance],
    ['Company Updates', 'A clear milestone with a meaningful business context.', photos.web],
    ['Professional Articles', 'A structured long-form view for business readers.', photos.social],
    ['Document Carousel', 'One framework divided into a clear swipeable sequence.', photos.realEstate],
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
      <div className="sm:col-span-7 bg-white border border-[#E8E5E0] rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded bg-[#0A66C2] text-white grid place-items-center text-[10px] font-bold">OG</div><div><div className="text-[12px] font-bold">Optimizers Global LLC</div><div className="text-[9.5px] text-[#626262]">Illustrative professional post</div></div></div>
        <img key={formats[active][2]} src={formats[active][2]} alt={`${formats[active][0]} LinkedIn marketing demonstration`} className="w-full aspect-[16/9] object-cover rounded-xl mb-4" />
        <div className="text-[12px] font-bold">{formats[active][0]}</div><p className="text-[10.5px] leading-5 text-[#626262] mt-1">{formats[active][1]}</p>
      </div>
      <div className="sm:col-span-5 grid grid-cols-1 gap-2">
        {formats.map(([label], i) => <button key={label} type="button" onClick={() => setActive(i)} className={`rounded-xl border px-3 py-3 text-left text-[10.5px] font-bold ${active === i ? 'border-[#0A66C2] bg-[#F2F7FC]' : 'border-[#E8E5E0] bg-white'}`}>{label}</button>)}
      </div>
    </div>
  );
}

function SnapchatOrganic() {
  const stories = [
    ['Behind the Scenes', [photos.strategy, photos.social, photos.performance]],
    ['Product Launch', [photos.ecommerce, photos.beauty, photos.hospitality]],
    ['Event Coverage', [photos.hospitality, photos.performance, photos.social]],
    ['Daily Brand Story', [photos.beauty, photos.ecommerce, photos.strategy]],
    ['Lifestyle', [photos.hospitality, photos.beauty, photos.performance]],
  ];
  const [activeStory, setActiveStory] = useState(0);
  const [frame, setFrame] = useState(0);
  useEffect(() => setFrame(0), [activeStory]);
  const story = stories[activeStory];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
      <div className="sm:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-2">
        {stories.map(([label], i) => <button key={label} type="button" onClick={() => setActiveStory(i)} className={`rounded-xl border px-2 py-2 text-[9.5px] font-bold ${activeStory === i ? 'border-[#E26D22] bg-[#FFF5EF]' : 'border-[#E8E5E0] bg-white'}`}>{label}</button>)}
      </div>
      <div className="sm:col-span-5">
        <div className="w-[210px] max-w-full mx-auto aspect-[9/16] rounded-[26px] border-[7px] border-[#171717] overflow-hidden relative bg-black shadow-2xl">
          <img key={story[1][frame]} src={story[1][frame]} alt={`${story[0]} Snapchat Story frame ${frame + 1}`} className="w-full h-full object-cover" />
          <div className="absolute left-2 right-2 top-2 grid grid-cols-3 gap-1">{[0,1,2].map((i) => <div key={i} className="h-1 rounded-full bg-white/40"><div className={`h-full bg-[#FFFC00] ${i <= frame ? 'w-full' : 'w-0'}`} /></div>)}</div>
          <button type="button" aria-label="Previous Snapchat Story frame" onClick={() => setFrame((v) => Math.max(0, v - 1))} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 grid place-items-center"><ArrowLeft className="w-4 h-4" /></button>
          <button type="button" aria-label="Next Snapchat Story frame" onClick={() => setFrame((v) => Math.min(2, v + 1))} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 grid place-items-center"><ArrowRight className="w-4 h-4" /></button>
          <div className="absolute left-3 right-3 bottom-4 text-white text-[9px] font-bold">{story[0]} · Illustrative Story</div>
        </div>
      </div>
    </div>
  );
}

function SocialManagement() {
  const items = [
    ['Instagram Reel', photos.beauty, 'Visual discovery'],
    ['Facebook Post', photos.hospitality, 'Audience education'],
    ['LinkedIn Article', photos.strategy, 'Professional insight'],
    ['TikTok Demo', photos.ecommerce, 'Short-form story'],
    ['YouTube Video', photos.performance, 'Searchable expertise'],
    ['Snapchat Story', photos.social, 'Live brand moment'],
  ];
  const [active, setActive] = useState(0);
  const stages = ['Strategy', 'Planning', 'Production', 'Approval', 'Publishing', 'Engagement', 'Reporting'];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
      <div className="sm:col-span-7 rounded-2xl border border-[#E8E5E0] bg-[#171717] p-5 text-white">
        <div className="flex items-center justify-between mb-5"><span className="text-[12px] font-bold">Monthly campaign calendar</span><span className="text-[9.5px] text-[#BEBEBE]">Demonstration</span></div>
        <div className="grid grid-cols-7 gap-1.5 mb-5">{['M','T','W','T','F','S','S'].map((day,i) => <div key={i} className="text-center"><div className="text-[8.5px] text-[#AAA] mb-2">{day}</div><button type="button" onClick={() => setActive(i % items.length)} className={`w-full aspect-square rounded-lg border ${active === i % items.length ? 'border-[#E26D22] bg-[#E26D22]' : 'border-[#484848] bg-[#242424]'}`}>{i+1}</button></div>)}</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{stages.slice(0,4).map((stage,i) => <div key={stage} className="rounded-lg border border-[#484848] bg-[#242424] p-2 text-[9.5px] font-bold">0{i+1} {stage}</div>)}</div>
      </div>
      <div className="sm:col-span-5">
        <img key={items[active][1]} src={items[active][1]} alt={`${items[active][0]} platform-specific content demonstration`} className="w-full aspect-[16/10] object-cover rounded-2xl" />
        <div className="mt-3 rounded-xl border border-[#E8E5E0] p-4"><div className="text-[11px] font-bold">{items[active][0]}</div><div className="text-[9.5px] text-[#626262] mt-1">{items[active][2]} · Illustrative campaign adaptation</div></div>
      </div>
    </div>
  );
}

function CommunityConversation() {
  const scenarios = [
    ['Product Inquiry', 'Customer', 'Could you share the available options and next steps?', 'We can outline the options and help you identify the right fit. Please avoid sharing personal or payment details here.'],
    ['Positive Feedback', 'Customer', 'The service experience was clear and helpful.', 'Thank you for sharing that. We will pass your feedback to the team and appreciate your time.'],
    ['Customer Complaint', 'Customer', 'This was not resolved during my first contact.', 'We are sorry this took longer than expected. We will route this to the assigned service team for review.'],
    ['General Question', 'Customer', 'What areas do you support?', 'We can explain the relevant services and confirm whether they apply to your location or market.'],
    ['Order-Related Inquiry', 'Customer', 'Can you check the status of my request?', 'Please use the verified order or request reference through the secure contact channel. We will not request sensitive details in a public thread.'],
    ['Sensitive Issue', 'Customer', 'I need to report a serious account concern.', 'We have flagged this for a privacy-aware escalation. A designated team member will respond through a secure channel.'],
  ];
  const [active, setActive] = useState(0);
  const scenario = scenarios[active];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
      <div className="sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-2">
        {scenarios.map(([label], i) => <button key={label} type="button" onClick={() => setActive(i)} className={`rounded-xl border px-3 py-2.5 text-left text-[10.5px] font-bold ${active === i ? 'border-[#E26D22] bg-[#FFF5EF]' : 'border-[#E8E5E0] bg-white'}`}>{label}</button>)}
      </div>
      <div className="sm:col-span-8 rounded-2xl border border-[#E8E5E0] bg-[#FAF9F6] p-4">
        <div className="flex items-center justify-between mb-4"><span className="text-[11px] font-bold">Unified inbox · Fictional</span><span className="text-[9.5px] rounded-full bg-[#FFF1E8] text-[#C95C16] px-2 py-1">Demo conversation</span></div>
        <div className="space-y-3">
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-[#E8E5E0] p-3"><div className="text-[9.5px] font-bold text-[#626262] mb-1">{scenario[1]}</div><div className="text-[11.5px] leading-5">{scenario[2]}</div></div>
          <div className="max-w-[85%] ml-auto rounded-2xl rounded-tr-sm bg-[#171717] text-white p-3"><div className="text-[9.5px] font-bold text-[#BEBEBE] mb-1">Brand response</div><div className="text-[11.5px] leading-5">{scenario[3]}</div></div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-[9.5px]"><div className="rounded-lg border border-[#E8E5E0] bg-white p-2">Listen</div><div className="rounded-lg border border-[#E8E5E0] bg-white p-2">Categorize</div><div className="rounded-lg border border-[#E26D22] bg-[#FFF5EF] p-2 font-bold">Respond / Escalate</div></div>
      </div>
    </div>
  );
}

const routeConfig = {
  '/services/facebook-marketing': {
    eyebrow: 'FACEBOOK MARKETING · DUBAI, UAE',
    h1: <>Build Connections.<br /><span className="text-[#E26D22]">Grow Your Brand.</span></>,
    intro: 'Professional Facebook marketing services in Dubai, helping businesses build an authentic brand presence through strategic content, audience engagement, and consistent communication.',
    visual: <FacebookOrganic />,
  },
  '/services/instagram-marketing': {
    eyebrow: 'INSTAGRAM MARKETING · DUBAI, UAE',
    h1: <>Create Desire.<br /><span className="text-[#E26D22]">Build Your Identity.</span></>,
    intro: 'Instagram marketing services in Dubai that combine premium visual storytelling, strategic content planning, Reels, and meaningful audience engagement.',
    visual: <InstagramOrganic />,
  },
  '/services/tiktok-marketing': {
    eyebrow: 'TIKTOK MARKETING · DUBAI, UAE',
    h1: <>Create Culture.<br /><span className="text-[#E26D22]">Capture Attention.</span></>,
    intro: 'Strategic TikTok marketing in Dubai, combining authentic short-form content, creative storytelling, and platform-focused organic growth strategies.',
    visual: <TikTokOrganic />,
  },
  '/services/youtube-marketing': {
    eyebrow: 'YOUTUBE MARKETING · DUBAI, UAE',
    h1: <>Tell Better Stories.<br /><span className="text-[#E26D22]">Build a Lasting Audience.</span></>,
    intro: 'YouTube marketing services in Dubai, helping businesses develop professional video content, optimize channel visibility, and build meaningful audience relationships.',
    visual: <YouTubeOrganic />,
  },
  '/services/linkedin-marketing': {
    eyebrow: 'LINKEDIN MARKETING · DUBAI, UAE',
    h1: <>Build Authority.<br /><span className="text-[#E26D22]">Earn Business Trust.</span></>,
    intro: 'Professional LinkedIn marketing in Dubai, helping businesses strengthen their industry presence through strategic content, thought leadership, and meaningful professional engagement.',
    visual: <LinkedInOrganic />,
  },
  '/services/snapchat-marketing': {
    eyebrow: 'SNAPCHAT MARKETING · DUBAI, UAE',
    h1: <>Live the Moment.<br /><span className="text-[#E26D22]">Make Your Brand Memorable.</span></>,
    intro: 'Snapchat marketing services in Dubai, combining authentic vertical content, real-time storytelling, and mobile-first brand experiences.',
    visual: <SnapchatOrganic />,
  },
  '/services/social-media-management': {
    eyebrow: 'SOCIAL MEDIA MANAGEMENT · DUBAI, UAE',
    h1: <>One Strategy.<br /><span className="text-[#E26D22]">Every Social Channel.</span></>,
    intro: 'Complete social media management services in Dubai, combining content strategy, creative production, publishing, audience engagement, and performance reporting.',
    visual: <SocialManagement />,
  },
  '/services/community-management': {
    eyebrow: 'COMMUNITY MANAGEMENT · DUBAI, UAE',
    h1: <>More Than Followers.<br /><span className="text-[#E26D22]">Real Relationships.</span></>,
    intro: 'Professional community management services in Dubai, helping brands manage conversations, engage audiences, respond consistently, and strengthen customer relationships.',
    visual: <CommunityConversation />,
  },
};

export default function SocialMarketingExperience({ service }) {
  const ref = useRef(null);
  useServicePageAnimations(ref, service.route);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-social-copy] > *', { y: 22, opacity: 0, duration: 0.68, stagger: 0.08, ease: 'power3.out' });
      gsap.from('[data-social-visual]', { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power4.out', delay: 0.16 });
      gsap.from('[data-social-section]', { y: 16, opacity: 0, duration: 0.62, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: ref.current, start: 'top 72%', once: true } });
    }, ref);
    return () => ctx.revert();
  }, [service.route]);

  const config = routeConfig[service.route];
  if (!config) return null;
  return (
    <div ref={ref} className="bg-white text-[#171717] font-sans">
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#FAF9F6] border-b border-[#E8E5E0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceBreadcrumb categoryTitle="Social Media Marketing" serviceTitle={service.title} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div data-social-copy className="lg:col-span-5">
              <p className="text-[11.5px] font-bold tracking-[0.19em] text-[#E26D22] mb-5">{config.eyebrow}</p>
              <h1 className="text-[38px] sm:text-[52px] lg:text-[64px] leading-[1.02] font-extrabold tracking-[-0.035em] mb-6">{config.h1}</h1>
              <p className="text-[15.5px] leading-[1.75] text-[#626262] max-w-xl mb-7">{config.intro}</p>
              <div className="flex flex-wrap gap-3">
                <a href="/contact" onClick={(e) => { e.preventDefault(); navigateTo(CONTACT_ROUTE); }} className="min-h-[52px] inline-flex items-center gap-2 rounded-full bg-[#E26D22] text-white px-7 text-[14px] font-bold shadow-[0_10px_28px_rgba(226,109,34,.25)] hover:-translate-y-0.5 transition-transform">Get Free Consultation <ArrowRight className="w-4 h-4" /></a>
                <a href="#service-demonstration" onClick={(e) => { e.preventDefault(); document.getElementById('service-demonstration')?.scrollIntoView({ behavior: 'smooth' }); }} className="min-h-[52px] inline-flex items-center rounded-full border border-[#D8D4CC] bg-white px-7 text-[14px] font-bold">Explore {service.title}</a>
              </div>
            </div>
            <div data-social-visual className="lg:col-span-7">{config.visual}</div>
          </div>
        </div>
      </section>

      <section id="service-demonstration" data-social-section className="py-16 sm:py-20 lg:py-24 border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10"><p className="text-[11.5px] font-bold tracking-[0.18em] text-[#E26D22] mb-3">SERVICE SCOPE</p><h2 className="text-[30px] sm:text-[42px] font-extrabold leading-[1.12]">{service.title} by Optimizers Global</h2></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5"><p className="text-[15.5px] leading-[1.75] text-[#626262]">{service.definition}</p><p className="mt-4 text-[15px] leading-[1.75] text-[#171717] font-medium">{service.offerSummary}</p></div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">{(service.capabilities || []).slice(0, 6).map((cap, i) => <div key={cap.title} className="border-t border-[#E8E5E0] pt-4"><span className="text-[10.5px] font-bold text-[#E26D22]">0{i + 1}</span><h3 className="text-[15px] font-bold mt-1">{cap.title}</h3><p className="text-[12.5px] leading-6 text-[#626262] mt-1">{cap.description}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section data-social-section className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10"><p className="text-[11.5px] font-bold tracking-[0.18em] text-[#E26D22] mb-3">CONTENT DEVELOPMENT</p><h2 className="text-[30px] sm:text-[42px] font-extrabold leading-[1.12]">From strategy to consistent publishing</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{(service.process || []).map((step, i) => <article key={step.title} className="bg-white border border-[#E8E5E0] rounded-2xl p-5"><div className="text-[13px] font-extrabold text-[#E26D22] mb-5">0{i + 1}</div><h3 className="text-[15.5px] font-bold mb-2">{step.title}</h3><p className="text-[12.5px] leading-6 text-[#626262]">{step.description}</p></article>)}</div>
        </div>
      </section>

      <section data-social-section className="py-16 sm:py-20 lg:py-24 border-b border-[#E8E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5"><p className="text-[11.5px] font-bold tracking-[0.18em] text-[#E26D22] mb-3">SUITABLE FOR</p><h2 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.12]">Built for the channel and audience</h2></div>
          <div className="lg:col-span-7"><p className="text-[15px] leading-[1.75] text-[#626262] mb-5">{service.suitableFor}</p><div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{(service.pricingFactors || []).map((factor) => <div key={factor} className="rounded-xl bg-[#FAF9F6] border border-[#E8E5E0] px-4 py-3 text-[12.5px] font-bold">{factor}</div>)}</div></div>
        </div>
      </section>

      <ServiceRelatedLinks related={service.related} />
      <ServiceFaqAccordion faqs={service.faqs} heading={`${service.title} FAQs`} />
      <ServiceFinalCta serviceTitle={service.title} ctaHeading={service.ctaHeading} ctaDescription={service.ctaDescription} />
    </div>
  );
}
