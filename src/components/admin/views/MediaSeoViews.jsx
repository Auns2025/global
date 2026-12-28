import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Save,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { apiRequest } from '../../../utils/api';
import { EmptyState, SkeletonRows } from '../AdminPrimitives';

export function MediaLibraryView({ notify }) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [folder, setFolder] = useState('all');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [editingAlt, setEditingAlt] = useState(null);

  const loadFiles = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (folder !== 'all') qs.set('folder', folder);
      if (search.trim()) qs.set('search', search.trim());
      const res = await apiRequest(`/api/admin/media?${qs.toString()}`);
      setFiles(res.files || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, [folder]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder === 'all' ? 'general' : folder);
      fd.append('alt_text', file.name.replace(/\.[^/.]+$/, ''));
      await apiRequest('/api/admin/media/upload', {
        method: 'POST',
        body: fd,
        isFormData: true,
      });
      notify('File uploaded to Media Library');
      loadFiles();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const copyUrl = (item) => {
    navigator.clipboard?.writeText(item.url);
    setCopiedId(item.id);
    notify('URL copied to clipboard');
    setTimeout(() => setCopiedId(null), 1800);
  };

  const saveAlt = async (e) => {
    e.preventDefault();
    try {
      await apiRequest(`/api/admin/media/${editingAlt.id}`, {
        method: 'PUT',
        body: { alt_text: editingAlt.alt_text, folder: editingAlt.folder },
      });
      notify('Media metadata updated');
      setEditingAlt(null);
      loadFiles();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const deleteFile = async (id) => {
    if (!window.confirm('Delete this media file permanently?')) return;
    try {
      await apiRequest(`/api/admin/media/${id}`, { method: 'DELETE' });
      notify('File deleted');
      loadFiles();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            Media Library
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Securely upload WebP, PNG, JPEG, and sanitized SVG assets for pages and portfolio projects.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13px] font-semibold cursor-pointer">
          <Upload className="w-4 h-4" />
          {uploading ? 'Uploading...' : 'Upload Asset'}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1.5">
          {['all', 'general', 'projects', 'branding', 'team'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFolder(f)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold capitalize border cursor-pointer ${
                folder === f
                  ? 'bg-[#111111] dark:bg-[#E26D22] border-transparent text-white'
                  : 'bg-white dark:bg-[#18181B] border-[#E8E5E0] dark:border-[#27272A] text-[#626262] dark:text-[#A1A1AA]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadFiles();
          }}
          className="relative flex-1 min-w-[200px] max-w-xs"
        >
          <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename or alt text..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[12.5px]"
          />
        </form>
      </div>

      {loading ? (
        <SkeletonRows count={4} />
      ) : files.length === 0 ? (
        <EmptyState
          title="No uploaded media yet"
          description="Upload images here to reuse their URLs across portfolio projects and CMS sections."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {files.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#FAF9F6] dark:bg-[#09090B] flex items-center justify-center overflow-hidden">
                {item.mime_type?.startsWith('image/') ? (
                  <img
                    src={item.url}
                    alt={item.alt_text || item.original_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-[#71717A]" />
                )}
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="text-[12.5px] font-bold text-[#111111] dark:text-white truncate">
                    {item.original_name}
                  </div>
                  <div className="text-[11px] text-[#626262] dark:text-[#A1A1AA]">
                    {item.folder} · {(item.size_bytes / 1024).toFixed(1)} KB
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#F0EDE6] dark:border-[#27272A]">
                  <button
                    type="button"
                    onClick={() => copyUrl(item)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#E26D22] cursor-pointer"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === item.id ? 'Copied' : 'Copy URL'}
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditingAlt(item)}
                      className="text-[11.5px] font-medium text-[#626262] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                    >
                      Alt
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteFile(item.id)}
                      className="p-1 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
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

      {editingAlt && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveAlt}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] p-6 space-y-4"
          >
            <h3 className="text-[15px] font-bold">Edit Media Metadata</h3>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Alt Text</label>
              <input
                value={editingAlt.alt_text || ''}
                onChange={(e) => setEditingAlt({ ...editingAlt, alt_text: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Folder</label>
              <input
                value={editingAlt.folder || 'general'}
                onChange={(e) => setEditingAlt({ ...editingAlt, folder: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingAlt(null)}
                className="px-4 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export function SeoManagerView({ notify }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadSeo = async () => {
    setLoading(true);
    try {
      const res = await apiRequest('/api/admin/seo');
      setRecords(res.records || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSeo();
  }, []);

  const saveSeo = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/api/admin/seo', { method: 'POST', body: editing });
      notify('SEO metadata saved');
      setEditing(null);
      loadSeo();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            SEO & Schema Manager
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Control meta titles, descriptions, Open Graph tags, canonical URLs, robots directives, and JSON-LD.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/api/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[12.5px] font-semibold hover:border-[#E26D22]"
          >
            sitemap.xml <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="/api/robots.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[12.5px] font-semibold hover:border-[#E26D22]"
          >
            robots.txt <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() =>
              setEditing({
                entity_type: 'page',
                entity_key: '',
                meta_title: '',
                meta_description: '',
                og_title: '',
                og_description: '',
                canonical_url: '',
                robots_meta: 'index, follow',
                schema_json: '',
              })
            }
            className="px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Add SEO Entry
          </button>
        </div>
      </div>

      {loading ? (
        <SkeletonRows count={5} />
      ) : (
        <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8E5E0] dark:border-[#27272A] text-[11px] uppercase tracking-wider text-[#626262] dark:text-[#A1A1AA]">
                <th className="py-3 px-4">Route / Key</th>
                <th className="py-3 px-4">Meta Title</th>
                <th className="py-3 px-4">Robots</th>
                <th className="py-3 px-4 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE6] dark:divide-[#27272A] text-[13px]">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#FAF9F6] dark:hover:bg-[#27272A]/40">
                  <td className="py-3 px-4">
                    <span className="font-mono text-[12px] font-semibold text-[#E26D22]">
                      {rec.entity_key}
                    </span>
                    <span className="ml-2 text-[11px] text-[#71717A]">({rec.entity_type})</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-[#111111] dark:text-white">{rec.meta_title}</div>
                    <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA] line-clamp-1">
                      {rec.meta_description}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-[11.5px]">{rec.robots_meta}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setEditing(rec)}
                      className="px-3 py-1 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-semibold hover:border-[#E26D22] cursor-pointer"
                    >
                      Configure
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveSeo}
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-[16px] font-bold">Configure SEO Metadata</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Entity Type</label>
                <select
                  value={editing.entity_type || 'page'}
                  onChange={(e) => setEditing({ ...editing, entity_type: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                >
                  <option value="page">Page</option>
                  <option value="project">Project</option>
                  <option value="service">Service</option>
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Route / Slug Key</label>
                <input
                  required
                  value={editing.entity_key || ''}
                  onChange={(e) => setEditing({ ...editing, entity_key: e.target.value })}
                  placeholder="/projects"
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px] font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Meta Title</label>
              <input
                value={editing.meta_title || ''}
                onChange={(e) => setEditing({ ...editing, meta_title: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Meta Description</label>
              <textarea
                rows={3}
                value={editing.meta_description || ''}
                onChange={(e) => setEditing({ ...editing, meta_description: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Canonical URL</label>
                <input
                  value={editing.canonical_url || ''}
                  onChange={(e) => setEditing({ ...editing, canonical_url: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Robots Meta</label>
                <select
                  value={editing.robots_meta || 'index, follow'}
                  onChange={(e) => setEditing({ ...editing, robots_meta: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                >
                  <option value="index, follow">index, follow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                  <option value="noindex, follow">noindex, follow</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">JSON-LD Structured Data (optional)</label>
              <textarea
                rows={4}
                value={editing.schema_json || ''}
                onChange={(e) => setEditing({ ...editing, schema_json: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[12px] font-mono"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save SEO
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
