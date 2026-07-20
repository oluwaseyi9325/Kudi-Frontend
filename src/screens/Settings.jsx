// src/screens/Settings.jsx
import { LogOut, Globe, ShieldCheck, ChevronRight, Moon, Sun } from 'lucide-react';
import { useUserStore } from '../store/useUserStore';
import { useThemeStore } from '../store/useThemeStore';

export default function Settings() {
  const { user, logout } = useUserStore();
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';

  return (
    <div className="h-full px-6 pt-2 pb-6">
      <h2 className="font-display text-2xl text-cream mb-6">Settings</h2>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-full bg-amber/15 flex items-center justify-center text-amber font-display text-lg">
          {user?.fullName?.charAt(0).toUpperCase() || '?'}
        </div>
        <div>
          <p className="text-cream text-sm font-medium">{user?.fullName}</p>
          <p className="text-muted text-xs">{user?.phone}</p>
        </div>
      </div>

      <div className="space-y-1">
        <Row icon={Globe} label="Language" value={user?.language === 'yo' ? 'Yorùbá' : user?.language === 'pcm' ? 'Pidgin' : 'English'} />
        <Row icon={ShieldCheck} label="PIN & security" value="Set" />
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between py-3.5 border-b border-surface-line"
        >
          <div className="flex items-center gap-3">
            {isDark ? <Moon size={17} className="text-muted" /> : <Sun size={17} className="text-muted" />}
            <span className="text-cream text-sm">Dark mode</span>
          </div>
          <span className={`relative w-10 h-6 rounded-full transition-colors ${isDark ? 'bg-amber' : 'bg-surface-line'}`}>
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                isDark ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </span>
        </button>
      </div>

      <button
        onClick={logout}
        className="mt-8 w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-coral/30 text-coral text-sm font-medium"
      >
        <LogOut size={16} />
        Sign out
      </button>
    </div>
  );
}

function Row({ icon: Icon, label, value }) {
  return (
    <button className="w-full flex items-center justify-between py-3.5 border-b border-surface-line">
      <div className="flex items-center gap-3">
        <Icon size={17} className="text-muted" />
        <span className="text-cream text-sm">{label}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="text-muted text-xs">{value}</span>
        <ChevronRight size={14} className="text-muted" />
      </div>
    </button>
  );
}
