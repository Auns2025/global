import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Bell,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Globe,
  History,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu as MenuIcon,
  Moon,
  Palette,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { apiRequest, setCsrfToken } from '../../utils/api';
import { ToastStack } from '../../components/admin/AdminPrimitives';
import DashboardOverviewView from '../../components/admin/views/DashboardOverviewView';
import LeadsCrmView from '../../components/admin/views/LeadsCrmView';
import ProjectsCmsView from '../../components/admin/views/ProjectsCmsView';
import CmsManagerView from '../../components/admin/views/CmsManagerView';
import ThemeCustomizerView from '../../components/admin/views/ThemeCustomizerView';
import { SeoManagerView } from '../../components/admin/views/MediaSeoViews';
import AdminSystemView from '../../components/admin/views/AdminSystemView';

const SIDEBAR_GROUPS = [
  {
    title: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'world-map', label: 'World Traffic Map', icon: Globe },
    ],
  },
  {
    title: 'CRM',
    items: [{ id: 'leads', label: 'Leads Pipeline', icon: Users }],
  },
  {
    title: 'Portfolio & Projects',
    items: [{ id: 'projects', label: 'Projects', icon: FolderKanban }],
  },
  {
    title: 'Website CMS',
    items: [
      { id: 'cms-pages', label: 'Pages', icon: FileText },
      { id: 'cms-sections', label: 'Sections', icon: Layers },
      { id: 'cms-services', label: 'Services', icon: Briefcase },
      { id: 'cms-navigation', label: 'Header & Footer', icon: MenuIcon },
    ],
  },
  {
    title: 'Appearance',
    items: [
      { id: 'theme', label: 'Theme Customizer', icon: Palette },
      { id: 'seo', label: 'SEO & Schema', icon: Search },
    ],
  },
  {
    title: 'Administration',
    items: [
      { id: 'sys-users', label: 'Users & Roles', icon: UserPlus },
      { id: 'sys-security', label: 'Security & 2FA', icon: ShieldCheck },
      { id: 'sys-logs', label: 'Activity Logs', icon: History },
      { id: 'sys-settings', label: 'Settings', icon: Settings },
    ],
  },
];

export default function AdminApp({ onNavigatePublic }) {
  const [dark, setDark] = useState(() => localStorage.getItem('optimizers_admin_dark') === '1');
  const [checking, setChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [user, setUser] = useState(null);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Auth / Setup / Recovery state
  const [setupForm, setSetupForm] = useState({ name: '', email: '', password: '' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '', totp_code: '' });
  const [requires2fa, setRequires2fa] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // login | recovery
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryToken, setRecoveryToken] = useState('');
  const [recoveryPassword, setRecoveryPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Header widgets
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notify = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  useEffect(() => {
    localStorage.setItem('optimizers_admin_dark', dark ? '1' : '0');
    if (typeof document !== 'undefined') {
      if (user && dark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('dark');
      }
    };
  }, [dark, user]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeNav]);

  const loadSession = useCallback(async () => {
    setChecking(true);
    try {
      const status = await apiRequest('/api/install/status');
      if (status.needsSetup) {
        setNeedsSetup(true);
        setUser(null);
        return;
      }
      setNeedsSetup(false);
      const me = await apiRequest('/api/auth/me');
      if (me.csrfToken) setCsrfToken(me.csrfToken);
      setUser(me.user || null);
    } catch {
      setUser(null);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const loadNotifications = useCallback(async () => {
    if (!user) return;
    try {
      const res = await apiRequest('/api/admin/notifications');
      setNotifications(res.notifications || []);
      setUnreadCount(res.unreadCount || 0);
    } catch {
      // silent
    }
  }, [user]);

  useEffect(() => {
    if (user) loadNotifications();
  }, [user, loadNotifications]);

  useEffect(() => {
    if (!user || !searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    const timer = setTimeout(() => {
      apiRequest(`/api/admin/search?q=${encodeURIComponent(searchQuery.trim())}`)
        .then((res) => setSearchResults(res))
        .catch(() => setSearchResults(null));
    }, 260);
    return () => clearTimeout(timer);
  }, [searchQuery, user]);

  const handleSetup = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      const res = await apiRequest('/api/install/setup', {
        method: 'POST',
        body: setupForm,
      });
      if (res.csrfToken) setCsrfToken(res.csrfToken);
      setNeedsSetup(false);
      setUser(res.user);
      notify('Super Admin account created and database initialized');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!loginForm.email.trim() || !loginForm.password) {
      setAuthError('Please enter both your email address and password.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: loginForm,
      });
      if (res.requires2fa) {
        setRequires2fa(true);
        notify('Enter your 6-digit authenticator code');
        return;
      }
      if (res.csrfToken) setCsrfToken(res.csrfToken);
      setUser(res.user);
      setRequires2fa(false);
      setLoginForm({ email: '', password: '', totp_code: '' });
      notify(`Welcome back, ${res.user.full_name || res.user.name || 'Admin'}`);
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials');
      notify(err.message, 'error');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRecoveryRequest = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      const res = await apiRequest('/api/auth/recovery/request', {
        method: 'POST',
        body: { email: recoveryEmail },
      });
      if (res.recoveryToken) setRecoveryToken(res.recoveryToken);
      notify(res.message || 'Recovery token generated');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRecoveryConfirm = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      await apiRequest('/api/auth/recovery/confirm', {
        method: 'POST',
        body: { token: recoveryToken, new_password: recoveryPassword },
      });
      notify('Password reset successful. Please sign in.');
      setAuthMode('login');
      setRecoveryToken('');
      setRecoveryPassword('');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setUser(null);
    setCsrfToken('');
    notify('Signed out');
  };

  const markNotificationsRead = async () => {
    try {
      await apiRequest('/api/admin/notifications/read', { method: 'POST' });
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: 1 })));
    } catch {
      // ignore
    }
  };

  const activeTitle = useMemo(() => {
    for (const g of SIDEBAR_GROUPS) {
      const found = g.items.find((i) => i.id === activeNav);
      if (found) return found.label;
    }
    return 'Dashboard';
  }, [activeNav]);

  const renderMainView = () => {
    if (activeNav === 'dashboard' || activeNav === 'analytics' || activeNav === 'world-map') {
      return (
        <DashboardOverviewView
          activeTab={activeNav}
          onNavigate={setActiveNav}
          notify={notify}
        />
      );
    }
    if (activeNav === 'leads') {
      return <LeadsCrmView notify={notify} />;
    }
    if (activeNav === 'projects') {
      return <ProjectsCmsView notify={notify} />;
    }
    if (activeNav.startsWith('cms-')) {
      return <CmsManagerView initialTab={activeNav.replace('cms-', '')} notify={notify} />;
    }
    if (activeNav === 'theme') {
      return <ThemeCustomizerView notify={notify} />;
    }
    if (activeNav === 'seo') {
      return <SeoManagerView notify={notify} />;
    }
    if (activeNav.startsWith('sys-')) {
      return (
        <AdminSystemView
          initialTab={activeNav.replace('sys-', '')}
          user={user}
          onRefreshUser={loadSession}
          notify={notify}
        />
      );
    }
    return <DashboardOverviewView activeTab="dashboard" onNavigate={setActiveNav} notify={notify} />;
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center font-sans">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#E26D22] mx-auto animate-pulse" />
          <p className="text-[13px] font-semibold text-[#626262]">Loading Optimizers Admin...</p>
        </div>
      </div>
    );
  }

  // Fixed Branded Login / Setup / Recovery Screen (No Dark Mode Toggle)
  if (needsSetup || !user) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#111111] flex flex-col items-center justify-center p-4 font-sans">
        <ToastStack toasts={toasts} onDismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="w-full max-w-md rounded-2xl border border-[#E8E5E0] bg-white p-8 shadow-[0_20px_50px_-20px_rgba(17,17,17,0.12)] space-y-6"
        >
          <div className="flex flex-col items-start gap-3">
            <img
              src="/images/logo_global.png"
              alt="Optimizers Global"
              className="h-9 w-auto object-contain"
            />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E26D22]">
                Executive CMS & CRM
              </div>
              <h1 className="text-[23px] font-extrabold tracking-tight text-[#111111] mt-0.5">
                {needsSetup
                  ? 'Initialize Super Admin'
                  : authMode === 'recovery'
                  ? 'Recover Access'
                  : 'Sign In to Console'}
              </h1>
            </div>
          </div>

          {needsSetup ? (
            <form onSubmit={handleSetup} className="space-y-4">
              <p className="text-[12.5px] text-[#626262]">
                First-time setup: create your Super Administrator account. This setup endpoint locks permanently once completed.
              </p>
              <div>
                <label className="block text-[12px] font-bold text-[#111111] mb-1">Full Name</label>
                <input
                  required
                  value={setupForm.name}
                  onChange={(e) => setSetupForm({ ...setupForm, name: e.target.value })}
                  placeholder="Managing Director"
                  className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 text-[13.5px] text-[#111111] outline-none focus:border-[#E26D22]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#111111] mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  value={setupForm.email}
                  onChange={(e) => setSetupForm({ ...setupForm, email: e.target.value })}
                  placeholder="admin@optimizersglobal.com"
                  className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 text-[13.5px] text-[#111111] outline-none focus:border-[#E26D22]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#111111] mb-1">
                  Strong Password (min 10 characters)
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={10}
                    value={setupForm.password}
                    onChange={(e) => setSetupForm({ ...setupForm, password: e.target.value })}
                    className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 pr-10 text-[13.5px] text-[#111111] outline-none focus:border-[#E26D22]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#626262] hover:text-[#111111] cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-3 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13.5px] font-bold cursor-pointer disabled:opacity-60 transition-colors"
              >
                {authBusy ? 'Initializing...' : 'Create Super Admin & Enter'}
              </button>
            </form>
          ) : authMode === 'recovery' ? (
            <div className="space-y-4">
              <form onSubmit={handleRecoveryRequest} className="space-y-3">
                <label className="block text-[12px] font-bold text-[#111111]">Registered Admin Email</label>
                <input
                  type="email"
                  required
                  value={recoveryEmail}
                  onChange={(e) => setRecoveryEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 text-[13px] text-[#111111] outline-none focus:border-[#E26D22]"
                />
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-2.5 rounded-xl border border-[#111111] text-[13px] font-bold cursor-pointer"
                >
                  Generate Recovery Token
                </button>
              </form>
              <form onSubmit={handleRecoveryConfirm} className="space-y-3 pt-3 border-t border-[#E8E5E0]">
                <input
                  required
                  placeholder="Recovery token"
                  value={recoveryToken}
                  onChange={(e) => setRecoveryToken(e.target.value)}
                  className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 text-[13px] font-mono text-[#111111]"
                />
                <input
                  type="password"
                  required
                  minLength={10}
                  placeholder="New password (min 10 chars)"
                  value={recoveryPassword}
                  onChange={(e) => setRecoveryPassword(e.target.value)}
                  className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 text-[13px] text-[#111111]"
                />
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-2.5 rounded-xl bg-[#E26D22] text-white text-[13px] font-bold cursor-pointer"
                >
                  Reset Password
                </button>
              </form>
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className="text-[12.5px] font-semibold text-[#E26D22] cursor-pointer"
              >
                Back to sign in
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              {authError && (
                <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-[12.5px] font-medium text-[#991B1B]">
                  {authError}
                </div>
              )}
              <div>
                <label className="block text-[12px] font-bold text-[#111111] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="admin@optimizersglobal.com"
                  className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 text-[13.5px] text-[#111111] outline-none focus:border-[#E26D22]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#111111] mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-[#DCD7CF] bg-[#FAF9F6] px-3.5 py-2.5 pr-10 text-[13.5px] text-[#111111] outline-none focus:border-[#E26D22]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#626262] hover:text-[#111111] cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {requires2fa && (
                <div>
                  <label className="block text-[12px] font-bold text-[#111111] mb-1">
                    Authenticator 2FA Code
                  </label>
                  <input
                    required
                    value={loginForm.totp_code}
                    onChange={(e) => setLoginForm({ ...loginForm, totp_code: e.target.value })}
                    placeholder="123456"
                    className="w-full rounded-xl border border-[#E26D22] bg-[#FAF9F6] px-3.5 py-2.5 text-[14px] font-mono tracking-widest text-[#111111]"
                  />
                </div>
              )}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#E26D22] hover:bg-[#c85b17] text-white text-[13.5px] font-bold cursor-pointer disabled:opacity-60 transition-colors"
              >
                <Lock className="w-4 h-4" />
                {authBusy ? 'Signing in...' : 'Secure Sign In'}
              </button>
              <div className="flex items-center justify-between text-[12px] pt-1">
                <button
                  type="button"
                  onClick={() => setAuthMode('recovery')}
                  className="text-[#626262] hover:text-[#E26D22] cursor-pointer"
                >
                  Forgot password?
                </button>
                <a
                  href="/"
                  onClick={(e) => {
                    if (onNavigatePublic) {
                      e.preventDefault();
                      onNavigatePublic('/');
                    }
                  }}
                  className="text-[#626262] hover:text-[#111111]"
                >
                  Return to website
                </a>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#09090B] text-[#111111] dark:text-white flex font-sans">
        <ToastStack toasts={toasts} onDismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />

        {/* Desktop Sidebar */}
        <aside
          className={`hidden lg:flex flex-col border-r border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#111114] transition-all duration-200 shrink-0 ${
            collapsed ? 'w-[74px]' : 'w-[258px]'
          }`}
        >
          <div className="h-16 px-4 border-b border-[#E8E5E0] dark:border-[#27272A] flex items-center justify-between">
            {!collapsed && (
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#E26D22] text-white font-extrabold text-[13px] flex items-center justify-center">
                  O
                </span>
                <div>
                  <div className="text-[13.5px] font-extrabold tracking-tight leading-none">
                    Optimizers
                  </div>
                  <div className="text-[10px] font-semibold text-[#626262] dark:text-[#A1A1AA] uppercase tracking-wider mt-0.5">
                    CMS & CRM
                  </div>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="p-1.5 rounded-lg border border-[#E8E5E0] dark:border-[#27272A] text-[#626262] hover:text-[#111111] dark:hover:text-white cursor-pointer"
              aria-label="Collapse sidebar"
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            {SIDEBAR_GROUPS.map((group) => (
              <div key={group.title}>
                {!collapsed && (
                  <div className="px-2.5 mb-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#71717A]">
                    {group.title}
                  </div>
                )}
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNav(item.id)}
                        title={collapsed ? item.label : undefined}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#E26D22]/10 text-[#E26D22]'
                            : 'text-[#52525B] dark:text-[#A1A1AA] hover:bg-[#FAF9F6] dark:hover:bg-[#18181B] hover:text-[#111111] dark:hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="p-3 border-t border-[#E8E5E0] dark:border-[#27272A]">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigatePublic) {
                  e.preventDefault();
                  onNavigatePublic('/');
                }
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] text-[12.5px] font-semibold hover:border-[#E26D22] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {!collapsed && <span>View Live Site</span>}
            </a>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenu && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/40" onClick={() => setMobileMenu(false)} />
            <div className="relative w-72 bg-white dark:bg-[#111114] h-full p-4 overflow-y-auto z-10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[15px]">Optimizers CMS & CRM</span>
                <button type="button" onClick={() => setMobileMenu(false)} className="p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.title} className="space-y-1">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#71717A] px-2">
                    {group.title}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveNav(item.id);
                          setMobileMenu(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-semibold ${
                          activeNav === item.id
                            ? 'bg-[#E26D22]/10 text-[#E26D22]'
                            : 'text-[#52525B] dark:text-[#A1A1AA]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Bar */}
          <header className="h-16 px-4 sm:px-6 border-b border-[#E8E5E0] dark:border-[#27272A] bg-white/80 dark:bg-[#111114]/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenu(true)}
                className="lg:hidden p-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A]"
              >
                <MenuIcon className="w-4 h-4" />
              </button>
              <h1 className="text-[15px] sm:text-[16px] font-extrabold tracking-tight truncate">
                {activeTitle}
              </h1>
            </div>

            {/* Global Search */}
            <div className="relative hidden md:block w-full max-w-sm">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search leads, projects, pages..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-[#FAF9F6] dark:bg-[#18181B] text-[12.5px] outline-none focus:border-[#E26D22]"
              />
              {searchResults && (
                <div className="absolute left-0 right-0 mt-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] shadow-xl p-3 space-y-2 z-50 text-[12.5px]">
                  {(searchResults.leads || []).slice(0, 3).map((l) => (
                    <button
                      key={`l-${l.id}`}
                      type="button"
                      onClick={() => {
                        setActiveNav('leads');
                        setSearchQuery('');
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#FAF9F6] dark:hover:bg-[#27272A] flex justify-between"
                    >
                      <span className="font-semibold">{l.name}</span>
                      <span className="text-[#E26D22] text-[11px]">Lead</span>
                    </button>
                  ))}
                  {(searchResults.projects || []).slice(0, 3).map((p) => (
                    <button
                      key={`p-${p.id}`}
                      type="button"
                      onClick={() => {
                        setActiveNav('projects');
                        setSearchQuery('');
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#FAF9F6] dark:hover:bg-[#27272A] flex justify-between"
                    >
                      <span className="font-semibold">{p.title}</span>
                      <span className="text-[#3DADEC] text-[11px]">Project</span>
                    </button>
                  ))}
                  {!searchResults.leads?.length && !searchResults.projects?.length && (
                    <div className="text-[#71717A] px-2 py-1">No matching records.</div>
                  )}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDark((d) => !d)}
                className="p-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] hover:border-[#E26D22] cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((o) => !o);
                    if (!notifOpen && unreadCount > 0) markNotificationsRead();
                  }}
                  className="relative p-2 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] hover:border-[#E26D22] cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E26D22] text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] shadow-xl p-3 space-y-2 z-50">
                    <div className="text-[12px] font-bold">Notifications</div>
                    <div className="max-h-60 overflow-y-auto space-y-1.5">
                      {notifications.length === 0 ? (
                        <div className="text-[12px] text-[#71717A] py-2">All caught up.</div>
                      ) : (
                        notifications.slice(0, 8).map((n) => (
                          <div
                            key={n.id}
                            className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#27272A]/40 text-[12px]"
                          >
                            <div className="font-semibold">{n.title}</div>
                            <div className="text-[#626262] dark:text-[#A1A1AA] text-[11px]">
                              {n.message}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((p) => !p)}
                  className="inline-flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] hover:border-[#E26D22] cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#E26D22]/15 text-[#E26D22] font-bold text-[11px] flex items-center justify-center">
                    {(user.name || 'A')[0].toUpperCase()}
                  </span>
                  <span className="hidden sm:inline text-[12.5px] font-semibold max-w-[110px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#71717A]" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-xl border border-[#E8E5E0] dark:border-[#27272A] bg-white dark:bg-[#18181B] shadow-xl p-2 z-50 text-[12.5px]">
                    <div className="px-2.5 py-1.5 border-b border-[#F0EDE6] dark:border-[#27272A] mb-1">
                      <div className="font-bold truncate">{user.name}</div>
                      <div className="text-[11px] text-[#71717A] truncate">{user.role_name}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveNav('sys-security');
                        setProfileOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#FAF9F6] dark:hover:bg-[#27272A] flex items-center gap-2 cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" /> Security & 2FA
                    </button>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNav}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                {renderMainView()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
