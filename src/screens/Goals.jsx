// src/screens/Goals.jsx
import { Target } from 'lucide-react';

export default function Goals({ goals = [] }) {
  return (
    <div className="h-full px-6 pt-2 pb-6">
      <h2 className="font-display text-2xl text-cream mb-1">Goals</h2>
      <p className="text-muted text-sm mb-6">Tell Kudi what you're saving for — goals appear here.</p>

      {goals.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center gap-3 pt-16">
          <div className="w-14 h-14 rounded-2xl bg-surface-raised border border-surface-line flex items-center justify-center">
            <Target size={22} className="text-amber" />
          </div>
          <p className="text-muted text-sm max-w-[220px]">
            No goals yet. Try saying "Kudi, help me save for my rent."
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.currentAmountKobo / g.targetAmountKobo) * 100));
            return (
              <div key={g._id} className="bg-surface-raised border border-surface-line rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-cream text-sm font-medium">{g.name}</p>
                  <span className="text-amber text-xs">{pct}%</span>
                </div>
                <div className="h-2 bg-surface-line rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-amber rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <p className="text-muted text-xs">
                  ₦{(g.currentAmountKobo / 100).toLocaleString()} of ₦{(g.targetAmountKobo / 100).toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
