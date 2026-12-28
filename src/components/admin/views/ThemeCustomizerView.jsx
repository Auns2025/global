import React, { useEffect, useState } from 'react';
import { Monitor, RotateCcw, Save, Smartphone, Tablet, UploadCloud } from 'lucide-react';
import { apiRequest } from '../../../utils/api';
import { applyThemeCssVariables } from '../../../hooks/useSiteTheme';
import { SkeletonRows } from '../AdminPrimitives';

const FONT_OPTIONS = ['Montserrat', 'Inter', 'Plus Jakarta Sans', 'DM Sans', 'Poppins'];

export default function ThemeCustomizerView({ notify }) {
  const [theme, setTheme] = useState(null);
  const [revisions, setRevisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState('desktop');

  const loadTheme = async () => {
    setLoading(true);
    try {
      const res = await apiRequest('/api/admin/theme');
      setTheme(res.draft || res.published);
      setRevisions(res.revisions || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTheme();
  }, []);

  const updateField = (key, value) => {
    setTheme((prev) => ({ ...prev, [key]: value }));
  };

  const updateVisibility = (sectionKey, checked) => {
    setTheme((prev) => ({
      ...prev,
      sectionVisibility: {
        ...(prev.sectionVisibility || {}),
        [sectionKey]: checked,
      },
    }));
  };

  const saveDraft = async () => {
    setSaving(true);
    try {
      const res = await apiRequest('/api/admin/theme/draft', { method: 'POST', body: theme });
      setTheme(res.theme);
      notify('Theme draft saved');
      loadTheme();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const publishTheme = async () => {
    setSaving(true);
    try {
      const res = await apiRequest('/api/admin/theme/publish', { method: 'POST', body: theme });
      setTheme(res.theme);
      window.dispatchEvent(new CustomEvent('og:theme-updated'));
      notify('Theme published to live website');
      loadTheme();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const resetDefault = async () => {
    if (!window.confirm('Reset theme to default Optimizers Global tokens?')) return;
    setSaving(true);
    try {
      const res = await apiRequest('/api/admin/theme/reset', { method: 'POST' });
      setTheme(res.theme);
      window.dispatchEvent(new CustomEvent('og:theme-updated'));
      notify('Theme reset to default');
      loadTheme();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const restoreRevision = async (id) => {
    setSaving(true);
    try {
      const res = await apiRequest(`/api/admin/theme/restore/${id}`, { method: 'POST' });
      setTheme(res.theme);
      notify('Previous theme version restored to draft');
      loadTheme();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !theme) return <SkeletonRows count={6} />;

  const previewWidth =
    previewMode === 'mobile' ? 'max-w-[375px]' : previewMode === 'tablet' ? 'max-w-[768px]' : 'w-full';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            Global Website Theme Customizer
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Customize brand colors, typography, spacing, logo, and section visibility with live preview.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={resetDefault}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[12.5px] font-semibold hover:border-[#E26D22] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Default
          </button>
          <button
            type="button"
            onClick={saveDraft}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#111111] dark:border-white text-[12.5px] font-semibold cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          <button
            type="button"
            onClick={publishTheme}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            <UploadCloud className="w-3.5 h-3.5" /> Publish Theme
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="xl:col-span-5 space-y-5">
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-4">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white">Brand Colors</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                ['primaryColor', 'Primary Color'],
                ['secondaryColor', 'Secondary Color'],
                ['accentColor', 'Accent Color'],
                ['backgroundColor', 'Background Color'],
                ['cardBackground', 'Card Background'],
                ['headingColor', 'Heading Color'],
                ['paragraphColor', 'Paragraph Color'],
                ['buttonColor', 'Button Color'],
                ['borderColor', 'Border Color'],
              ].map(([key, label]) => (
                <label key={key} className="block">
                  <span className="text-[11.5px] font-semibold text-[#626262] dark:text-[#A1A1AA]">
                    {label}
                  </span>
                  <div className="mt-1 flex items-center gap-2 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] px-2.5 py-1.5 bg-[#FAF9F6] dark:bg-[#09090B]">
                    <input
                      type="color"
                      value={theme[key] || '#E26D22'}
                      onChange={(e) => updateField(key, e.target.value)}
                      className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
                    />
                    <input
                      type="text"
                      value={theme[key] || ''}
                      onChange={(e) => updateField(key, e.target.value)}
                      className="w-full bg-transparent text-[12px] font-mono outline-none"
                    />
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-4">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white">
              Typography & Layout
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Heading Font</label>
                <select
                  value={theme.heading_font || 'Montserrat'}
                  onChange={(e) => updateField('heading_font', e.target.value)}
                  className="w-full rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-2 text-[12.5px]"
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Body Font</label>
                <select
                  value={theme.body_font || 'Montserrat'}
                  onChange={(e) => updateField('body_font', e.target.value)}
                  className="w-full rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-2 text-[12.5px]"
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">
                  H1 Size ({theme.h1_size_px}px)
                </label>
                <input
                  type="range"
                  min={40}
                  max={96}
                  value={theme.h1_size_px || 68}
                  onChange={(e) => updateField('h1_size_px', Number(e.target.value))}
                  className="w-full accent-[#E26D22]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">
                  Body Size ({theme.body_size_px}px)
                </label>
                <input
                  type="range"
                  min={14}
                  max={20}
                  value={theme.body_size_px || 16}
                  onChange={(e) => updateField('body_size_px', Number(e.target.value))}
                  className="w-full accent-[#E26D22]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Button Style</label>
                <select
                  value={theme.button_style || 'pill'}
                  onChange={(e) => updateField('button_style', e.target.value)}
                  className="w-full rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-2 text-[12.5px]"
                >
                  <option value="pill">Pill</option>
                  <option value="rounded">Rounded</option>
                  <option value="square">Editorial Square</option>
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">
                  Border Radius ({theme.border_radius_px}px)
                </label>
                <input
                  type="range"
                  min={0}
                  max={32}
                  value={theme.border_radius_px ?? 16}
                  onChange={(e) => updateField('border_radius_px', Number(e.target.value))}
                  className="w-full accent-[#E26D22]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">
                  Section Spacing ({theme.section_spacing_px}px)
                </label>
                <input
                  type="range"
                  min={48}
                  max={144}
                  step={4}
                  value={theme.section_spacing_px ?? 96}
                  onChange={(e) => updateField('section_spacing_px', Number(e.target.value))}
                  className="w-full accent-[#E26D22]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Animation Intensity</label>
                <select
                  value={theme.animation_intensity || 'normal'}
                  onChange={(e) => updateField('animation_intensity', e.target.value)}
                  className="w-full rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-2 text-[12.5px]"
                >
                  <option value="normal">Normal (GSAP + Lenis)</option>
                  <option value="subtle">Subtle</option>
                  <option value="reduced">Reduced</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-3">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white">
              Brand Assets & Visibility
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Logo URL</label>
                <input
                  value={theme.logoUrl || ''}
                  onChange={(e) => updateField('logoUrl', e.target.value)}
                  className="w-full rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-1.5 text-[12.5px]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold mb-1">Favicon URL</label>
                <input
                  value={theme.faviconUrl || ''}
                  onChange={(e) => updateField('faviconUrl', e.target.value)}
                  className="w-full rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-1.5 text-[12.5px]"
                />
              </div>
            </div>
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(theme.sectionVisibility || {}).map(([key, val]) => (
                <label key={key} className="inline-flex items-center gap-2 text-[12px] capitalize cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(val)}
                    onChange={(e) => updateVisibility(key, e.target.checked)}
                  />
                  {key}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Live Preview + Revisions */}
        <div className="xl:col-span-7 space-y-5">
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="text-[14px] font-bold text-[#111111] dark:text-white">
                Live Theme Preview
              </h3>
              <div className="inline-flex rounded-lg border border-[#E8E5E0] dark:border-[#27272A] p-0.5">
                {[
                  { id: 'desktop', icon: Monitor },
                  { id: 'tablet', icon: Tablet },
                  { id: 'mobile', icon: Smartphone },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPreviewMode(m.id)}
                      className={`p-1.5 rounded-md cursor-pointer ${
                        previewMode === m.id
                          ? 'bg-[#111111] dark:bg-[#E26D22] text-white'
                          : 'text-[#626262]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#EFECE6] dark:bg-[#09090B] rounded-xl p-4 overflow-x-auto">
              <div
                className={`mx-auto transition-all duration-300 border border-[#E8E5E0] shadow-sm overflow-hidden ${previewWidth}`}
                style={{
                  backgroundColor: theme.backgroundColor || '#FAF9F6',
                  fontFamily: theme.bodyFont || 'Montserrat',
                  borderRadius: theme.cardRadius || '16px',
                }}
              >
                <div className="px-5 py-3 border-b border-black/10 flex items-center justify-between bg-white/80">
                  <span className="font-extrabold text-[13px]" style={{ color: theme.headingColor || '#111111' }}>
                    OPTIMIZERS GLOBAL
                  </span>
                  <span
                    className="px-3 py-1 text-[11px] font-semibold text-white"
                    style={{
                      backgroundColor: theme.primaryColor || '#E26D22',
                      borderRadius: theme.buttonRadius || '9999px',
                    }}
                  >
                    Free Consultation
                  </span>
                </div>
                <div className="p-6 space-y-4">
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                    style={{
                      color: theme.primaryColor || '#E26D22',
                      backgroundColor: `${theme.primaryColor || '#E26D22'}18`,
                    }}
                  >
                    International Growth Agency
                  </span>
                  <h4
                    style={{
                      color: theme.headingColor || '#111111',
                      fontFamily: theme.headingFont || 'Montserrat',
                      fontSize: previewMode === 'mobile' ? '26px' : '34px',
                      lineHeight: 1.1,
                      fontWeight: 800,
                    }}
                  >
                    Digital Growth Built for{' '}
                    <span style={{ color: theme.primaryColor || '#E26D22' }}>Ambitious Brands.</span>
                  </h4>
                  <p
                    style={{
                      color: theme.paragraphColor || '#555555',
                      fontSize: theme.baseFontSize || '16px',
                    }}
                  >
                    Strategy, performance marketing, SEO, and custom web development aligned for measurable growth.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <span
                      className="px-4 py-2 text-[12px] font-semibold text-white"
                      style={{
                        backgroundColor: theme.primaryColor || '#E26D22',
                        borderRadius: theme.buttonRadius || '9999px',
                      }}
                    >
                      Start a Project
                    </span>
                    <span
                      className="px-4 py-2 text-[12px] font-semibold border"
                      style={{
                        color: theme.headingColor || '#111111',
                        borderColor: theme.secondaryColor || '#3DADEC',
                        borderRadius: theme.buttonRadius || '9999px',
                      }}
                    >
                      Explore Services
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-3">
              Theme Version History
            </h3>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {revisions.map((rev) => (
                <div
                  key={rev.id}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-[#FAF9F6] dark:bg-[#27272A]/40 text-[12.5px]"
                >
                  <div>
                    <span className="font-semibold text-[#111111] dark:text-white capitalize">
                      {rev.status}
                    </span>
                    <span className="ml-2 text-[#626262] dark:text-[#A1A1AA]">
                      {rev.created_at}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => restoreRevision(rev.id)}
                    className="px-2.5 py-1 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[11.5px] font-semibold hover:border-[#E26D22] cursor-pointer"
                  >
                    Restore
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
