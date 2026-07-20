// src/components/PhoneFrame.jsx
import { Mic, Target, Users, Clock, Settings as SettingsIcon } from 'lucide-react';

const TABS = [
  { key: 'home', label: 'Home', icon: Mic },
  { key: 'goals', label: 'Goals', icon: Target },
  { key: 'people', label: 'People', icon: Users },
  { key: 'history', label: 'History', icon: Clock },
  { key: 'settings', label: 'Settings', icon: SettingsIcon },
];

export default function PhoneFrame({ activeTab, onTabChange, children, showNav = true }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-paper py-8 px-4">
      {/* Ambient glow behind the phone — signature quiet-boldness touch */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(600px circle at 50% 40%, rgba(232,169,77,0.08), transparent 70%)',
        }}
      />

      <div className="relative w-full max-w-[390px] h-[820px] max-h-[92vh] rounded-[2.75rem] bg-paper shadow-phone overflow-hidden flex flex-col border border-surface-line">
        {/* Notch */}
        <div className="absolute top-0 z-20 w-32 h-6 -translate-x-1/2 bg-black left-1/2 rounded-b-2xl" />

        {/* Screen content */}
        <div className="flex-1 pt-8 overflow-y-auto kudi-scroll">{children}</div>

        {/* Bottom nav */}
        {showNav && (
          <nav className="relative px-2 pt-2 pb-6 border-t border-surface-line bg-surface/80 backdrop-blur-xl">
            <div className="flex items-center justify-around">
              {TABS.map(({ key, label, icon: Icon }) => {
                const active = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => onTabChange(key)}
                    className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors"
                    aria-label={label}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon
                      size={22}
                      strokeWidth={active ? 2.4 : 1.8}
                      className={active ? 'text-amber' : 'text-muted'}
                    />
                    <span
                      className={`text-[10px] font-medium ${
                        active ? 'text-amber' : 'text-muted'
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
