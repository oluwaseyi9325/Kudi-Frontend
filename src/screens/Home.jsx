// src/screens/Home.jsx
import { useEffect, useRef, useState } from 'react';
import { Send, Bell } from 'lucide-react';
import MicButton from '../components/MicButton';
import PinModal from '../components/PinModal';
import { useUserStore } from '../store/useUserStore';
import { useConversationStore } from '../store/useConversationStore';
import { conversation, auth, actions, notifications as notificationsApi } from '../lib/api';

export default function Home() {
  const { user, account } = useUserStore();
  const {
    messages,
    isListening,
    isThinking,
    addMessage,
    setListening,
    setThinking,
    pendingAction,
    setPendingAction,
    clearPendingAction,
    notifications,
    pushNotification,
    dismissNotification,
  } = useConversationStore();

  const [textInput, setTextInput] = useState('');
  const [pinError, setPinError] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const feedRef = useRef(null);

  // Poll for proactive Kudi messages (e.g. "salary landed") — Moment 2
  useEffect(() => {
    if (!user?.id) return;
    const interval = setInterval(async () => {
      try {
        const { messages: incoming } = await notificationsApi.poll(user.id);
        incoming.forEach((n) => {
          if (n.trigger === 'salary_landed') {
            const amount = (n.amount_kobo / 100).toLocaleString();
            pushNotification({ text: `Your salary just landed — ₦${amount}` });
            addMessage('kudi', `Your salary just landed — ₦${amount}. Here's what's already committed…`);
          }
        });
      } catch {
        // silent — polling, no need to surface transient network errors
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [user?.id]);

  useEffect(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleDecision = (decision) => {
    addMessage('kudi', decision.reply_text);
    if (decision.action === 'transfer' || decision.action === 'create_goal') {
      setPendingAction(decision);
    }
  };

  const handleSendText = async () => {
    if (!textInput.trim()) return;
    const text = textInput;
    setTextInput('');
    addMessage('user', text);
    setThinking(true);
    try {
      const { decision } = await conversation.sendText({ userId: user.id, text });
      handleDecision(decision);
    } catch {
      addMessage('kudi', "I couldn't reach the server just now — try again in a moment.");
    } finally {
      setThinking(false);
    }
  };

  const handleMicPress = async () => {
    if (isListening) {
      mediaRecorderRef.current?.stop();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setListening(false);
        setThinking(true);
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const formData = new FormData();
        formData.append('userId', user.id);
        formData.append('audio', blob, 'voice.webm');
        try {
          const { decision, transcript, audio_base64 } = await conversation.sendAudio(formData);
          addMessage('user', transcript);
          handleDecision(decision);
          if (audio_base64) {
            const audio = new Audio(`data:audio/mpeg;base64,${audio_base64}`);
            audio.play().catch(() => {});
          }
        } catch {
          addMessage('kudi', "I couldn't hear that — check your connection and try again.");
        } finally {
          setThinking(false);
        }
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setListening(true);
    } catch {
      addMessage('kudi', 'I need microphone access to listen — check your browser permissions.');
    }
  };

  const handleConfirmPin = async (pin) => {
    setPinError(null);
    try {
      const { actionToken } = await auth.verifyPin({ userId: user.id, pin });
      const decision = pendingAction;

      if (decision.action === 'transfer') {
        await actions.transfer(
          {
            userId: user.id,
            recipientRef: decision.recipient_ref,
            amountKobo: decision.amount_kobo,
            narration: 'Kudi transfer',
          },
          actionToken
        );
        addMessage('kudi', `Done — sent to ${decision.recipient_ref}.`);
      } else if (decision.action === 'create_goal') {
        await actions.createGoal(
          {
            userId: user.id,
            name: decision.goal_ref,
            targetAmountKobo: decision.amount_kobo,
            recurringAmountKobo: decision.amount_kobo,
            sourceAccountNumber: account?.reservedAccountNumber,
          },
          actionToken
        );
        addMessage('kudi', `Your goal "${decision.goal_ref}" is set up.`);
      }
      clearPendingAction();
    } catch (err) {
      setPinError(err.response?.data?.error || 'Incorrect PIN — try again.');
    }
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* Balance header */}
      <div className="px-6 pb-4">
        <p className="text-muted text-xs">Available balance</p>
        <p className="font-display text-2xl text-cream mt-0.5">
          ₦{account?.balanceKobo != null ? (account.balanceKobo / 100).toLocaleString() : '—'}
        </p>
      </div>

      {/* Proactive notifications */}
      {notifications.length > 0 && (
        <div className="px-6 pb-3 space-y-2">
          {notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => dismissNotification(n.id)}
              className="w-full flex items-center gap-2 bg-mint/10 border border-mint/30 rounded-xl px-3 py-2.5 text-left"
            >
              <Bell size={14} className="text-mint shrink-0" />
              <span className="text-mint text-xs">{n.text}</span>
            </button>
          ))}
        </div>
      )}

      {/* Conversation feed */}
      <div ref={feedRef} className="flex-1 overflow-y-auto kudi-scroll px-6 space-y-3 pb-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center gap-2 pb-20">
            <p className="text-muted text-sm max-w-[220px]">
              Ask Kudi anything — "how should I pay my rent?" or "send ₦5,000 to Mummy."
            </p>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                m.role === 'user'
                  ? 'bg-amber text-ink rounded-br-md'
                  : 'bg-surface-raised text-cream rounded-bl-md border border-surface-line'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Mic + text input */}
      <div className="px-6 pb-4 flex flex-col items-center gap-4">
        <MicButton isListening={isListening} isThinking={isThinking} onPress={handleMicPress} />
        <div className="w-full flex items-center gap-2">
          <input
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendText()}
            placeholder="Or type to Kudi…"
            className="flex-1 bg-surface-raised border border-surface-line rounded-full px-4 py-2.5 text-sm text-cream placeholder:text-muted/50"
          />
          <button
            onClick={handleSendText}
            aria-label="Send"
            className="w-10 h-10 rounded-full bg-surface-raised border border-surface-line flex items-center justify-center shrink-0"
          >
            <Send size={16} className="text-amber" />
          </button>
        </div>
      </div>

      <PinModal
        decision={pendingAction}
        onConfirm={handleConfirmPin}
        onCancel={() => {
          clearPendingAction();
          setPinError(null);
        }}
        error={pinError}
      />
    </div>
  );
}
