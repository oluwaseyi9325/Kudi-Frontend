// src/screens/People.jsx
import { useState } from 'react';
import { UserPlus, X } from 'lucide-react';
import { useUserStore } from '../store/useUserStore';
import { beneficiaries as beneficiariesApi } from '../lib/api';

export default function People({ list = [], onAdded }) {
  const { user } = useUserStore();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ nickname: '', accountNumber: '', bankCode: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAdd = async () => {
    if (!form.nickname || !form.accountNumber || !form.bankCode) {
      setError('Fill in all fields.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await beneficiariesApi.add({ userId: user.id, ...form });
      setForm({ nickname: '', accountNumber: '', bankCode: '' });
      setShowAdd(false);
      onAdded?.();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not verify that account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full px-6 pt-2 pb-6 relative">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display text-2xl text-cream">People</h2>
        <button
          onClick={() => setShowAdd(true)}
          aria-label="Add beneficiary"
          className="w-9 h-9 rounded-full bg-amber/15 border border-amber/30 flex items-center justify-center"
        >
          <UserPlus size={16} className="text-amber" />
        </button>
      </div>
      <p className="text-muted text-sm mb-6">Saved people Kudi can send money to.</p>

      {list.length === 0 ? (
        <p className="text-muted text-sm text-center pt-16">
          No one saved yet. Add someone to start sending by voice.
        </p>
      ) : (
        <div className="space-y-2">
          {list.map((b) => (
            <div
              key={b._id}
              className="flex items-center gap-3 bg-surface-raised border border-surface-line rounded-2xl p-3.5"
            >
              <div className="w-10 h-10 rounded-full bg-amber/15 flex items-center justify-center text-amber font-medium text-sm shrink-0">
                {b.nickname.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-cream text-sm font-medium truncate">{b.nickname}</p>
                <p className="text-muted text-xs truncate">{b.fullName} · {b.bankName}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div className="absolute inset-0 bg-paper/95 backdrop-blur-md px-6 pt-8 pb-6 flex flex-col">
          <button
            onClick={() => setShowAdd(false)}
            aria-label="Close"
            className="self-end text-muted hover:text-cream mb-6"
          >
            <X size={22} />
          </button>
          <h3 className="font-display text-xl text-cream mb-1">Add someone</h3>
          <p className="text-muted text-xs mb-6">
            We'll verify the account name with Monnify before saving — never trust a typed name.
          </p>

          <div className="space-y-4 flex-1">
            <Field
              label="Nickname"
              placeholder="Mummy, Landlord, Ada…"
              value={form.nickname}
              onChange={(e) => setForm((f) => ({ ...f, nickname: e.target.value }))}
            />
            <Field
              label="Account number"
              placeholder="0123456789"
              value={form.accountNumber}
              onChange={(e) => setForm((f) => ({ ...f, accountNumber: e.target.value }))}
            />
            <Field
              label="Bank code"
              placeholder="058 (GTBank), 044 (Access)…"
              value={form.bankCode}
              onChange={(e) => setForm((f) => ({ ...f, bankCode: e.target.value }))}
            />
            {error && <p className="text-coral text-xs">{error}</p>}
          </div>

          <button
            onClick={handleAdd}
            disabled={loading}
            className="h-13 py-3.5 rounded-2xl bg-amber text-ink font-semibold disabled:opacity-40"
          >
            {loading ? 'Verifying…' : 'Verify & save'}
          </button>
        </div>
      )}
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
