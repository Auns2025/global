import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Globe,
  Layers,
  Menu as MenuIcon,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { apiRequest } from '../../../utils/api';
import { EmptyState, SkeletonRows } from '../AdminPrimitives';

const SECTION_CATEGORIES = [
  { key: 'all', label: 'All Sections' },
  { key: 'home', label: 'Homepage & Hero' },
  { key: 'about', label: 'About Us' },
  { key: 'contact', label: 'Contact & WhatsApp' },
  { key: 'proof', label: 'Case Studies, Testimonials & FAQs' },
];

export default function CmsManagerView({ initialTab = 'pages', notify }) {
  const [tab, setTab] = useState(initialTab);
  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState([]);
  const [sections, setSections] = useState([]);
  const [services, setServices] = useState([]);
  const [navItems, setNavItems] = useState([]);
  const [sectionFilter, setSectionFilter] = useState('all');

  const [editingPage, setEditingPage] = useState(null);
  const [editingSection, setEditingSection] = useState(null);
  const [editingService, setEditingService] = useState(null);
  const [editingNav, setEditingNav] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [pRes, sRes, srvRes, nRes] = await Promise.all([
        apiRequest('/api/admin/pages'),
        apiRequest('/api/admin/sections'),
        apiRequest('/api/admin/services'),
        apiRequest('/api/admin/navigation'),
      ]);
      setPages(pRes.pages || []);
      setSections(sRes.sections || []);
      setServices(srvRes.services || []);
      setNavItems(nRes.items || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const savePage = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/api/admin/pages', { method: 'POST', body: editingPage });
      notify('Page saved');
      setEditingPage(null);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const deletePage = async (id) => {
    if (!window.confirm('Delete this page?')) return;
    try {
      await apiRequest(`/api/admin/pages/${id}`, { method: 'DELETE' });
      notify('Page deleted');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const saveSection = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let parsedContent = editingSection.content_json;
      if (typeof editingSection.contentText === 'string') {
        try {
          parsedContent = JSON.parse(editingSection.contentText);
        } catch {
          notify('Section content JSON is invalid', 'error');
          setSaving(false);
          return;
        }
      }
      await apiRequest('/api/admin/sections', {
        method: 'POST',
        body: {
          id: editingSection.id,
          page_id: editingSection.page_id || null,
          section_key: editingSection.section_key,
          title: editingSection.title,
          subtitle: editingSection.subtitle,
          content_json: parsedContent,
          is_visible: editingSection.is_visible ? 1 : 0,
          status: editingSection.status || 'published',
          sort_order: Number(editingSection.sort_order || 0),
        },
      });
      notify('Section saved');
      setEditingSection(null);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleSectionVisibility = async (sec) => {
    try {
      await apiRequest('/api/admin/sections', {
        method: 'POST',
        body: {
          ...sec,
          is_visible: sec.is_visible ? 0 : 1,
        },
      });
      notify(`Section ${sec.is_visible ? 'hidden' : 'visible'}`);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const duplicateSection = async (sec) => {
    try {
      await apiRequest('/api/admin/sections', {
        method: 'POST',
        body: {
          page_id: sec.page_id,
          section_key: `${sec.section_key}-copy-${Date.now().toString().slice(-4)}`,
          title: `${sec.title} (Copy)`,
          subtitle: sec.subtitle,
          content_json: sec.content_json,
          is_visible: 0,
          status: 'draft',
          sort_order: (sec.sort_order || 0) + 1,
        },
      });
      notify('Section duplicated as draft');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const deleteSection = async (id) => {
    if (!window.confirm('Delete this section?')) return;
    try {
      await apiRequest(`/api/admin/sections/${id}`, { method: 'DELETE' });
      notify('Section deleted');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const saveService = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/api/admin/services', { method: 'POST', body: editingService });
      notify('Service saved');
      setEditingService(null);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await apiRequest(`/api/admin/services/${id}`, { method: 'DELETE' });
      notify('Service deleted');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const saveNav = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/api/admin/navigation', { method: 'POST', body: editingNav });
      notify('Navigation item saved');
      setEditingNav(null);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const moveNav = async (location, idx, dir) => {
    const list = navItems.filter((n) => n.location === location);
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    const reordered = [...list];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);
    try {
      await apiRequest('/api/admin/navigation/reorder', {
        method: 'POST',
        body: { ids: reordered.map((i) => i.id) },
      });
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const deleteNav = async (id) => {
    if (!window.confirm('Delete this navigation link?')) return;
    try {
      await apiRequest(`/api/admin/navigation/${id}`, { method: 'DELETE' });
      notify('Navigation link deleted');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const filteredSections = sections.filter((sec) => {
    if (sectionFilter === 'all') return true;
    const key = (sec.section_key || '').toLowerCase();
    if (sectionFilter === 'home') return key.includes('hero') || key.includes('home') || key.includes('expertise') || key.includes('process') || key.includes('footprint') || key.includes('portfolio');
    if (sectionFilter === 'about') return key.includes('about') || key.includes('leadership') || key.includes('globe');
    if (sectionFilter === 'contact') return key.includes('contact') || key.includes('whatsapp') || key.includes('cta') || key.includes('consultation');
    if (sectionFilter === 'proof') return key.includes('case') || key.includes('testimonial') || key.includes('faq') || key.includes('client') || key.includes('logo');
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            Website Content Management
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Manage pages, homepage & landing sections, services, and header/footer navigation.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-1">
          {[
            { id: 'pages', label: 'Pages', icon: FileText },
            { id: 'sections', label: 'Sections', icon: Layers },
            { id: 'services', label: 'Services', icon: Globe },
            { id: 'navigation', label: 'Navigation', icon: MenuIcon },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#111111] dark:bg-[#E26D22] text-white'
                    : 'text-[#626262] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <SkeletonRows count={5} />
      ) : tab === 'pages' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setEditingPage({
                  slug: '',
                  title: '',
                  subtitle: '',
                  status: 'draft',
                  content: { summary: '' },
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> New Page
            </button>
          </div>
          {pages.length === 0 ? (
            <EmptyState title="No pages found" description="Create your first CMS page." />
          ) : (
            <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E8E5E0] dark:border-[#27272A] text-[11px] uppercase tracking-wider text-[#626262] dark:text-[#A1A1AA]">
                    <th className="py-3 px-4">Page</th>
                    <th className="py-3 px-4">Slug</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Updated</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6] dark:divide-[#27272A] text-[13px]">
                  {pages.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF9F6] dark:hover:bg-[#27272A]/40">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#111111] dark:text-white">{p.title}</div>
                        <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA] line-clamp-1">
                          {p.subtitle}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-[12px] text-[#626262] dark:text-[#A1A1AA]">
                        /{p.slug === 'home' ? '' : p.slug}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                            p.status === 'published'
                              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                              : 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[12px] text-[#626262] dark:text-[#A1A1AA]">
                        {p.updated_at?.slice(0, 10)}
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => setEditingPage(p)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-medium hover:border-[#E26D22] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deletePage(p.id)}
                          className="inline-flex items-center p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                          title="Delete page"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : tab === 'sections' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {SECTION_CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setSectionFilter(c.key)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border cursor-pointer ${
                    sectionFilter === c.key
                      ? 'bg-[#E26D22] border-[#E26D22] text-white'
                      : 'bg-white dark:bg-[#18181B] border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setEditingSection({
                  section_key: '',
                  title: '',
                  subtitle: '',
                  status: 'published',
                  is_visible: 1,
                  sort_order: sections.length + 1,
                  contentText: JSON.stringify({ headline: '', description: '', ctaLabel: '' }, null, 2),
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> New Section
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSections.map((sec) => (
              <div
                key={sec.id}
                className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#FAF9F6] dark:bg-[#27272A] text-[#E26D22]">
                      {sec.section_key}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${
                          sec.status === 'published'
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {sec.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSectionVisibility(sec)}
                        className="p-1 rounded hover:bg-[#FAF9F6] dark:hover:bg-[#27272A] cursor-pointer"
                        title={sec.is_visible ? 'Hide section' : 'Show section'}
                      >
                        {sec.is_visible ? (
                          <Eye className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5 text-[#71717A]" />
                        )}
                      </button>
                    </div>
                  </div>
                  <h4 className="text-[14px] font-bold text-[#111111] dark:text-white">{sec.title}</h4>
                  {sec.subtitle && (
                    <p className="text-[12px] text-[#626262] dark:text-[#A1A1AA] mt-0.5 line-clamp-2">
                      {sec.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#F0EDE6] dark:border-[#27272A]">
                  <span className="text-[11px] text-[#71717A]">Order #{sec.sort_order}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingSection({
                          ...sec,
                          contentText: JSON.stringify(sec.content_json || {}, null, 2),
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-medium hover:border-[#E26D22] cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateSection(sec)}
                      className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] hover:border-[#E26D22] cursor-pointer"
                      title="Duplicate section"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSection(sec.id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      title="Delete section"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : tab === 'services' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setEditingService({
                  slug: '',
                  title: '',
                  category: 'Web Development',
                  short_description: '',
                  route_path: '/services/',
                  status: 'published',
                  sort_order: services.length + 1,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Service
            </button>
          </div>
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E5E0] dark:border-[#27272A] text-[11px] uppercase tracking-wider text-[#626262] dark:text-[#A1A1AA]">
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Route</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6] dark:divide-[#27272A] text-[13px]">
                {services.map((srv) => (
                  <tr key={srv.id} className="hover:bg-[#FAF9F6] dark:hover:bg-[#27272A]/40">
                    <td className="py-3 px-4 font-semibold text-[#111111] dark:text-white">{srv.title}</td>
                    <td className="py-3 px-4 text-[#626262] dark:text-[#A1A1AA]">{srv.category}</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#626262] dark:text-[#A1A1AA]">
                      {srv.route_path}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                          srv.status === 'published'
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {srv.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => setEditingService(srv)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-medium hover:border-[#E26D22] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteService(srv.id)}
                        className="inline-flex items-center p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setEditingNav({
                  location: 'header',
                  label: '',
                  href: '/',
                  is_visible: 1,
                  open_in_new_tab: 0,
                  sort_order: navItems.length + 1,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Navigation Link
            </button>
          </div>
          {['header', 'footer'].map((loc) => {
            const list = navItems.filter((n) => n.location === loc);
            return (
              <div
                key={loc}
                className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#27272A]/40 font-bold text-[13px] uppercase tracking-wider text-[#111111] dark:text-white">
                  {loc} Navigation
                </div>
                <div className="divide-y divide-[#F0EDE6] dark:divide-[#27272A]">
                  {list.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]"
                    >
                      <div>
                        <span className="font-semibold text-[#111111] dark:text-white">{item.label}</span>
                        <span className="ml-2 font-mono text-[12px] text-[#626262] dark:text-[#A1A1AA]">
                          {item.href}
                        </span>
                        {!item.is_visible && (
                          <span className="ml-2 text-[11px] px-2 py-0.5 rounded bg-zinc-500/10 text-zinc-500">
                            Hidden
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => moveNav(loc, idx, -1)}
                          className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveNav(loc, idx, 1)}
                          className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingNav(item)}
                          className="px-2.5 py-1 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-medium hover:border-[#E26D22] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteNav(item.id)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Page Editor Modal */}
      {editingPage && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={savePage}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] p-6 space-y-4"
          >
            <h3 className="text-[16px] font-bold text-[#111111] dark:text-white">
              {editingPage.id ? 'Edit Page' : 'New Page'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold text-[#111111] dark:text-white mb-1">Title</label>
                <input
                  required
                  value={editingPage.title || ''}
                  onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#111111] dark:text-white mb-1">Page Slug / Link URL</label>
                <input
                  required
                  value={editingPage.link_url || editingPage.slug || ''}
                  onChange={(e) =>
                    setEditingPage({
                      ...editingPage,
                      slug: e.target.value,
                      link_url: e.target.value,
                    })
                  }
                  placeholder="/about-us, #contact, or https://..."
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white px-3 py-2 text-[13px] font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Subtitle</label>
              <input
                value={editingPage.subtitle || ''}
                onChange={(e) => setEditingPage({ ...editingPage, subtitle: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Status</label>
              <select
                value={editingPage.status || 'draft'}
                onChange={(e) => setEditingPage({ ...editingPage, status: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingPage(null)}
                className="px-4 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Section Editor Modal */}
      {editingSection && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveSection}
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-[16px] font-bold text-[#111111] dark:text-white">
              {editingSection.id ? 'Edit Section' : 'New Section'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Section Key</label>
                <input
                  required
                  value={editingSection.section_key || ''}
                  onChange={(e) => setEditingSection({ ...editingSection, section_key: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px] font-mono"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Title</label>
                <input
                  required
                  value={editingSection.title || ''}
                  onChange={(e) => setEditingSection({ ...editingSection, title: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Subtitle</label>
              <input
                value={editingSection.subtitle || ''}
                onChange={(e) => setEditingSection({ ...editingSection, subtitle: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Status</label>
                <select
                  value={editingSection.status || 'published'}
                  onChange={(e) => setEditingSection({ ...editingSection, status: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Sort Order</label>
                <input
                  type="number"
                  value={editingSection.sort_order ?? 0}
                  onChange={(e) => setEditingSection({ ...editingSection, sort_order: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-[13px] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingSection.is_visible)}
                    onChange={(e) => setEditingSection({ ...editingSection, is_visible: e.target.checked ? 1 : 0 })}
                  />
                  Visible on site
                </label>
              </div>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Structured Content (JSON)</label>
              <textarea
                rows={8}
                value={editingSection.contentText || ''}
                onChange={(e) => setEditingSection({ ...editingSection, contentText: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[12px] font-mono"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSection(null)}
                className="px-4 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save Section
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Service Editor Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveService}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] p-6 space-y-4"
          >
            <h3 className="text-[16px] font-bold text-[#111111] dark:text-white">
              {editingService.id ? 'Edit Service' : 'Add Service'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Title</label>
                <input
                  required
                  value={editingService.title || ''}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Slug</label>
                <input
                  required
                  value={editingService.slug || ''}
                  onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Category</label>
                <input
                  value={editingService.category || ''}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Route Path</label>
                <input
                  value={editingService.route_path || ''}
                  onChange={(e) => setEditingService({ ...editingService, route_path: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px] font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Short Description</label>
              <textarea
                rows={3}
                value={editingService.short_description || ''}
                onChange={(e) =>
                  setEditingService({ ...editingService, short_description: e.target.value })
                }
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Navigation Editor Modal */}
      {editingNav && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveNav}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] p-6 space-y-4"
          >
            <h3 className="text-[16px] font-bold text-[#111111] dark:text-white">
              {editingNav.id ? 'Edit Navigation Item' : 'Add Navigation Item'}
            </h3>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Location</label>
              <select
                value={editingNav.location || 'header'}
                onChange={(e) => setEditingNav({ ...editingNav, location: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              >
                <option value="header">Header</option>
                <option value="footer">Footer</option>
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Label</label>
              <input
                required
                value={editingNav.label || ''}
                onChange={(e) => setEditingNav({ ...editingNav, label: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">URL / Href</label>
              <input
                required
                value={editingNav.href || ''}
                onChange={(e) => setEditingNav({ ...editingNav, href: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px] font-mono"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-[13px] font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editingNav.is_visible)}
                onChange={(e) => setEditingNav({ ...editingNav, is_visible: e.target.checked ? 1 : 0 })}
              />
              Visible
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingNav(null)}
                className="px-4 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
