// src/screens/History.jsx
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

export default function History({ transactions = [] }) {
  return (
    <div className="h-full px-6 pt-2 pb-6">
      <h2 className="font-display text-2xl text-cream mb-1">History</h2>
      <p className="text-muted text-sm mb-6">Every transaction Kudi has handled.</p>

      {transactions.length === 0 ? (
        <p className="text-muted text-sm text-center pt-16">
          Nothing yet — transactions will show up here as they happen.
        </p>
      ) : (
        <div className="space-y-2">
          {transactions.map((t) => {
            const inbound = t.direction === 'inbound';
            return (
              <div
                key={t._id}
                className="flex items-center gap-3 bg-surface-raised border border-surface-line rounded-2xl p-3.5"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    inbound ? 'bg-mint/15' : 'bg-coral/15'
                  }`}
                >
                  {inbound ? (
                    <ArrowDownLeft size={15} className="text-mint" />
                  ) : (
                    <ArrowUpRight size={15} className="text-coral" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-cream text-sm font-medium truncate">
                    {t.counterpartyName || 'Unknown'}
                  </p>
                  <p className="text-muted text-xs truncate">{t.category || t.status}</p>
                </div>
                <p className={`text-sm font-medium shrink-0 ${inbound ? 'text-mint' : 'text-cream'}`}>
                  {inbound ? '+' : '-'}₦{(t.amountKobo / 100).toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
