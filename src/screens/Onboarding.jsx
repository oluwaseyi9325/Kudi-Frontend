// src/screens/Onboarding.jsx
import { useState } from 'react';
import { auth } from '../lib/api';
import { useUserStore } from '../store/useUserStore';

export default function Onboarding() {
  const setSession = useUserStore((s) => s.setSession);
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', language: 'en', pin: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState('details'); // 'details' | 'pin'

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleContinue = () => {
    if (!form.fullName || !form.phone) {
      setError('Enter your name and phone number.');
      return;
    }
    setError(null);
    setStep('pin');
  };

  const handleCreatePin = (digit) => {
    if (form.pin.length >= 4) return;
    setForm((f) => ({ ...f, pin: f.pin + digit }));
  };

  const handleSubmit = async () => {
    if (form.pin.length !== 4) return;
    setLoading(true);
    setError(null);
    try {
      const data = await auth.signup(form);
      setSession(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong — try again.');
      setForm((f) => ({ ...f, pin: '' }));
    } finally {
      setLoading(false);
    }
  };

  if (step === 'pin') {
    return (
      <div className="h-full flex flex-col px-6">
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl text-cream">Set your PIN</h2>
            <p className="text-muted text-sm max-w-[240px]">
              You'll use this to confirm every transfer. Never shared, never guessed for you.
            </p>
          </div>
          <div className="flex gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-3.5 h-3.5 rounded-full border transition-colors ${
                  i < form.pin.length ? 'bg-amber border-amber' : 'border-surface-line'
                }`}
              />
            ))}
          </div>
          {error && <p className="text-coral text-xs">{error}</p>}
        </div>

        <div className="grid grid-cols-3 gap-3 px-2 pb-4">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((key, i) =>
            key === '' ? (
              <div key={i} />
            ) : (
              <button
                key={i}
                onClick={() =>
                  key === 'del'
                    ? setForm((f) => ({ ...f, pin: f.pin.slice(0, -1) }))
                    : handleCreatePin(key)
                }
                className="h-14 rounded-2xl bg-surface-raised border border-surface-line text-cream text-lg font-medium active:bg-surface-line transition-colors"
              >
                {key === 'del' ? '⌫' : key}
              </button>
            )
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={form.pin.length !== 4 || loading}
          className="mb-4 h-13 py-3.5 rounded-2xl bg-amber text-ink font-semibold disabled:opacity-40 transition-opacity"
        >
          {loading ? 'Setting up your account…' : 'Create account'}
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col px-6 pb-6">
      <div className="pt-2 pb-8">
        <p className="text-amber text-xs tracking-[0.2em] uppercase mb-2">Welcome to</p>
        <h1 className="font-display text-4xl text-cream leading-tight">Kudi</h1>
        <p className="text-muted text-sm mt-2">Your money, out loud.</p>
      </div>

      <div className="flex-1 space-y-4">
        <Field label="Full name" value={form.fullName} onChange={update('fullName')} placeholder="Amina Bello" />
        <Field label="Phone number" value={form.phone} onChange={update('phone')} placeholder="080..." type="tel" />
        <Field label="Email (optional)" value={form.email} onChange={update('email')} placeholder="amina@email.com" type="email" />

        <div>
          <label className="text-muted text-xs mb-2 block">Preferred language</label>
          <div className="flex gap-2">
            {[
              { key: 'en', label: 'English' },
              { key: 'yo', label: 'Yorùbá' },
              { key: 'pcm', label: 'Pidgin' },
            ].map((l) => (
              <button
                key={l.key}
                onClick={() => setForm((f) => ({ ...f, language: l.key }))}
                className={`flex-1 py-2.5 rounded-xl text-sm border transition-colors ${
                  form.language === l.key
                    ? 'bg-amber/15 border-amber text-amber'
                    : 'border-surface-line text-muted'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="text-coral text-xs">{error}</p>}
      </div>

      <button
        onClick={handleContinue}
        className="h-13 py-3.5 rounded-2xl bg-amber text-ink font-semibold"
      >
        Continue
      </button>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="text-muted text-xs mb-1.5 block">{label}</label>
      <input
        {...props}
        className="w-full bg-surface-raised border border-surface-line rounded-xl px-4 py-3 text-cream placeholder:text-muted/50 text-sm focus:border-amber/50 transition-colors"
      />
    </div>
  );
}
