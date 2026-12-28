import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          className={`pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg text-[13px] font-medium ${
            t.type === 'error'
              ? 'bg-[#FEF2F2] dark:bg-[#450A0A] border-[#FECACA] dark:border-[#7F1D1D] text-[#991B1B] dark:text-[#FECACA]'
              : 'bg-white dark:bg-[#18181B] border-[#E8E5E0] dark:border-[#27272A] text-[#111111] dark:text-white'
          }`}
        >
          {t.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#E26D22] shrink-0 mt-0.5" />
          )}
          <span className="flex-1">{t.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            className="text-[#71717A] hover:text-[#111111] dark:hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      ))}
    </div>
  );
}

export function AnimatedCounter({ value, suffix = '' }) {
  const numeric = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.-]/g, ''));
  const isFloat = String(value).includes('.');
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (Number.isNaN(numeric)) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(numeric);
      return;
    }

    let frame;
    const duration = 550;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(numeric * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [numeric]);

  if (Number.isNaN(numeric)) return <span>{value}</span>;
  const formatted = isFloat ? display.toFixed(2) : Math.round(display).toLocaleString();
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function StatCard({ label, value, suffix = '', sub, icon: Icon, accent = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4 sm:p-5 transition-colors hover:border-[#E26D22]/40 dark:hover:border-[#E26D22]/40"
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[12px] font-semibold text-[#626262] dark:text-[#A1A1AA]">{label}</span>
        {Icon && (
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              accent
                ? 'bg-[#E26D22]/10 text-[#E26D22]'
                : 'bg-[#FAF9F6] dark:bg-[#27272A] text-[#626262] dark:text-[#A1A1AA]'
            }`}
          >
            <Icon className="w-4 h-4" />
          </span>
        )}
      </div>
      <div className="text-[24px] sm:text-[26px] font-extrabold tracking-tight text-[#111111] dark:text-white tabular-nums">
        <AnimatedCounter value={value} suffix={suffix} />
      </div>
      {sub && <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA] mt-1">{sub}</div>}
    </motion.div>
  );
}

export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] px-3.5 py-2.5 shadow-xl text-[12px]">
      {label && <div className="font-bold text-[#111111] dark:text-white mb-1">{label}</div>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-[#626262] dark:text-[#A1A1AA]">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color || '#E26D22' }}
              />
              {entry.name}
            </span>
            <span className="font-bold text-[#111111] dark:text-white tabular-nums">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonRows({ count = 4 }) {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-12 rounded-xl bg-[#EFECE6] dark:bg-[#27272A]" />
      ))}
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#D8D4CC] dark:border-[#3F3F46] p-10 text-center bg-[#FAF9F6] dark:bg-[#18181B]/60">
      <h3 className="text-[15px] font-bold text-[#111111] dark:text-white mb-1">{title}</h3>
      <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA] max-w-md mx-auto mb-4">
        {description}
      </p>
      {action}
    </div>
  );
}

const COUNTRY_MARKERS = [
  { code: 'US', name: 'United States', x: 145, y: 118 },
  { code: 'CA', name: 'Canada', x: 140, y: 82 },
  { code: 'GB', name: 'United Kingdom', x: 286, y: 92 },
  { code: 'DE', name: 'Germany', x: 312, y: 98 },
  { code: 'AE', name: 'United Arab Emirates', x: 382, y: 142 },
  { code: 'SA', name: 'Saudi Arabia', x: 368, y: 148 },
  { code: 'PK', name: 'Pakistan', x: 410, y: 138 },
  { code: 'IN', name: 'India', x: 432, y: 152 },
  { code: 'SG', name: 'Singapore', x: 472, y: 185 },
  { code: 'AU', name: 'Australia', x: 515, y: 235 },
];

export function CountryFlag({ code }) {
  if (!code || code === 'XX') return <span className="text-[13px]">🌐</span>;
  const pts = code
    .toUpperCase()
    .slice(0, 2)
    .split('')
    .map((c) => 127397 + c.charCodeAt(0));
  return <span className="text-[14px] leading-none">{String.fromCodePoint(...pts)}</span>;
}

export function InteractiveWorldMap({ countries = [] }) {
  const [hovered, setHovered] = useState(null);
  const byCode = new Map();
  countries.forEach((c) => {
    const k = (c.country_code || 'XX').toUpperCase();
    byCode.set(k, (byCode.get(k) || 0) + Number(c.count || c.visitors || 0));
  });

  return (
    <div className="relative w-full rounded-xl bg-[#FAF9F6] dark:bg-[#09090B] border border-[#E8E5E0] dark:border-[#27272A] p-4 overflow-hidden">
      <svg viewBox="0 0 620 290" className="w-full h-auto max-h-[280px]" aria-label="Global traffic and leads map">
        <g fill="currentColor" className="text-[#E4E0D8] dark:text-[#27272A]">
          <path d="M55,60 Q110,45 170,65 Q195,95 165,135 Q135,165 115,155 Q75,130 55,60 Z" />
          <path d="M165,170 Q205,165 215,210 Q195,260 170,275 Q150,235 165,170 Z" />
          <path d="M270,65 Q325,55 345,95 Q320,115 275,110 Z" />
          <path d="M275,122 Q335,120 355,165 Q340,225 305,245 Q275,205 275,122 Z" />
          <path d="M350,65 Q460,48 535,95 Q525,165 460,180 Q400,175 355,140 Z" />
          <path d="M475,205 Q540,195 555,240 Q525,268 480,250 Z" />
        </g>

        {COUNTRY_MARKERS.map((m) => {
          const val = byCode.get(m.code) || 0;
          const active = val > 0;
          return (
            <g
              key={m.code}
              className="cursor-pointer"
              onMouseEnter={() => setHovered({ ...m, val })}
              onMouseLeave={() => setHovered(null)}
            >
              {active && (
                <circle cx={m.x} cy={m.y} r="13" fill="#E26D22" opacity="0.2">
                  <animate attributeName="r" values="8;16;8" dur="2.4s" repeatCount="indefinite" />
                </circle>
              )}
              <circle
                cx={m.x}
                cy={m.y}
                r={active ? 6 : 4}
                fill={active ? '#E26D22' : '#94A3B8'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div className="absolute top-3 right-3 rounded-lg bg-[#111111] text-white px-3 py-1.5 text-[12px] shadow-lg pointer-events-none">
          <span className="font-semibold">{hovered.name}:</span> {hovered.val}
        </div>
      )}
    </div>
  );
}
