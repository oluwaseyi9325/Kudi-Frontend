// src/components/MicButton.jsx
import { Mic, Loader2 } from 'lucide-react';

export default function MicButton({ isListening, isThinking, onPress }) {
  return (
    <div className="relative flex items-center justify-center w-40 h-40">
      {isListening && (
        <>
          <span className="absolute inset-0 rounded-full bg-amber/30 animate-breathe" />
          <span className="absolute inset-0 rounded-full bg-amber/20 animate-breatheSlow" />
        </>
      )}
      <button
        onClick={onPress}
        disabled={isThinking}
        aria-label={isListening ? 'Stop listening' : 'Talk to Kudi'}
        className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
          isListening
            ? 'bg-amber shadow-[0_0_40px_rgba(232,169,77,0.5)] scale-105'
            : 'bg-surface-raised border border-surface-line hover:border-amber/40'
        } disabled:opacity-60`}
      >
        {isThinking ? (
          <Loader2 size={30} className="text-cream animate-spin" />
        ) : (
          <Mic size={30} className={isListening ? 'text-ink' : 'text-cream'} strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
