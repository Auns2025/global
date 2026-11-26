// import React, { useEffect, useState } from 'react';

// /**
//  * Optimizers Global LLC — Diagonal Case Study Exhibition Section
//  * Faithfully recreates the exact diagonal editorial collage composition from reference.png
//  * with pixel-perfect accuracy.
//  *
//  * Canvas Coordinate Map (1672 x 941 reference grid):
//  * - Left Column: x = 45px
//  *     • Eyebrow: y = 30px ("VERIFIED OUTCOMES", #FF4E16)
//  *     • 4-line Headline: y = 74px ("Proof Over" / "Promises." / "Results You" / "Can Measure.")
//  *       (Montserrat 900, fontSize = 73px, leading = 64px, letterSpacing = -0.04em)
//  * - Center Column: x = 636px
//  *     • Case 02 (SEO): Title y = 360px, Body y = 425px, CTA y = 635px
//  *     • Case 03 (Performance Marketing): Title y = 730px, Body y = 804px, CTA y = 875px
//  * - Right Column: x = 1307px
//  *     • Narrative description: y = 32px
//  *     • Case 01 (Meta Ads): Title y = 218px, Body y = 275px, CTA y = 340px
//  * - Giant Outlined Numbers (Layer zIndex: 25, transparent fill, 2.5px #FF4E16 stroke, Montserrat 900):
//  *     • 01: x = 750px, y = 16px, fontSize = 430px
//  *     • 02: x = 115px, y = 350px, fontSize = 430px
//  *     • 03: x = 1000px, y = 485px, fontSize = 430px
//  * - Photographic Plates (Layer zIndex: 20):
//  *     • Restaurant (Meta Ads): x = 540px, y = 0px, w = 810px, h = 465px
//  *     • SEO Workspace: x = 0px, bottom = 0px, w = 660px, h = 561px
//  *     • Automotive Workshop: right = 0px, bottom = 0px, w = 792px, h = 471px
//  */

// export default function DiagonalCaseStudiesSection() {
//   const [scale, setScale] = useState(1);

//   useEffect(() => {
//     const handleResize = () => {
//       const w = window.innerWidth;
//       if (w >= 1024 && w < 1672) {
//         setScale(w / 1672);
//       } else {
//         setScale(1);
//       }
//     };
//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <section
//       id="case-studies"
//       className="relative w-full bg-[#FAF6F5] overflow-hidden select-none py-12 lg:py-0"
//       style={{ fontFamily: "'Montserrat', sans-serif" }}
//     >
//       {/* ========================================================
//           DESKTOP CANVAS (Aspect ratio 1672 x 941 reference grid)
//           Rendered at lg: (1024px) and above with 1:1 pixel fidelity
//           ======================================================== */}
//       <div
//         className="hidden lg:flex justify-center w-full overflow-hidden"
//         style={{ height: `${941 * scale}px` }}
//       >
//         <div
//           className="relative shrink-0 w-[1672px] h-[941px] origin-top bg-[#FAF6F5]"
//           style={{ transform: `scale(${scale})` }}
//         >
//           {/* ----------------------------------------------------
//               PHOTOGRAPHIC PLATES WITH DIAGONAL ASYMMETRIC CUTOUTS (Layer zIndex: 20)
//               ---------------------------------------------------- */}
//           {/* Visual 01: Restaurant (Meta Ads) */}
//           <div
//             className="absolute overflow-hidden group cursor-pointer transition-transform duration-500 hover:scale-[1.01]"
//             style={{
//               left: '540px',
//               top: '0px',
//               width: '810px',
//               height: '465px',
//               zIndex: 20,
//             }}
//           >
//             <img
//               src="/images/case-studies/restaurant-cutout.png"
//               alt="Dubai Multi-Outlet Restaurant Case Study"
//               className="w-full h-full object-cover object-top drop-shadow-sm transition-transform duration-700 group-hover:scale-[1.02]"
//               loading="eager"
//             />
//           </div>

//           {/* Visual 02: SEO Workspace (Lower Left) */}
//           <div
//             className="absolute overflow-hidden group cursor-pointer transition-transform duration-500 hover:scale-[1.01]"
//             style={{
//               left: '0px',
//               bottom: '0px',
//               width: '660px',
//               height: '561px',
//               zIndex: 20,
//             }}
//           >
//             <img
//               src="/images/case-studies/seo-cutout.png"
//               alt="Dubai Business Setup SEO Case Study"
//               className="w-full h-full object-cover object-bottom drop-shadow-sm transition-transform duration-700 group-hover:scale-[1.02]"
//               loading="eager"
//             />
//           </div>

//           {/* Visual 03: Automotive Workshop (Lower Right) */}
//           <div
//             className="absolute overflow-hidden group cursor-pointer transition-transform duration-500 hover:scale-[1.01]"
//             style={{
//               right: '0px',
//               bottom: '0px',
//               width: '792px',
//               height: '471px',
//               zIndex: 20,
//             }}
//           >
//             <img
//               src="/images/case-studies/auto-cutout.png"
//               alt="Dubai Automotive Service Performance Marketing Case Study"
//               className="w-full h-full object-cover object-bottom-right drop-shadow-sm transition-transform duration-700 group-hover:scale-[1.02]"
//               loading="eager"
//             />
//           </div>

//           {/* ----------------------------------------------------
//               GIANT ORANGE OUTLINED NUMBERS (Layer zIndex: 25, in front of photos)
//               Transparent fill, 2.5px orange stroke, Montserrat 900
//               ---------------------------------------------------- */}
//           {/* Giant Number 01 */}
//           <div
//             className="absolute pointer-events-none select-none font-black text-transparent leading-none"
//             style={{
//               left: '750px',
//               top: '16px',
//               fontSize: '430px',
//               letterSpacing: '-0.04em',
//               WebkitTextStroke: '2.5px #FF4E16',
//               zIndex: 25,
//             }}
//           >
//             01
//           </div>

//           {/* Giant Number 02 */}
//           <div
//             className="absolute pointer-events-none select-none font-black text-transparent leading-none"
//             style={{
//               left: '115px',
//               top: '350px',
//               fontSize: '430px',
//               letterSpacing: '-0.04em',
//               WebkitTextStroke: '2.5px #FF4E16',
//               zIndex: 25,
//             }}
//           >
//             02
//           </div>

//           {/* Giant Number 03 */}
//           <div
//             className="absolute pointer-events-none select-none font-black text-transparent leading-none"
//             style={{
//               left: '1000px',
//               top: '485px',
//               fontSize: '430px',
//               letterSpacing: '-0.04em',
//               WebkitTextStroke: '2.5px #FF4E16',
//               zIndex: 25,
//             }}
//           >
//             03
//           </div>

//           {/* ----------------------------------------------------
//               HEADER AREA: TOP-LEFT & TOP-RIGHT (Layer zIndex: 30)
//               ---------------------------------------------------- */}
//           {/* Upper-Left Header */}
//           <div
//             className="absolute flex flex-col"
//             style={{
//               left: '45px',
//               top: '30px',
//               maxWidth: '560px',
//               zIndex: 30,
//             }}
//           >
//             {/* Eyebrow */}
//             <span className="text-[#FF4E16] text-[15px] font-extrabold tracking-[0.16em] uppercase mb-4">
//               VERIFIED OUTCOMES
//             </span>

//             {/* 4-Line Headline */}
//             <h2
//               className="font-black text-[#111111]"
//               style={{
//                 fontSize: '73px',
//                 lineHeight: '64px',
//                 letterSpacing: '-0.04em',
//               }}
//             >
//               Proof Over<br />
//               Promises.<br />
//               Results You<br />
//               <span className="text-[#FF4E16]">Can Measure.</span>
//             </h2>
//           </div>

//           {/* Upper-Right Paragraph (Aligned to Right Column Guide at x = 1307px) */}
//           <div
//             className="absolute"
//             style={{
//               left: '1307px',
//               top: '32px',
//               maxWidth: '320px',
//               zIndex: 30,
//             }}
//           >
//             <p className="text-[#555555] text-[14.5px] leading-[1.65] font-normal">
//               Explore how strategy, design, and digital execution come together across our engagements to create measurable commercial value.
//             </p>
//           </div>

//           {/* ----------------------------------------------------
//               EDITORIAL TEXT BLOCKS FOR THE 3 CASE STUDIES (Layer zIndex: 30)
//               ---------------------------------------------------- */}
//           {/* Case Study 01: META ADS (Aligned to Right Column Guide at x = 1307px) */}
//           <div
//             className="absolute group cursor-pointer"
//             style={{
//               left: '1307px',
//               top: '218px',
//               maxWidth: '325px',
//               zIndex: 30,
//             }}
//           >
//             <h3 className="text-[34px] font-black text-[#111111] tracking-[-0.02em] leading-tight mb-3 group-hover:text-[#FF4E16] transition-colors duration-300">
//               META ADS & SOCIAL
//             </h3>
//             <p className="text-[#555555] text-[14px] leading-[1.65] font-normal mb-5">
//               Multi-location hospitality brand campaign focused on direct reservations, creative engagement, and customer acquisition efficiency.
//             </p>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 text-[#FF4E16] text-[14px] font-extrabold tracking-wider uppercase group/link"
//             >
//               <span>EXPLORE CASE</span>
//               <span className="text-[18px] transition-transform duration-300 group-hover/link:translate-x-1.5">
//                 →
//               </span>
//             </a>
//           </div>

//           {/* Case Study 02: SEO (Aligned to Center Column Guide at x = 636px) */}
//           <div
//             className="absolute group cursor-pointer"
//             style={{
//               left: '636px',
//               top: '360px',
//               maxWidth: '350px',
//               height: '310px',
//               zIndex: 30,
//             }}
//           >
//             <h3 className="text-[38px] font-black text-[#111111] tracking-[-0.02em] leading-tight mb-3 group-hover:text-[#FF4E16] transition-colors duration-300">
//               ORGANIC SEARCH (SEO)
//             </h3>
//             <p className="text-[#555555] text-[14px] leading-[1.65] font-normal mb-8">
//               Corporate advisory and market entry firm scaling search authority from page three to top-tier commercial rankings for high-intent queries.
//             </p>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 text-[#FF4E16] text-[14px] font-extrabold tracking-wider uppercase group/link"
//               style={{ position: 'absolute', top: '275px', left: '0px' }}
//             >
//               <span>EXPLORE CASE</span>
//               <span className="text-[18px] transition-transform duration-300 group-hover/link:translate-x-1.5">
//                 →
//               </span>
//             </a>
//           </div>

//           {/* Case Study 03: PERFORMANCE MARKETING (Aligned to Center Column Guide at x = 636px) */}
//           <div
//             className="absolute group cursor-pointer"
//             style={{
//               left: '636px',
//               top: '730px',
//               maxWidth: '360px',
//               zIndex: 30,
//             }}
//           >
//             <h3 className="text-[26px] font-black text-[#111111] tracking-[-0.02em] leading-[1.12] mb-3 group-hover:text-[#FF4E16] transition-colors duration-300">
//               PERFORMANCE MARKETING<br />
//               (PAID MEDIA)
//             </h3>
//             <p className="text-[#555555] text-[14px] leading-[1.65] font-normal mb-5">
//               Automotive network acquisition campaign optimizing intent signals, reducing cost per qualified inquiry, and scaling revenue pipelines.
//             </p>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 text-[#FF4E16] text-[14px] font-extrabold tracking-wider uppercase group/link"
//             >
//               <span>EXPLORE CASE</span>
//               <span className="text-[18px] transition-transform duration-300 group-hover/link:translate-x-1.5">
//                 →
//               </span>
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* ========================================================
//           RESPONSIVE EDITORIAL LAYOUT (Tablet & Mobile < 1024px)
//           Seamless art-directed vertical exhibition preserving
//           giant outlined numbers, diagonal imagery, and typography.
//           ======================================================== */}
//       <div className="block lg:hidden max-w-4xl mx-auto px-5 sm:px-8 space-y-16">
//         {/* Header Block */}
//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#EBEBEB]">
//           <div>
//             <span className="text-[#FF4E16] text-[14px] font-extrabold tracking-[0.16em] uppercase block mb-2">
//               VERIFIED OUTCOMES
//             </span>
//             <h2 className="text-[36px] sm:text-[46px] leading-[1.05] font-black text-[#111111] tracking-tight">
//               Proof Over<br />
//               Promises.<br />
//               Results You<br />
//               <span className="text-[#FF4E16]">Can Measure.</span>
//             </h2>
//           </div>
//           <p className="text-[#555555] text-[14px] sm:text-[15px] leading-relaxed max-w-sm">
//             Explore how strategy, design, and digital execution come together across our engagements to create measurable commercial value.
//           </p>
//         </div>

//         {/* Case Study 1 (Mobile / Tablet) */}
//         <div className="relative group bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-black/5 overflow-hidden">
//           {/* Giant outlined background number */}
//           <div
//             className="absolute top-2 right-4 pointer-events-none font-black text-transparent select-none leading-none"
//             style={{
//               fontSize: '180px',
//               WebkitTextStroke: '2px #FF4E16',
//               opacity: 0.85,
//             }}
//           >
//             01
//           </div>

//           <div className="relative z-10 space-y-4">
//             <div className="w-full h-56 sm:h-72 rounded-xl overflow-hidden bg-[#FAF6F5]">
//               <img
//                 src="/images/case-studies/restaurant-case-01.png"
//                 alt="Multi-Location Hospitality Case Study"
//                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//               />
//             </div>
//             <h3 className="text-2xl sm:text-3xl font-black text-[#111111] pt-2">
//               META ADS & SOCIAL
//             </h3>
//             <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
//               Multi-location hospitality brand campaign focused on direct reservations, creative engagement, and customer acquisition efficiency.
//             </p>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 text-[#FF4E16] text-sm font-extrabold tracking-wider uppercase pt-2"
//             >
//               <span>EXPLORE CASE</span>
//               <span className="text-lg">→</span>
//             </a>
//           </div>
//         </div>

//         {/* Case Study 2 (Mobile / Tablet) */}
//         <div className="relative group bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-black/5 overflow-hidden">
//           {/* Giant outlined background number */}
//           <div
//             className="absolute top-2 right-4 pointer-events-none font-black text-transparent select-none leading-none"
//             style={{
//               fontSize: '180px',
//               WebkitTextStroke: '2px #FF4E16',
//               opacity: 0.85,
//             }}
//           >
//             02
//           </div>

//           <div className="relative z-10 space-y-4">
//             <div className="w-full h-56 sm:h-72 rounded-xl overflow-hidden bg-[#FAF6F5]">
//               <img
//                 src="/images/case-studies/seo-case-02.png"
//                 alt="Corporate Advisory SEO Case Study"
//                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//               />
//             </div>
//             <h3 className="text-2xl sm:text-3xl font-black text-[#111111] pt-2">
//               ORGANIC SEARCH (SEO)
//             </h3>
//             <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
//               Corporate advisory and market entry firm scaling search authority from page three to top-tier commercial rankings for high-intent queries.
//             </p>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 text-[#FF4E16] text-sm font-extrabold tracking-wider uppercase pt-2"
//             >
//               <span>EXPLORE CASE</span>
//               <span className="text-lg">→</span>
//             </a>
//           </div>
//         </div>

//         {/* Case Study 3 (Mobile / Tablet) */}
//         <div className="relative group bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-black/5 overflow-hidden">
//           {/* Giant outlined background number */}
//           <div
//             className="absolute top-2 right-4 pointer-events-none font-black text-transparent select-none leading-none"
//             style={{
//               fontSize: '180px',
//               WebkitTextStroke: '2px #FF4E16',
//               opacity: 0.85,
//             }}
//           >
//             03
//           </div>

//           <div className="relative z-10 space-y-4">
//             <div className="w-full h-56 sm:h-72 rounded-xl overflow-hidden bg-[#FAF6F5]">
//               <img
//                 src="/images/case-studies/auto-case-03.png"
//                 alt="Automotive Performance Marketing Case Study"
//                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//               />
//             </div>
//             <h3 className="text-2xl sm:text-3xl font-black text-[#111111] pt-2">
//               PERFORMANCE MARKETING (PAID MEDIA)
//             </h3>
//             <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
//               Automotive network acquisition campaign optimizing intent signals, reducing cost per qualified inquiry, and scaling revenue pipelines.
//             </p>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 text-[#FF4E16] text-sm font-extrabold tracking-wider uppercase pt-2"
//             >
//               <span>EXPLORE CASE</span>
//               <span className="text-lg">→</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
