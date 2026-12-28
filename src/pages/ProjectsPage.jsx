import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Filter } from 'lucide-react';
import PortfolioCard from '../components/PortfolioCard';
import { CONTACT_ROUTE, navigateTo } from '../utils/navigation';

const PER_PAGE = 9;

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadProjects = useCallback(() => {
    setLoading(true);
    fetch(`/api/public/projects?_t=${Date.now()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((res) => {
        setProjects(Array.isArray(res.projects) ? res.projects : []);
        setCategories(Array.isArray(res.categories) ? res.categories : []);
      })
      .catch(() => {
        setProjects([]);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadProjects();
    const onRefresh = () => loadProjects();
    window.addEventListener('og:projects-updated', onRefresh);
    return () => window.removeEventListener('og:projects-updated', onRefresh);
  }, [loadProjects]);

  const categoryOptions = useMemo(() => {
    if (categories.length > 0) return categories;
    const unique = new Map();
    projects.forEach((p) => {
      const name = p.category_name || 'Website Development';
      const slug = name.toLowerCase().replace(/\s+/g, '-');
      unique.set(slug, { slug, name });
    });
    return Array.from(unique.values());
  }, [categories, projects]);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter(
      (p) =>
        p.category_slug === activeCategory ||
        (p.category_name || '').toLowerCase().replace(/\s+/g, '-') === activeCategory
    );
  }, [projects, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pagedProjects = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="bg-brand-bgSoft min-h-screen pt-32 sm:pt-36 pb-20 sm:pb-24">
      <style>{`
        .portfolio-notch::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: -24px;
          width: 24px;
          height: 24px;
          background: transparent;
          border-bottom-right-radius: 24px;
          box-shadow: 10px 10px 0 10px #FFFFFF;
          pointer-events: none;
        }
        .portfolio-notch::after {
          content: '';
          position: absolute;
          top: -24px;
          right: 0;
          width: 24px;
          height: 24px;
          background: transparent;
          border-bottom-right-radius: 24px;
          box-shadow: 10px 10px 0 10px #FFFFFF;
          pointer-events: none;
        }
        @media (hover: hover) {
          .portfolio-card:hover {
            transform: translateY(-6px);
            border-color: rgba(255, 77, 10, 0.4);
            box-shadow: 0 22px 48px -12px rgba(255, 77, 10, 0.18);
          }
          .portfolio-card:hover .portfolio-card-img {
            transform: scale(1.06);
          }
          .portfolio-card:hover .portfolio-card-btn {
            background-color: #111111;
          }
          .portfolio-card:hover .portfolio-card-arrow {
            transform: rotate(-45deg);
          }
          .portfolio-card:hover .portfolio-card-footer-arrow {
            transform: translateX(4px);
          }
        }
      `}</style>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E5] border border-brand-orange/20 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-orange mb-4">
            Our Portfolio
          </div>
          <h1 className="text-[36px] sm:text-[52px] lg:text-[62px] font-extrabold tracking-tight text-brand-black leading-[1.06]">
            Projects Engineered for <span className="text-brand-orange">Measurable Growth.</span>
          </h1>
          <p className="mt-4 text-[16px] sm:text-[18px] text-brand-gray leading-relaxed">
            Explore our latest website development, e-commerce, branding, and performance marketing work for ambitious brands.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-gray mr-2">
            <Filter className="w-3.5 h-3.5 text-brand-orange" /> Filter:
          </span>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setPage(1);
            }}
            className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-brand-black text-white'
                : 'bg-white border border-brand-border text-[#363636] hover:border-brand-orange'
            }`}
          >
            All Projects ({projects.length})
          </button>
          {categoryOptions.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setActiveCategory(cat.slug);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                activeCategory === cat.slug
                  ? 'bg-brand-orange text-white'
                  : 'bg-white border border-brand-border text-[#363636] hover:border-brand-orange'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Shared PortfolioCard Grid */}
        {loading ? (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 xl:gap-8 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-[460px] rounded-[28px] bg-[#EFECE6]" />
            ))}
          </div>
        ) : pagedProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-brand-border bg-white p-10 text-center">
            <h3 className="text-[18px] font-bold text-brand-black">No projects in this category yet</h3>
            <p className="text-[14px] text-brand-gray mt-1">
              Select another category or contact our team to discuss your upcoming project.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 xl:gap-8">
              {pagedProjects.map((project) => (
                <PortfolioCard key={project.id || project.slug} project={project} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-full text-[13px] font-bold cursor-pointer ${
                      page === p
                        ? 'bg-brand-orange text-white'
                        : 'bg-white border border-brand-border text-brand-black hover:border-brand-orange'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {/* CTA Banner */}
        <div className="mt-16 rounded-3xl bg-[#111111] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-[24px] sm:text-[30px] font-extrabold tracking-tight">
              Ready to launch your next digital project?
            </h2>
            <p className="text-white/75 text-[14.5px] mt-1.5 max-w-xl">
              Speak with our strategy, design, and engineering team about your goals.
            </p>
          </div>
          <a
            href={CONTACT_ROUTE}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(CONTACT_ROUTE);
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white text-[14px] font-bold shrink-0 transition-colors"
          >
            Request Free Consultation <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
