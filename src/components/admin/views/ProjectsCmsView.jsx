import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Edit3,
  ExternalLink,
  Globe,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { apiRequest } from '../../../utils/api';
import { EmptyState, SkeletonRows } from '../AdminPrimitives';

const EMPTY_FORM = {
  id: null,
  title: '',
  card_title: '',
  slug: '',
  category_name: 'Website Development',
  project_year: String(new Date().getFullYear()),
  sort_order: '',
  short_description: '',
  technologiesText: 'React, Tailwind CSS',
  cover_image: '',
  image_alt: '',
  live_url: '',
  seo_title: '',
  seo_description: '',
  status: 'published',
  show_on_homepage: true,
  is_featured: false,
};

function slugifyTitle(str = '') {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function ProjectsCmsView({ notify }) {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState('All');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await apiRequest('/api/admin/projects');
      setProjects(res.projects || []);
      setCategories(res.categories || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const broadcastUpdate = () => {
    window.dispatchEvent(new CustomEvent('og:projects-updated'));
  };

  const openModal = (p = null) => {
    setFormErrors({});
    if (!p) {
      setEditing({ ...EMPTY_FORM, sort_order: String(projects.length + 1) });
      return;
    }
    setEditing({
      id: p.id,
      title: p.title || '',
      card_title: p.card_title || p.title || '',
      slug: p.slug || '',
      category_name: p.category_name || 'Website Development',
      project_year: p.project_year || (p.completion_date || '2026').slice(0, 4),
      sort_order: p.sort_order !== undefined ? String(p.sort_order) : '',
      short_description: p.short_description || '',
      technologiesText: Array.isArray(p.technologies) ? p.technologies.join(', ') : '',
      cover_image: p.cover_image || '',
      image_alt: p.image_alt || p.title || '',
      live_url: p.live_url || '',
      seo_title: p.seo_title || '',
      seo_description: p.seo_description || '',
      status: p.status || 'published',
      show_on_homepage: p.show_on_homepage !== undefined ? Boolean(p.show_on_homepage) : true,
      is_featured: Boolean(p.is_featured),
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'projects');
      fd.append('alt_text', editing.image_alt || editing.title || file.name);
      const res = await apiRequest('/api/admin/media/upload', {
        method: 'POST',
        body: fd,
        isFormData: true,
      });
      setEditing((prev) => ({
        ...prev,
        cover_image: res.file?.url || prev.cover_image,
        image_alt: prev.image_alt || prev.title,
      }));
      notify('Project image uploaded');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing) return;

    const errs = {};
    if (!editing.title.trim()) errs.title = 'Project Name / Title is required.';
    if (editing.live_url && !/^https?:\/\/.+/i.test(editing.live_url.trim())) {
      errs.live_url = 'Live URL must start with http:// or https://';
    }
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setSaving(true);
    try {
      const computedSlug = editing.slug.trim() || slugifyTitle(editing.title);
      const payload = {
        title: editing.title.trim(),
        card_title: editing.card_title.trim() || editing.title.trim(),
        slug: computedSlug,
        category_name: editing.category_name,
        project_year: editing.project_year.trim() || '2026',
        sort_order: editing.sort_order !== '' ? Number(editing.sort_order) : undefined,
        short_description: editing.short_description.trim(),
        technologies: editing.technologiesText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        cover_image: editing.cover_image.trim(),
        image_alt: editing.image_alt.trim() || editing.title.trim(),
        live_url: editing.live_url.trim(),
        seo_title: editing.seo_title.trim() || editing.title.trim(),
        seo_description: editing.seo_description.trim() || editing.short_description.trim(),
        status: editing.status,
        show_on_homepage: editing.show_on_homepage,
        is_featured: editing.is_featured,
      };

      if (editing.id) {
        await apiRequest(`/api/admin/projects/${editing.id}`, { method: 'PUT', body: payload });
        notify('Project updated and synced with public website');
      } else {
        await apiRequest('/api/admin/projects', { method: 'POST', body: payload });
        notify('Project created and synced with public website');
      }
      setEditing(null);
      await loadProjects();
      broadcastUpdate();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleShowHome = async (p) => {
    try {
      await apiRequest(`/api/admin/projects/${p.id}`, {
        method: 'PUT',
        body: { show_on_homepage: !p.show_on_homepage },
      });
      notify(
        !p.show_on_homepage ? 'Enabled on Homepage OUR PORTFOLIO' : 'Removed from Homepage OUR PORTFOLIO'
      );
      await loadProjects();
      broadcastUpdate();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const toggleFeatured = async (p) => {
    try {
      await apiRequest(`/api/admin/projects/${p.id}`, {
        method: 'PUT',
        body: { is_featured: !p.is_featured },
      });
      notify(!p.is_featured ? 'Marked as featured' : 'Removed from featured');
      await loadProjects();
      broadcastUpdate();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const duplicateProject = async (id) => {
    try {
      await apiRequest(`/api/admin/projects/${id}/duplicate`, { method: 'POST' });
      notify('Project duplicated as draft');
      await loadProjects();
      broadcastUpdate();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await apiRequest(`/api/admin/projects/${id}`, { method: 'DELETE' });
      notify('Project deleted');
      await loadProjects();
      broadcastUpdate();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const moveOrder = async (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setProjects(copy);
    try {
      await apiRequest('/api/admin/projects/reorder', {
        method: 'POST',
        body: { ordered_ids: copy.map((p) => p.id) },
      });
      notify('Portfolio order updated');
      broadcastUpdate();
    } catch (err) {
      notify(err.message, 'error');
      loadProjects();
    }
  };

  const filtered = projects.filter((p) => {
    if (filterCat !== 'All' && p.category_name !== filterCat) return false;
    if (onlyFeatured && !p.is_featured) return false;
    return true;
  });

  const seoTitleLen = (editing?.seo_title || '').length;
  const seoDescLen = (editing?.seo_description || '').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            Portfolio & Projects
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Manage portfolio projects. Top 3 eligible published website projects with "Show on Homepage" appear in Homepage OUR PORTFOLIO.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyFeatured((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-[12.5px] font-semibold cursor-pointer transition-colors ${
              onlyFeatured
                ? 'bg-[#E26D22]/10 border-[#E26D22] text-[#E26D22]'
                : 'bg-white dark:bg-[#18181B] border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Featured Only
          </button>
          <button
            type="button"
            onClick={() => openModal(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13px] font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add New Project
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {['All', ...categories.map((c) => c.name)].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCat(cat)}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border cursor-pointer transition-colors ${
              filterCat === cat
                ? 'bg-[#111111] dark:bg-[#E26D22] border-transparent text-white'
                : 'bg-white dark:bg-[#18181B] border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <SkeletonRows count={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No projects match this filter"
          description="Add a new project or switch category filters."
          action={
            <button
              type="button"
              onClick={() => openModal(null)}
              className="px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
            >
              Add Project
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((p, idx) => (
            <div
              key={p.id}
              className="rounded-2xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#FAF9F6] dark:bg-[#09090B] relative overflow-hidden">
                {p.cover_image ? (
                  <img
                    src={p.cover_image}
                    alt={p.image_alt || p.title}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[12px] text-[#71717A]">
                    No cover image
                  </div>
                )}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                      p.status === 'published'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {p.status}
                  </span>
                  {p.show_on_homepage && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#111111]/85 text-white">
                      Homepage #{p.sort_order}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E26D22]">
                    <span>{p.category_name}</span>
                    <span className="text-[#71717A]">{p.project_year || '2026'}</span>
                  </div>
                  <h3 className="text-[15.5px] font-bold text-[#111111] dark:text-white mt-1">
                    {p.title}
                  </h3>
                  <p className="text-[12.5px] text-[#626262] dark:text-[#A1A1AA] mt-1 line-clamp-2">
                    {p.short_description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0EDE6] dark:border-[#27272A]">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveOrder(idx, -1)}
                      className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA] hover:border-[#E26D22] cursor-pointer"
                      title="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrder(idx, 1)}
                      className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA] hover:border-[#E26D22] cursor-pointer"
                      title="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleShowHome(p)}
                      className={`p-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                        p.show_on_homepage
                          ? 'border-[#E26D22] text-[#E26D22] bg-[#E26D22]/10'
                          : 'border-[#E8E5E0] dark:border-[#27272A] text-[#71717A]'
                      }`}
                      title="Toggle Show on Homepage"
                    >
                      <Globe className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFeatured(p)}
                      className={`p-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                        p.is_featured
                          ? 'border-amber-500 text-amber-500 bg-amber-500/10'
                          : 'border-[#E8E5E0] dark:border-[#27272A] text-[#71717A]'
                      }`}
                      title="Toggle Featured"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openModal(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-semibold text-[#111111] dark:text-white hover:border-[#E26D22] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateProject(p.id)}
                      className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA] hover:border-[#E26D22] cursor-pointer"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProject(p.id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sticky Header + Footer Scrollable Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <form
            onSubmit={handleSave}
            className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Sticky Modal Header */}
            <div className="px-6 py-4 border-b border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-[17px] font-extrabold text-[#111111] dark:text-white">
                  {editing.id ? 'Edit Project' : 'Add New Project'}
                </h3>
                <p className="text-[12px] text-[#626262] dark:text-[#A1A1AA]">
                  Changes sync immediately to Homepage OUR PORTFOLIO and /projects.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Project Name / Title <span className="text-[#E26D22]">*</span>
                  </label>
                  <input
                    required
                    value={editing.title}
                    onChange={(e) => {
                      const nextTitle = e.target.value;
                      setEditing((prev) => ({
                        ...prev,
                        title: nextTitle,
                        slug: prev.slug ? prev.slug : slugifyTitle(nextTitle),
                      }));
                      if (formErrors.title) setFormErrors((p) => ({ ...p, title: '' }));
                    }}
                    placeholder="e.g., Horizon Real Estate Portal"
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  />
                  {formErrors.title && (
                    <p className="text-[11.5px] text-red-600 mt-1">{formErrors.title}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Card Display Title
                  </label>
                  <input
                    value={editing.card_title}
                    onChange={(e) => setEditing({ ...editing, card_title: e.target.value })}
                    placeholder="Short card heading (defaults to Project Title)"
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    URL Slug
                  </label>
                  <input
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: slugifyTitle(e.target.value) })}
                    placeholder="auto-generated-from-title"
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13px] font-mono outline-none focus:border-[#E26D22]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Category
                  </label>
                  <select
                    value={editing.category_name}
                    onChange={(e) => setEditing({ ...editing, category_name: e.target.value })}
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Project Year
                  </label>
                  <input
                    value={editing.project_year}
                    onChange={(e) => setEditing({ ...editing, project_year: e.target.value })}
                    placeholder="2026"
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Homepage / Portfolio Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={editing.sort_order}
                    onChange={(e) => setEditing({ ...editing, sort_order: e.target.value })}
                    placeholder="1"
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                  Short Description
                </label>
                <textarea
                  rows={3}
                  value={editing.short_description}
                  onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
                  placeholder="Concise summary displayed on portfolio cards and the project overview."
                  className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Technologies (comma separated)
                  </label>
                  <input
                    value={editing.technologiesText}
                    onChange={(e) => setEditing({ ...editing, technologiesText: e.target.value })}
                    placeholder="React, Tailwind CSS, WordPress"
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Live Website / Demo URL
                  </label>
                  <input
                    value={editing.live_url}
                    onChange={(e) => {
                      setEditing({ ...editing, live_url: e.target.value });
                      if (formErrors.live_url) setFormErrors((p) => ({ ...p, live_url: '' }));
                    }}
                    placeholder="https://example.com"
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  />
                  {formErrors.live_url && (
                    <p className="text-[11.5px] text-red-600 mt-1">{formErrors.live_url}</p>
                  )}
                </div>
              </div>

              {/* Project Image Upload + Preview + Alt Text */}
              <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12.5px] font-bold text-[#111111] dark:text-white">
                    Project Image & Alt Text
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] dark:bg-[#E26D22] text-white text-[12px] font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    {uploading ? 'Uploading...' : 'Upload Image'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11.5px] font-semibold text-[#626262] dark:text-[#A1A1AA] mb-1">
                        Image URL
                      </label>
                      <input
                        value={editing.cover_image}
                        onChange={(e) => setEditing({ ...editing, cover_image: e.target.value })}
                        placeholder="/uploads/projects/... or /images/..."
                        className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-white dark:bg-[#18181B] text-[#111111] dark:text-white px-3 py-2 text-[12.5px] font-mono outline-none focus:border-[#E26D22]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11.5px] font-semibold text-[#626262] dark:text-[#A1A1AA] mb-1">
                        Image Alt Text
                      </label>
                      <input
                        value={editing.image_alt}
                        onChange={(e) => setEditing({ ...editing, image_alt: e.target.value })}
                        placeholder="Descriptive alt text for accessibility & SEO"
                        className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-white dark:bg-[#18181B] text-[#111111] dark:text-white px-3 py-2 text-[13px] outline-none focus:border-[#E26D22]"
                      />
                    </div>
                  </div>

                  <div className="aspect-[16/10] rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden flex items-center justify-center">
                    {editing.cover_image ? (
                      <img
                        src={editing.cover_image}
                        alt={editing.image_alt || 'Preview'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[12px] text-[#71717A]">Image preview</span>
                    )}
                  </div>
                </div>
              </div>

              {/* SEO Metadata + Live Search Engine Preview */}
              <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] p-4 space-y-4">
                <div className="text-[13px] font-bold text-[#111111] dark:text-white">
                  SEO Metadata & Search Engine Preview
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[12px] font-bold text-[#111111] dark:text-white">
                        SEO Title
                      </label>
                      <span
                        className={`text-[11px] font-semibold ${
                          seoTitleLen > 60 ? 'text-amber-600' : 'text-[#71717A]'
                        }`}
                      >
                        {seoTitleLen} / 60
                      </span>
                    </div>
                    <input
                      value={editing.seo_title}
                      onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
                      placeholder={editing.title || 'Project SEO Title'}
                      className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2 text-[13px] outline-none focus:border-[#E26D22]"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[12px] font-bold text-[#111111] dark:text-white">
                        SEO Meta Description
                      </label>
                      <span
                        className={`text-[11px] font-semibold ${
                          seoDescLen > 160 ? 'text-amber-600' : 'text-[#71717A]'
                        }`}
                      >
                        {seoDescLen} / 160
                      </span>
                    </div>
                    <textarea
                      rows={2}
                      value={editing.seo_description}
                      onChange={(e) => setEditing({ ...editing, seo_description: e.target.value })}
                      placeholder="Concise summary for Google search snippets..."
                      className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2 text-[13px] outline-none focus:border-[#E26D22]"
                    />
                  </div>
                </div>

                {/* Search Preview */}
                <div className="rounded-lg bg-[#FAF9F6] dark:bg-[#09090B] p-3.5 border border-[#E8E5E0] dark:border-[#27272A]">
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono truncate">
                    https://optimizersglobal.com/projects/{editing.slug || slugifyTitle(editing.title) || 'project-slug'}
                  </div>
                  <div className="text-[15px] font-semibold text-[#1a0dab] dark:text-[#60A5FA] mt-0.5 truncate">
                    {editing.seo_title || editing.title || 'Project Title | Optimizers Global'}
                  </div>
                  <div className="text-[12px] text-[#545454] dark:text-[#A1A1AA] mt-0.5 line-clamp-2">
                    {editing.seo_description || editing.short_description || 'Project meta description preview.'}
                  </div>
                </div>
              </div>

              {/* Status & Visibility */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div>
                  <label className="block text-[12px] font-bold text-[#111111] dark:text-white mb-1.5">
                    Status
                  </label>
                  <select
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                    className="w-full rounded-xl border border-[#D8D4CC] dark:border-[#3F3F46] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#E26D22]"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                <label className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#111111] dark:text-white pt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.show_on_homepage)}
                    onChange={(e) => setEditing({ ...editing, show_on_homepage: e.target.checked })}
                    className="w-4 h-4 accent-[#E26D22]"
                  />
                  Show on Homepage
                </label>

                <label className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#111111] dark:text-white pt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.is_featured)}
                    onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                    className="w-4 h-4 accent-[#E26D22]"
                  />
                  Featured Project
                </label>
              </div>
            </div>

            {/* Sticky Modal Footer */}
            <div className="px-6 py-4 border-t border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2.5 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold text-[#111111] dark:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#27272A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13px] font-bold cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving Project...' : 'Save Project'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
