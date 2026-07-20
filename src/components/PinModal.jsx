// src/components/PinModal.jsx
import { useState } from 'react';
import { X } from 'lucide-react';

export default function PinModal({ decision, onConfirm, onCancel, error }) {
  const [pin, setPin] = useState('');

  if (!decision) return null;

  const isTransfer = decision.action === 'transfer';
  const amountNaira = decision.amount_kobo ? (decision.amount_kobo / 100).toLocaleString() : null;

  const handleDigit = (d) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    if (next.length === 4) {
      setTimeout(() => onConfirm(next), 150);
    }
  };

  return (
    <div className="absolute inset-0 z-30 bg-paper/95 backdrop-blur-md flex flex-col px-6 pt-10 pb-8 animate-[fadeIn_0.2s_ease]">
      <button
        onClick={onCancel}
        aria-label="Cancel"
        className="self-end text-muted hover:text-cream transition-colors"
      >
        <X size={22} />
      </button>

      <div className="flex-1 flex flex-col items-center justify-center gap-6 -mt-8">
        <div className="text-center space-y-2">
          <p className="text-muted text-sm">
            {isTransfer ? 'Confirm transfer' : 'Confirm this action'}
          </p>
          {amountNaira && (
            <p className="font-display text-4xl text-cream">₦{amountNaira}</p>
          )}
          {decision.recipient_ref && (
            <p className="text-amber text-sm">to {decision.recipient_ref}</p>
          )}
          <p className="text-muted text-xs max-w-[240px] mx-auto pt-2">{decision.reply_text}</p>
        </div>

        {/* PIN dots */}
        <div className="flex gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-3.5 h-3.5 rounded-full border transition-colors ${
                i < pin.length ? 'bg-amber border-amber' : 'border-surface-line'
              }`}
            />
          ))}
        </div>

        {error && <p className="text-coral text-xs">{error}</p>}
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-3 px-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((key, i) =>
          key === '' ? (
            <div key={i} />
          ) : (
            <button
              key={i}
              onClick={() => (key === 'del' ? setPin((p) => p.slice(0, -1)) : handleDigit(key))}
              className="h-14 rounded-2xl bg-surface-raised border border-surface-line text-cream text-lg font-medium active:bg-surface-line transition-colors"
            >
              {key === 'del' ? '⌫' : key}
            </button>
          )
        )}
      </div>
    </div>
  );
}
