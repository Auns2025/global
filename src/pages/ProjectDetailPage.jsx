import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, Layers } from 'lucide-react';
import { projectsData } from '../data/projects';
import { apiRequest } from '../utils/api';
import { CONTACT_ROUTE, PROJECTS_ROUTE, navigateTo } from '../utils/navigation';

export default function ProjectDetailPage({ slug }) {
  const [project, setProject] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch(`/api/public/projects/${encodeURIComponent(slug)}?_t=${Date.now()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((res) => {
        if (!mounted) return;
        setProject(res.project);
        setRelated(res.related || []);
        if (res.project) {
          if (res.project.seo_title) {
            document.title = res.project.seo_title;
          } else if (res.project.title) {
            document.title = `${res.project.title} | Optimizers Global`;
          }
          const desc = res.project.seo_description || res.project.short_description;
          if (desc) {
            let meta = document.querySelector('meta[name="description"]');
            if (meta) meta.setAttribute('content', desc);
          }
        }
      })
      .catch(() => {
        if (!mounted) return;
        setProject(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-[#FAF9F6] pt-36 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto animate-pulse space-y-6">
          <div className="h-8 w-48 bg-[#EFECE6] rounded-lg" />
          <div className="h-14 w-3/4 bg-[#EFECE6] rounded-xl" />
          <div className="h-96 bg-[#EFECE6] rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-[70vh] bg-[#FAF9F6] pt-36 pb-20 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-[32px] font-extrabold text-[#111111]">Project Not Found</h1>
        <p className="text-[15px] text-[#626262] mt-2">
          The requested portfolio project could not be located.
        </p>
        <a
          href={PROJECTS_ROUTE}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(PROJECTS_ROUTE);
          }}
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E26D22] text-white text-[14px] font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </a>
      </div>
    );
  }

  const cover = project.cover_image || project.image || '/images/hero-optimized.webp';
  const liveUrl = project.live_url || project.url;
  const techs = Array.isArray(project.technologies) ? project.technologies : [];
  const services = Array.isArray(project.services_provided) ? project.services_provided : [];

  return (
    <article className="bg-[#FAF9F6] min-h-screen pt-32 sm:pt-36 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href={PROJECTS_ROUTE}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(PROJECTS_ROUTE);
          }}
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#626262] hover:text-[#E26D22] mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Projects
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0E5] border border-[#E26D22]/20 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E26D22] mb-3">
              {project.category_name || project.category || 'Website Development'}
            </span>
            <h1 className="text-[34px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight text-[#111111] leading-[1.08]">
              {project.title}
            </h1>
            <p className="mt-4 text-[16px] sm:text-[18px] text-[#626262] leading-relaxed">
              {project.short_description || project.description}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] hover:bg-[#E26D22] text-white text-[13.5px] font-bold transition-colors"
              >
                Visit Live Website <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Cover */}
        <div className="mt-10 rounded-3xl overflow-hidden border border-[#E8E5E0] bg-white shadow-sm">
          <img
            src={cover}
            alt={project.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/Custom Coding.jpg';
            }}
            className="w-full max-h-[560px] object-cover"
          />
        </div>

        {/* Metadata & Detailed Narrative */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-[#E8E5E0] bg-white p-6 space-y-4">
              {project.client_name && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#626262]">Client</div>
                  <div className="text-[15px] font-bold text-[#111111] mt-0.5">{project.client_name}</div>
                </div>
              )}
              {project.industry && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#626262]">Industry</div>
                  <div className="text-[15px] font-bold text-[#111111] mt-0.5">{project.industry}</div>
                </div>
              )}
              {project.completion_date && (
                <div className="flex items-center gap-2 text-[13.5px] text-[#363636]">
                  <Calendar className="w-4 h-4 text-[#E26D22]" />
                  <span>Completed: {project.completion_date}</span>
                </div>
              )}
              {services.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#626262] mb-2">
                    Services Provided
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {services.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#E8E5E0] text-[12px] font-semibold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {techs.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#626262] mb-2 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#E26D22]" /> Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {techs.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-[#FFF0E5] text-[#E26D22] text-[12px] font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-[#E8E5E0] bg-white p-7 sm:p-9">
              <h2 className="text-[22px] font-extrabold text-[#111111] mb-4">Project Overview</h2>
              <div className="text-[15.5px] text-[#363636] leading-relaxed whitespace-pre-line">
                {project.detailed_description || project.short_description || project.description}
              </div>
            </div>

            {(project.desktop_screenshot || project.mobile_screenshot) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.desktop_screenshot && (
                  <div className="rounded-2xl border border-[#E8E5E0] bg-white overflow-hidden">
                    <div className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#626262] border-b border-[#F0EDE6]">
                      Desktop Experience
                    </div>
                    <img
                      src={project.desktop_screenshot}
                      alt={`${project.title} desktop view`}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/Custom Coding.jpg';
                      }}
                      className="w-full h-56 object-cover"
                    />
                  </div>
                )}
                {project.mobile_screenshot && (
                  <div className="rounded-2xl border border-[#E8E5E0] bg-white overflow-hidden">
                    <div className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#626262] border-b border-[#F0EDE6]">
                      Mobile Experience
                    </div>
                    <img
                      src={project.mobile_screenshot}
                      alt={`${project.title} mobile view`}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/Custom Coding.jpg';
                      }}
                      className="w-full h-56 object-cover"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="rounded-2xl bg-[#111111] text-white p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-[19px] font-extrabold">Want similar results for your brand?</h3>
                <p className="text-white/75 text-[13.5px] mt-1">
                  Start a conversation with Optimizers Global.
                </p>
              </div>
              <a
                href={CONTACT_ROUTE}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(CONTACT_ROUTE);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E26D22] text-white text-[13.5px] font-bold shrink-0"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-[22px] font-extrabold text-[#111111] mb-6">More Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <a
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/projects/${item.slug}`);
                  }}
                  className="rounded-2xl border border-[#E8E5E0] bg-white overflow-hidden hover:border-[#E26D22]/40 transition-colors"
                >
                  <img
                    src={item.cover_image || '/images/Custom Coding.jpg'}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/Custom Coding.jpg';
                    }}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-4">
                    <div className="text-[11px] font-bold text-[#E26D22] uppercase">{item.category_name}</div>
                    <div className="text-[16px] font-bold text-[#111111] mt-1">{item.title}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
