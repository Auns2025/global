import React, { useEffect, useState } from 'react';
import {
  Database,
  Download,
  History,
  KeyRound,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { apiRequest } from '../../../utils/api';
import { SkeletonRows } from '../AdminPrimitives';

export default function AdminSystemView({ initialTab = 'users', user, onRefreshUser, notify }) {
  const [tab, setTab] = useState(initialTab);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loginAttempts, setLoginAttempts] = useState([]);
  const [backups, setBackups] = useState([]);
  const [settings, setSettings] = useState({});

  const [editingUser, setEditingUser] = useState(null);
  const [pwdForm, setPwdForm] = useState({ current_password: '', new_password: '' });
  const [totpSetup, setTotpSetup] = useState(null);
  const [totpCode, setTotpCode] = useState('');
  const [disablePwd, setDisablePwd] = useState('');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const loadTab = async (active = tab) => {
    setLoading(true);
    try {
      if (active === 'users') {
        const res = await apiRequest('/api/admin/users');
        setUsers(res.users || []);
        setRoles(res.roles || []);
      } else if (active === 'logs') {
        const res = await apiRequest('/api/admin/logs');
        setLogs(res.activityLogs || []);
        setLoginAttempts(res.loginAttempts || []);
      } else if (active === 'backups') {
        const res = await apiRequest('/api/admin/backups');
        setBackups(res.backups || []);
      } else if (active === 'settings') {
        const res = await apiRequest('/api/admin/settings');
        setSettings(res.settings || {});
      }
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTab(tab);
  }, [tab]);

  const saveUser = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/users', { method: 'POST', body: editingUser });
      notify('User saved');
      setEditingUser(null);
      loadTab('users');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this admin user?')) return;
    try {
      await apiRequest(`/api/admin/users/${id}`, { method: 'DELETE' });
      notify('User deleted');
      loadTab('users');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/auth/password', { method: 'POST', body: pwdForm });
      notify('Password updated');
      setPwdForm({ current_password: '', new_password: '' });
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const beginTotp = async () => {
    try {
      const res = await apiRequest('/api/auth/totp/setup', { method: 'POST' });
      setTotpSetup(res);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const enableTotp = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/auth/totp/enable', {
        method: 'POST',
        body: { code: totpCode },
      });
      notify('Two-factor authentication enabled');
      setTotpSetup(null);
      setTotpCode('');
      onRefreshUser?.();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const disableTotp = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/auth/totp/disable', {
        method: 'POST',
        body: { password: disablePwd },
      });
      notify('Two-factor authentication disabled');
      setDisablePwd('');
      onRefreshUser?.();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const createBackup = async () => {
    try {
      await apiRequest('/api/admin/backups', { method: 'POST' });
      notify('SQLite backup created');
      loadTab('backups');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const restoreBackup = async (filename) => {
    if (!window.confirm(`Restore SQLite database from ${filename}?`)) return;
    try {
      await apiRequest('/api/admin/backups/restore', {
        method: 'POST',
        body: { filename },
      });
      notify('Database restored');
      loadTab('backups');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/settings', { method: 'POST', body: settings });
      notify('Website settings saved');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-[#111111] dark:text-white">
            System, Security & Settings
          </h2>
          <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
            Manage RBAC users, TOTP 2FA, audit logs, SQLite backups, and global contact settings.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-1">
          {[
            { id: 'users', label: 'Users & Roles', icon: UserPlus },
            { id: 'security', label: 'Security & 2FA', icon: ShieldCheck },
            { id: 'logs', label: 'Activity Logs', icon: History },
            { id: 'backups', label: 'Backups', icon: Database },
            { id: 'settings', label: 'Settings', icon: KeyRound },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#111111] dark:bg-[#E26D22] text-white'
                    : 'text-[#626262] dark:text-[#A1A1AA]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {loading && tab !== 'security' ? (
        <SkeletonRows count={5} />
      ) : tab === 'users' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setEditingUser({
                  name: '',
                  email: '',
                  password: '',
                  role_id: roles[1]?.id || 2,
                  is_active: 1,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Invite Admin User
            </button>
          </div>
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E5E0] dark:border-[#27272A] text-[11px] uppercase tracking-wider text-[#626262] dark:text-[#A1A1AA]">
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">2FA</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6] dark:divide-[#27272A] text-[13px]">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#111111] dark:text-white">{u.name}</div>
                      <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA]">{u.email}</div>
                    </td>
                    <td className="py-3 px-4">{u.role_name}</td>
                    <td className="py-3 px-4">
                      {u.totp_enabled ? (
                        <span className="text-emerald-600 font-semibold text-[12px]">Enabled</span>
                      ) : (
                        <span className="text-[#71717A] text-[12px]">Off</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          u.is_active
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'bg-red-500/10 text-red-700'
                        }`}
                      >
                        {u.is_active ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => setEditingUser({ ...u, password: '' })}
                        className="px-2.5 py-1 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-semibold cursor-pointer"
                      >
                        Edit
                      </button>
                      {u.id !== user?.id && (
                        <button
                          type="button"
                          onClick={() => deleteUser(u.id)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : tab === 'security' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={changePassword}
            className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-4"
          >
            <h3 className="text-[15px] font-bold">Change Password</h3>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Current Password</label>
              <input
                type="password"
                required
                value={pwdForm.current_password}
                onChange={(e) => setPwdForm({ ...pwdForm, current_password: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">New Password (min 10 chars)</label>
              <input
                type="password"
                required
                minLength={10}
                value={pwdForm.new_password}
                onChange={(e) => setPwdForm({ ...pwdForm, new_password: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
            >
              Update Password
            </button>
          </form>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-4">
            <h3 className="text-[15px] font-bold">Authenticator App (TOTP 2FA)</h3>
            {user?.totp_enabled ? (
              <form onSubmit={disableTotp} className="space-y-3">
                <p className="text-[13px] text-emerald-600 font-semibold">
                  2FA is currently active on your account.
                </p>
                <input
                  type="password"
                  required
                  placeholder="Confirm password to disable 2FA"
                  value={disablePwd}
                  onChange={(e) => setDisablePwd(e.target.value)}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl border border-red-300 text-red-600 text-[13px] font-semibold cursor-pointer"
                >
                  Disable 2FA
                </button>
              </form>
            ) : totpSetup ? (
              <form onSubmit={enableTotp} className="space-y-3">
                <p className="text-[12.5px] text-[#626262] dark:text-[#A1A1AA]">
                  Add this secret key in Google Authenticator, 1Password, or Authy:
                </p>
                <div className="p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#09090B] font-mono text-[13px] font-bold tracking-wider break-all">
                  {totpSetup.secret}
                </div>
                <input
                  required
                  placeholder="Enter 6-digit verification code"
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px] font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
                >
                  Verify & Enable 2FA
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <p className="text-[13px] text-[#626262] dark:text-[#A1A1AA]">
                  Protect your administrator account with RFC 6238 time-based one-time passwords.
                </p>
                <button
                  type="button"
                  onClick={beginTotp}
                  className="px-4 py-2 rounded-xl bg-[#111111] dark:bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
                >
                  Configure 2FA
                </button>
              </div>
            )}
          </div>
        </div>
      ) : tab === 'logs' ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold mb-3">Administrator Activity Logs</h3>
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
              {logs.map((l) => (
                <div
                  key={l.id}
                  className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#27272A]/40 text-[12.5px] flex justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-[#111111] dark:text-white">
                      {l.user_name || 'System'} · {l.action}
                    </div>
                    <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA]">
                      {l.entity_type} {l.entity_id ? `#${l.entity_id}` : ''} · {l.ip_address}
                    </div>
                  </div>
                  <span className="text-[11px] text-[#71717A] shrink-0">{l.created_at}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
            <h3 className="text-[14px] font-bold mb-3">Login Audit Trail</h3>
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
              {loginAttempts.map((a) => (
                <div
                  key={a.id}
                  className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#27272A]/40 text-[12.5px] flex justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-[#111111] dark:text-white">{a.email}</div>
                    <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA]">
                      {a.ip_address} · {a.success ? 'Success' : 'Failed'}
                    </div>
                  </div>
                  <span className="text-[11px] text-[#71717A] shrink-0">{a.created_at}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : tab === 'backups' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={createBackup}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" /> Create SQLite Backup
            </button>
          </div>
          <div className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] divide-y divide-[#F0EDE6] dark:divide-[#27272A]">
            {backups.map((b) => (
              <div key={b.filename} className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]">
                <div>
                  <div className="font-mono font-semibold text-[#111111] dark:text-white">{b.filename}</div>
                  <div className="text-[11.5px] text-[#626262] dark:text-[#A1A1AA]">
                    {(Number(b.size_bytes ?? b.size ?? 0) / 1024).toFixed(1)} KB · {b.created_at}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => restoreBackup(b.filename)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[12px] font-semibold hover:border-[#E26D22] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Restore
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <form
          onSubmit={saveSettings}
          className="rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-4 max-w-3xl"
        >
          <h3 className="text-[15px] font-bold">Global Contact & Business Settings</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              ['site_name', 'Brand Name'],
              ['contact_email', 'Contact Email'],
              ['contact_phone', 'Phone Number'],
              ['whatsapp_number', 'WhatsApp Number'],
              ['primary_cta_label', 'Primary CTA Label'],
              ['primary_cta_href', 'Primary CTA Link'],
              ['social_linkedin', 'LinkedIn URL'],
              ['social_instagram', 'Instagram URL'],
              ['social_facebook', 'Facebook URL'],
              ['social_youtube', 'YouTube URL'],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="block text-[11.5px] font-semibold mb-1">{label}</label>
                <input
                  value={settings[key] || ''}
                  onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
                />
              </div>
            ))}
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </form>
      )}

      {editingUser && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveUser}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#18181B] border border-[#E8E5E0] dark:border-[#27272A] p-6 space-y-4"
          >
            <h3 className="text-[16px] font-bold">
              {editingUser.id ? 'Edit Admin User' : 'Create Admin User'}
            </h3>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Full Name</label>
              <input
                required
                value={editingUser.name || ''}
                onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Email</label>
              <input
                type="email"
                required
                value={editingUser.email || ''}
                onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">
                Password {editingUser.id ? '(leave blank to keep current)' : ''}
              </label>
              <input
                type="password"
                required={!editingUser.id}
                minLength={editingUser.id ? undefined : 10}
                value={editingUser.password || ''}
                onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold mb-1">Role</label>
              <select
                value={editingUser.role_id || ''}
                onChange={(e) => setEditingUser({ ...editingUser, role_id: Number(e.target.value) })}
                className="w-full rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#09090B] px-3 py-2 text-[13px]"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            <label className="inline-flex items-center gap-2 text-[13px] font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editingUser.is_active)}
                onChange={(e) => setEditingUser({ ...editingUser, is_active: e.target.checked ? 1 : 0 })}
              />
              Account active
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="px-4 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#E26D22] text-white text-[13px] font-semibold cursor-pointer"
              >
                Save User
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
