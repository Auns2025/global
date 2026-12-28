import React, { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  Briefcase,
  CheckCircle2,
  Clock,
  Eye,
  Globe,
  Search,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';
import { apiRequest } from '../../../utils/api';
import {
  ChartTooltip,
  CountryFlag,
  EmptyState,
  InteractiveWorldMap,
  SkeletonRows,
  StatCard,
} from '../AdminPrimitives';

const PIE_COLORS = ['#E26D22', '#3DADEC', '#10B981', '#8B5CF6', '#F59E0B', '#64748B'];

export default function DashboardOverviewView({ activeTab, onNavigate, notify }) {
  const [range, setRange] = useState('monthly');
  const [countrySearch, setCountrySearch] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    apiRequest(`/api/admin/dashboard?range=${range}`)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [range, notify]);

  const stats = data?.stats || {};

  const mergedCountries = useMemo(() => {
    if (!data) return [];
    const map = new Map();
    (data.visitorsByCountry || []).forEach((v) => {
      const key = `${v.country || 'Unknown'}|${v.country_code || 'XX'}`;
      map.set(key, {
        country: v.country || 'Unknown',
        country_code: v.country_code || 'XX',
        visitors: Number(v.visitors || 0),
        pageviews: Number(v.pageviews || 0),
        leads: 0,
      });
    });
    (data.leadsByCountry || []).forEach((l) => {
      const key = `${l.country || 'Unknown'}|${l.country_code || 'XX'}`;
      const existing = map.get(key) || {
        country: l.country || 'Unknown',
        country_code: l.country_code || 'XX',
        visitors: 0,
        pageviews: 0,
        leads: 0,
      };
      existing.leads += Number(l.count || 0);
      map.set(key, existing);
    });
    const list = Array.from(map.values()).sort(
      (a, b) => b.visitors + b.leads - (a.visitors + a.leads)
    );
    const q = countrySearch.trim().toLowerCase();
    return q
      ? list.filter(
          (c) =>
            c.country.toLowerCase().includes(q) || c.country_code.toLowerCase().includes(q)
        )
      : list;
  }, [data, countrySearch]);

  if (loading && !data) {
    return <SkeletonRows count={6} />;
  }

  const RangeSelector = (
    <div className="inline-flex rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-1">
      {['daily', 'weekly', 'monthly', 'yearly'].map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => setRange(r)}
          className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
            range === r
              ? 'bg-[#111111] dark:bg-[#E26D22] text-white'
              : 'text-[#626262] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white'
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  );

  // =========================================================================
  // TAB 2: WEBSITE ANALYTICS (Traffic, Visitors, Pageviews, Sources, Devices)
  // =========================================================================
  if (activeTab === 'analytics') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
              Website Traffic & Analytics
            </h2>
            <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
              Database-driven visitor sessions, pageviews, acquisition channels, and device telemetry.
            </p>
          </div>
          {RangeSelector}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard label="Total Visitors" value={stats.totalVisitors ?? 0} icon={Globe} accent index={0} />
          <StatCard label="Today's Visitors" value={stats.todayVisitors ?? 0} icon={Eye} index={1} />
          <StatCard label="Monthly Visitors" value={stats.monthlyVisitors ?? 0} icon={Users} index={2} />
          <StatCard label="Unique Visitors" value={stats.uniqueVisitors ?? 0} sub={`In ${range} range`} icon={Activity} index={3} />
          <StatCard label="Page Views" value={stats.totalPageViews ?? 0} sub={`In ${range} range`} icon={TrendingUp} index={4} />
        </div>

        <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
          <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">
            Website Traffic & Pageviews
          </h3>
          {(data?.trafficTrend || []).length === 0 ? (
            <EmptyState
              title="No traffic recorded in this period"
              description="Public page visits are tracked automatically as visitors browse the site."
            />
          ) : (
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.trafficTrend}>
                  <defs>
                    <linearGradient id="ogPageviews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3DADEC" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#3DADEC" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="ogVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E26D22" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#E26D22" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E5E0" opacity={0.35} />
                  <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#71717A' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#71717A' }} allowDecimals={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="pageviews" name="Pageviews" stroke="#3DADEC" strokeWidth={2} fill="url(#ogPageviews)" />
                  <Area type="monotone" dataKey="visitors" name="Visitors" stroke="#E26D22" strokeWidth={2} fill="url(#ogVisitors)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">Traffic Sources</h3>
            {(data?.sources || []).length === 0 ? (
              <p className="text-[13px] text-[#71717A]">No acquisition data yet.</p>
            ) : (
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.sources} dataKey="count" nameKey="source" innerRadius={52} outerRadius={80} paddingAngle={3}>
                      {data.sources.map((_, idx) => (
                        <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
            <div className="mt-2 space-y-1.5 text-[12px]">
              {(data?.sources || []).map((s, idx) => (
                <div key={s.source} className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#626262] dark:text-[#A1A1AA]">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }} />
                    {s.source}
                  </span>
                  <span className="font-bold text-[#111111] dark:text-white">{s.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">Device Breakdown</h3>
            {(data?.devices || []).length === 0 ? (
              <p className="text-[13px] text-[#71717A]">No device data yet.</p>
            ) : (
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.devices} dataKey="count" nameKey="device" innerRadius={52} outerRadius={80} paddingAngle={3}>
                      {data.devices.map((_, idx) => (
                        <Cell key={idx} fill={PIE_COLORS[(idx + 1) % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
            <div className="mt-2 space-y-1.5 text-[12px]">
              {(data?.devices || []).map((d, idx) => (
                <div key={d.device} className="flex items-center justify-between capitalize">
                  <span className="flex items-center gap-2 text-[#626262] dark:text-[#A1A1AA]">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[(idx + 1) % PIE_COLORS.length] }} />
                    {d.device}
                  </span>
                  <span className="font-bold text-[#111111] dark:text-white">{d.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">Most Visited Pages</h3>
            {(data?.mostVisitedPages || []).length === 0 ? (
              <p className="text-[13px] text-[#71717A]">No pageviews recorded yet.</p>
            ) : (
              <div className="space-y-2.5">
                {data.mostVisitedPages.map((p) => (
                  <div
                    key={p.path}
                    className="flex items-center justify-between gap-2 text-[12.5px] py-1.5 border-b border-[#F0EDE6] dark:border-[#27272A] last:border-0"
                  >
                    <span className="font-mono text-[#111111] dark:text-white truncate">{p.path}</span>
                    <span className="text-[#626262] dark:text-[#A1A1AA] shrink-0 font-semibold">
                      {p.pageviews} views
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TAB 3: WORLD TRAFFIC MAP (Geographic Analytics Only — No General Stat Cards)
  // =========================================================================
  if (activeTab === 'world-map') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
              World Traffic & Geographic Intelligence
            </h2>
            <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
              IP-based visitor distribution alongside country-segmented leads.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                placeholder="Filter country..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[12.5px] text-[#111111] dark:text-white outline-none focus:border-[#E26D22]"
              />
            </div>
            {RangeSelector}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-3">
              Interactive World Map
            </h3>
            <InteractiveWorldMap countries={mergedCountries} />
          </div>

          <div className="xl:col-span-5 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-3">
              Geographic Distribution Chart
            </h3>
            {mergedCountries.length === 0 ? (
              <EmptyState title="No country data yet" description="Country traffic appears here once visitors browse public pages." />
            ) : (
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mergedCountries.slice(0, 7)} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E5E0" opacity={0.35} />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#71717A' }} allowDecimals={false} />
                    <YAxis dataKey="country" type="category" width={110} tick={{ fontSize: 11, fill: '#71717A' }} />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="visitors" name="Visitors" fill="#3DADEC" radius={[0, 6, 6, 0]} />
                    <Bar dataKey="leads" name="Leads" fill="#E26D22" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-3">
              Top-Performing Countries (Visitors & IP Leads)
            </h3>
            {mergedCountries.length === 0 ? (
              <p className="text-[13px] text-[#71717A]">No country records match your filter.</p>
            ) : (
              <div className="divide-y divide-[#F0EDE6] dark:divide-[#27272A]">
                {mergedCountries.map((c) => (
                  <div key={`${c.country}-${c.country_code}`} className="py-2.5 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2.5 font-semibold text-[#111111] dark:text-white">
                      <CountryFlag code={c.country_code} />
                      {c.country}
                    </span>
                    <div className="flex items-center gap-4 text-[12px]">
                      <span className="text-[#3DADEC] font-bold">{c.visitors} visitors</span>
                      <span className="text-[#E26D22] font-bold">{c.leads} leads</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-3">
              Leads by Phone Country
            </h3>
            {(data?.leadsByPhoneCountry || []).length === 0 ? (
              <p className="text-[13px] text-[#71717A]">No phone-detected lead countries yet.</p>
            ) : (
              <div className="divide-y divide-[#F0EDE6] dark:divide-[#27272A]">
                {data.leadsByPhoneCountry.map((c) => (
                  <div key={`${c.country}-${c.country_code}`} className="py-2.5 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2.5 font-semibold text-[#111111] dark:text-white">
                      <CountryFlag code={c.country_code} />
                      {c.country}
                    </span>
                    <span className="font-bold text-[#111111] dark:text-white">{c.count} leads</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TAB 1: DASHBOARD OVERVIEW (CRM Leads & Projects Focus)
  // =========================================================================
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            Executive Overview
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Real-time lead pipeline health, project publishing, and studio activity.
          </p>
        </div>
        {RangeSelector}
      </div>

      {/* Strictly 6 Overview KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Leads" value={stats.totalLeads ?? 0} icon={Users} accent index={0} />
        <StatCard label="New Leads" value={stats.newLeads ?? 0} icon={UserPlus} index={1} />
        <StatCard label="Converted Leads" value={stats.convertedLeads ?? 0} icon={CheckCircle2} index={2} />
        <StatCard label="Pending Leads" value={stats.pendingLeads ?? 0} icon={Clock} index={3} />
        <StatCard label="Published Projects" value={stats.publishedProjects ?? 0} icon={Briefcase} index={4} />
        <StatCard label="Conversion Rate" value={stats.conversionRate ?? 0} suffix="%" icon={TrendingUp} index={5} />
      </div>

      {/* Lead Growth + Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
          <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">
            Lead Growth Trend
          </h3>
          {(data?.leadTrend || []).length === 0 ? (
            <EmptyState title="No leads in selected period" description="Submitted consultation and contact inquiries will chart here." />
          ) : (
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.leadTrend}>
                  <defs>
                    <linearGradient id="ogLeadGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E26D22" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#E26D22" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E5E0" opacity={0.35} />
                  <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#71717A' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#71717A' }} allowDecimals={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="leads" name="Leads" stroke="#E26D22" strokeWidth={2.5} fill="url(#ogLeadGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="min-w-0 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 overflow-hidden">
          <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">
            Lead Conversion Funnel
          </h3>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.funnel || []} margin={{ top: 8, right: 16, left: -12, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E5E0" opacity={0.35} />
                <XAxis dataKey="stage" tick={{ fontSize: 10, fill: '#71717A' }} interval={0} />
                <YAxis tick={{ fontSize: 11, fill: '#71717A' }} allowDecimals={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="count" name="Leads" fill="#3DADEC" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Leads + Top Requested Services */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white">Recent Leads</h3>
            <button
              type="button"
              onClick={() => onNavigate('leads')}
              className="text-[12px] font-semibold text-[#E26D22] hover:underline cursor-pointer"
            >
              Open CRM Pipeline
            </button>
          </div>
          {(data?.recentLeads || []).length === 0 ? (
            <p className="text-[13px] text-[#71717A]">No leads submitted yet.</p>
          ) : (
            <div className="divide-y divide-[#F0EDE6] dark:divide-[#27272A]">
              {data.recentLeads.map((l) => (
                <div key={l.id} className="py-2.5 flex items-center justify-between gap-3 text-[13px]">
                  <div className="min-w-0">
                    <div className="font-semibold text-[#111111] dark:text-white truncate">{l.full_name}</div>
                    <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA] truncate">
                      {l.requested_service}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <CountryFlag code={l.phone_iso_code || l.country_code} />
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF9F6] dark:bg-[#27272A] text-[#111111] dark:text-white">
                      {l.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
          <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">
            Top Requested Services
          </h3>
          {(data?.topServices || []).length === 0 ? (
            <p className="text-[13px] text-[#71717A]">No service inquiries yet.</p>
          ) : (
            <div className="space-y-3">
              {data.topServices.map((s) => (
                <div key={s.service} className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[#111111] dark:text-white truncate pr-2">{s.service}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E26D22]/10 text-[#E26D22] font-bold text-[12px] shrink-0">
                    {s.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recently Published Projects + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-bold text-[#111111] dark:text-white">
              Recently Published Projects
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="text-[12px] font-semibold text-[#E26D22] hover:underline cursor-pointer"
            >
              Manage Projects
            </button>
          </div>
          <div className="divide-y divide-[#F0EDE6] dark:divide-[#27272A]">
            {(data?.recentProjects || []).map((p) => (
              <div key={p.id} className="py-2.5 flex items-center justify-between gap-3 text-[13px]">
                <div className="min-w-0">
                  <div className="font-semibold text-[#111111] dark:text-white truncate">{p.title}</div>
                  <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA]">{p.category_name}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
          <h3 className="text-[14px] font-bold text-[#111111] dark:text-white mb-4">
            Recent Activity
          </h3>
          <div className="space-y-2.5">
            {(data?.recentActivity || []).slice(0, 6).map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3 text-[12.5px]">
                <div className="truncate text-[#111111] dark:text-white">
                  <span className="font-semibold">{a.action}</span>{' '}
                  <span className="text-[#626262] dark:text-[#A1A1AA]">{a.details}</span>
                </div>
                <span className="text-[11px] text-[#71717A] shrink-0">{a.created_at?.slice(0, 10)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
