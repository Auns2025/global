import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Eye,
  Kanban,
  List,
  MessageCircle,
  MessageSquarePlus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { apiRequest } from '../../../utils/api';
import { CountryFlag, EmptyState, SkeletonRows } from '../AdminPrimitives';

const STATUS_BADGE = {
  New: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
  Contacted: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  Qualified: 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
  'Proposal Sent': 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400',
  Negotiation: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
  Converted: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Lost: 'bg-red-500/10 text-red-700 dark:text-red-400',
};

export default function LeadsCrmView({ initialMode = 'table', notify }) {
  const [viewMode, setViewMode] = useState(initialMode);
  const [leads, setLeads] = useState([]);
  const [stages, setStages] = useState([]);
  const [filtersMeta, setFiltersMeta] = useState({ countries: [], services: [] });
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');

  const [selectedLead, setSelectedLead] = useState(null);
  const [leadDetails, setLeadDetails] = useState(null);
  const [newNote, setNewNote] = useState('');
  const [dragLeadId, setDragLeadId] = useState(null);

  useEffect(() => {
    setViewMode(initialMode);
  }, [initialMode]);

  const fetchLeads = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (statusFilter) params.set('status', statusFilter);
    if (countryFilter) params.set('country', countryFilter);
    if (serviceFilter) params.set('service', serviceFilter);
    if (dateFrom) params.set('from', dateFrom);

    apiRequest(`/api/admin/leads?${params.toString()}`)
      .then((res) => {
        setLeads(res.leads || []);
        setStages(res.stages || []);
        setFiltersMeta(res.filters || { countries: [], services: [] });
        setTeam(res.team || []);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [search, statusFilter, countryFilter, serviceFilter, dateFrom, notify]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const openLeadDrawer = (leadId) => {
    setSelectedLead(leadId);
    apiRequest(`/api/admin/leads/${leadId}`)
      .then((res) => setLeadDetails(res))
      .catch((err) => notify(err.message, 'error'));
  };

  const updateLeadField = async (leadId, patch) => {
    try {
      const res = await apiRequest(`/api/admin/leads/${leadId}`, {
        method: 'PATCH',
        body: patch,
      });
      setLeads((prev) => prev.map((l) => (l.id === leadId ? res.lead : l)));
      if (selectedLead === leadId) setLeadDetails(res);
      notify('Lead status updated');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim() || !selectedLead) return;
    try {
      const res = await apiRequest(`/api/admin/leads/${selectedLead}/notes`, {
        method: 'POST',
        body: { note: newNote.trim() },
      });
      setLeadDetails(res);
      setNewNote('');
      notify('Internal note added');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!window.confirm('Delete this lead permanently?')) return;
    try {
      await apiRequest(`/api/admin/leads/${leadId}`, { method: 'DELETE' });
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      if (selectedLead === leadId) {
        setSelectedLead(null);
        setLeadDetails(null);
      }
      notify('Lead deleted');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const exportCsv = () => {
    const params = new URLSearchParams();
    if (statusFilter) params.set('status', statusFilter);
    if (countryFilter) params.set('country', countryFilter);
    if (serviceFilter) params.set('service', serviceFilter);
    window.open(`/api/admin/leads/export?${params.toString()}`, '_blank');
  };

  const whatsappUrl = (phone = '') => {
    const digits = String(phone).replace(/\D+/g, '');
    return digits ? `https://wa.me/${digits}` : '#';
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            CRM Leads Pipeline
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Manage inquiries with dual phone-country & IP-country segmentation, WhatsApp outreach, and notes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-1">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#111111] dark:bg-[#E26D22] text-white'
                  : 'text-[#626262] dark:text-[#A1A1AA]'
              }`}
            >
              <List className="w-3.5 h-3.5" /> Table
            </button>
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-[#111111] dark:bg-[#E26D22] text-white'
                  : 'text-[#626262] dark:text-[#A1A1AA]'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" /> Kanban
            </button>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[12.5px] font-semibold text-[#111111] dark:text-white hover:border-[#E26D22] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-3.5">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone..."
            className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] text-[12.5px] text-[#111111] dark:text-white outline-none focus:border-[#E26D22]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] text-[12.5px] text-[#111111] dark:text-white outline-none focus:border-[#E26D22]"
        >
          <option value="">All Statuses</option>
          {stages.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] text-[12.5px] text-[#111111] dark:text-white outline-none focus:border-[#E26D22]"
        >
          <option value="">All Countries (Phone / IP)</option>
          {(filtersMeta.countries || []).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] text-[12.5px] text-[#111111] dark:text-white outline-none focus:border-[#E26D22]"
        >
          <option value="">All Services</option>
          {(filtersMeta.services || []).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="px-3 py-2 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] text-[12.5px] text-[#111111] dark:text-white outline-none focus:border-[#E26D22]"
        />
      </div>

      {loading ? (
        <SkeletonRows count={5} />
      ) : leads.length === 0 ? (
        <EmptyState
          title="No leads match your filters"
          description="Website consultation and contact inquiries appear here automatically."
        />
      ) : viewMode === 'table' ? (
        <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead>
              <tr className="border-b border-[#E8E5E0] dark:border-[#27272A] text-[11px] uppercase tracking-wider text-[#626262] dark:text-[#A1A1AA]">
                <th className="py-3 px-4">Lead</th>
                <th className="py-3 px-4">Phone & Country</th>
                <th className="py-3 px-4">Visitor IP Country</th>
                <th className="py-3 px-4">Requested Service</th>
                <th className="py-3 px-4">Source & Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE6] dark:divide-[#27272A] text-[13px]">
              {leads.map((l) => (
                <motion.tr
                  key={l.id}
                  layout
                  className="hover:bg-[#FAF9F6] dark:hover:bg-[#27272A]/40 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="font-bold text-[#111111] dark:text-white">{l.full_name}</div>
                    <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA]">{l.email}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-mono text-[12px] text-[#111111] dark:text-white">
                      {l.phone_e164 || l.phone}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11.5px] text-[#626262] dark:text-[#A1A1AA] mt-0.5">
                      <CountryFlag code={l.phone_iso_code || l.country_code} />
                      <span>{l.phone_country_name || 'Unknown'}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 text-[12.5px] text-[#111111] dark:text-white">
                      <CountryFlag code={l.ip_country_code || l.country_code} />
                      <span>{l.ip_country || l.country || 'Unknown'}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#111111] dark:text-white font-medium">
                    {l.requested_service}
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-[12px] font-medium text-[#111111] dark:text-white">
                      {l.traffic_source || l.form_source}
                    </div>
                    <div className="text-[11px] text-[#71717A]">{l.created_at?.slice(0, 10)}</div>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={l.status}
                      onChange={(e) => updateLeadField(l.id, { status: e.target.value })}
                      className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold border-0 outline-none cursor-pointer ${
                        STATUS_BADGE[l.status] || 'bg-zinc-500/10 text-zinc-600'
                      }`}
                    >
                      {stages.map((s) => (
                        <option key={s} value={s} className="bg-white dark:bg-[#18181B] text-[#111111] dark:text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <a
                        href={whatsappUrl(l.phone_e164 || l.phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                        title="Contact via WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => openLeadDrawer(l.id)}
                        className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[#111111] dark:text-white hover:border-[#E26D22] cursor-pointer"
                        title="View lead details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteLead(l.id)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                        title="Delete lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-7 gap-3 overflow-x-auto pb-2">
          {stages.map((stage) => {
            const items = leads.filter((l) => l.status === stage);
            return (
              <div
                key={stage}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragLeadId) {
                    updateLeadField(dragLeadId, { status: stage });
                    setDragLeadId(null);
                  }
                }}
                className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#111114] p-3 min-h-[280px] flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between text-[12px] font-bold text-[#111111] dark:text-white">
                  <span>{stage}</span>
                  <span className="px-2 py-0.5 rounded-full bg-white dark:bg-[#18181B] text-[11px]">
                    {items.length}
                  </span>
                </div>
                {items.map((l) => (
                  <div
                    key={l.id}
                    draggable
                    onDragStart={() => setDragLeadId(l.id)}
                    onClick={() => openLeadDrawer(l.id)}
                    className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-3 cursor-pointer hover:border-[#E26D22] space-y-1.5"
                  >
                    <div className="font-bold text-[13px] text-[#111111] dark:text-white truncate">
                      {l.full_name}
                    </div>
                    <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA] truncate">
                      {l.requested_service}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#71717A]">
                      <CountryFlag code={l.phone_iso_code || l.country_code} />
                      <span>{l.phone_country_name || l.country}</span>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {/* Lead Details Drawer */}
      {selectedLead && leadDetails?.lead && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="w-full max-w-lg bg-white dark:bg-[#18181B] border-l border-[#E8E5E0] dark:border-[#27272A] h-full overflow-y-auto p-6 space-y-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[18px] font-extrabold text-[#111111] dark:text-white">
                  {leadDetails.lead.full_name}
                </h3>
                <p className="text-[12.5px] text-[#626262] dark:text-[#A1A1AA]">
                  {leadDetails.lead.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedLead(null);
                  setLeadDetails(null);
                }}
                className="p-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-[12.5px]">
              <div className="p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#09090B] border border-[#E8E5E0] dark:border-[#27272A]">
                <div className="text-[11px] font-semibold text-[#71717A]">Phone Country</div>
                <div className="mt-1 flex items-center gap-1.5 font-bold text-[#111111] dark:text-white">
                  <CountryFlag code={leadDetails.lead.phone_iso_code || leadDetails.lead.country_code} />
                  {leadDetails.lead.phone_country_name || 'Unknown'}
                </div>
                <div className="font-mono text-[11.5px] text-[#626262] dark:text-[#A1A1AA] mt-0.5">
                  {leadDetails.lead.phone_e164 || leadDetails.lead.phone}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#09090B] border border-[#E8E5E0] dark:border-[#27272A]">
                <div className="text-[11px] font-semibold text-[#71717A]">Visitor IP Country</div>
                <div className="mt-1 flex items-center gap-1.5 font-bold text-[#111111] dark:text-white">
                  <CountryFlag code={leadDetails.lead.ip_country_code || leadDetails.lead.country_code} />
                  {leadDetails.lead.ip_country || leadDetails.lead.country || 'Unknown'}
                </div>
                <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA] mt-0.5">
                  Source: {leadDetails.lead.traffic_source}
                </div>
              </div>
            </div>

            <div className="space-y-3 text-[13px]">
              <div>
                <span className="font-bold">Requested Service:</span> {leadDetails.lead.requested_service}
              </div>
              {leadDetails.lead.budget && (
                <div>
                  <span className="font-bold">Budget:</span> {leadDetails.lead.budget}
                </div>
              )}
              <div>
                <span className="font-bold">Message:</span>
                <p className="mt-1 p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#09090B] border border-[#E8E5E0] dark:border-[#27272A] whitespace-pre-line">
                  {leadDetails.lead.message || 'No message provided.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11.5px] font-bold mb-1">Pipeline Stage</label>
                <select
                  value={leadDetails.lead.status}
                  onChange={(e) => updateLeadField(leadDetails.lead.id, { status: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                >
                  {stages.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-bold mb-1">Assign Team Member</label>
                <select
                  value={leadDetails.lead.assigned_user_id || ''}
                  onChange={(e) =>
                    updateLeadField(leadDetails.lead.id, {
                      assigned_user_id: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                >
                  <option value="">Unassigned</option>
                  {team.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.full_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <a
              href={whatsappUrl(leadDetails.lead.phone_e164 || leadDetails.lead.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-bold"
            >
              <MessageCircle className="w-4 h-4" /> Message on WhatsApp
            </a>

            {/* Internal Notes */}
            <div className="space-y-3 pt-3 border-t border-[#E8E5E0] dark:border-[#27272A]">
              <h4 className="text-[13.5px] font-bold">Internal Notes</h4>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add follow-up note..."
                  className="flex-1 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[12.5px]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#E26D22] text-white text-[12.5px] font-semibold cursor-pointer"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" /> Add
                </button>
              </form>
              <div className="space-y-2">
                {(leadDetails.notes || []).map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#09090B] border border-[#E8E5E0] dark:border-[#27272A] text-[12.5px]"
                  >
                    <div className="text-[#111111] dark:text-white">{n.note}</div>
                    <div className="text-[11px] text-[#71717A] mt-1">
                      {n.author_name || 'Admin'} · {n.created_at}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
