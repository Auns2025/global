import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { navigateTo } from '../utils/navigation';

/**
 * Shared PortfolioCard used identically by Homepage OUR PORTFOLIO and /projects.
 */
export default function PortfolioCard({ project }) {
  const [imgError, setImgError] = useState(false);

  const title = project.card_title || project.title || 'Project';
  const tag = project.tag || project.category_name || project.category || 'Website';
  const description = project.description || project.short_description || '';
  const image = project.image || project.cover_image || '';
  const imageAlt = project.image_alt || title;
  const tech = Array.isArray(project.tech)
    ? project.tech
    : Array.isArray(project.technologies)
    ? project.technologies
    : [];
  const year = project.year || project.project_year || (project.completion_date || '2026').slice(0, 4);
  const href = project.href || (project.slug ? `/projects/${project.slug}` : '#contact');

  const handleClick = (e) => {
    if (href.startsWith('/')) {
      e.preventDefault();
      navigateTo(href);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="portfolio-card group relative flex flex-col h-full rounded-[28px] bg-white border border-brand-border p-4 sm:p-5 shadow-[0_10px_30px_-10px_rgba(17,17,17,0.06)] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bgSoft"
    >
      {/* 1. IMAGE AREA WITH INVERSE BORDER-RADIUS CUTOUT NOTCH */}
      <div className="relative w-full aspect-[4/3.5] shrink-0">
        <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#F3EFEA]">
          {image && !imgError ? (
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              onError={() => setImgError(true)}
              className="portfolio-card-img w-full h-full object-cover transition-transform duration-[600ms] ease-out will-change-transform"
            />
          ) : (
            <div
              className="portfolio-card-img w-full h-full transition-transform duration-[600ms] ease-out will-change-transform flex items-center justify-center"
              style={{
                background:
                  'radial-gradient(circle at 30% 25%, rgba(255, 77, 10, 0.1), transparent 60%), linear-gradient(145deg, #FAF6F1 0%, #EFE8DF 100%)',
              }}
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-lightGray text-center px-4">
                {tag} Preview
              </span>
            </div>
          )}

          {/* Top-Left Pill Tag */}
          <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-white/90 backdrop-blur-md border border-brand-border text-brand-orange text-[12px] font-semibold leading-none px-[14px] py-[6px] shadow-2xs">
            {tag}
          </span>
        </div>

        {/* Bottom-Right Cutout Notch with Inverse Corner Scoops */}
        <div className="portfolio-notch absolute bottom-0 right-0 z-10 bg-white rounded-tl-[28px] pt-2.5 pl-2.5 sm:pt-3 sm:pl-3">
          <div className="portfolio-card-btn w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand-orange text-white flex items-center justify-center transition-colors duration-300 shadow-[0_8px_20px_rgba(255,77,10,0.3)]">
            <ArrowRight
              className="portfolio-card-arrow w-5 h-5 stroke-[2.25] transition-transform duration-300 ease-out"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* 2. CONTENT AREA */}
      <div className="flex flex-col flex-1 pt-5">
        <h3 className="text-[22px] sm:text-[24px] lg:text-[26px] font-bold text-brand-black leading-[1.15] tracking-[-0.02em] line-clamp-3">
          {title}
        </h3>

        <p className="mt-2.5 text-[15px] text-brand-gray leading-[1.6] line-clamp-3">
          {description}
        </p>

        {/* Tech Tags Row */}
        <div className="mt-4 mb-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-brand-border bg-brand-bgSoft px-3 py-1 text-[12px] font-medium text-brand-gray"
            >
              {item}
            </span>
          ))}
        </div>

        {/* 3. FOOTER ROW */}
        <div className="mt-auto pt-4 border-t border-brand-border flex items-center justify-between text-[13px]">
          <span className="text-brand-lightGray font-medium">{year}</span>
          <span className="inline-flex items-center gap-1.5 text-brand-orange font-semibold">
            View Project
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 portfolio-card-footer-arrow"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
}
