// src/store/useConversationStore.js
import { create } from 'zustand';

export const useConversationStore = create((set, get) => ({
  messages: [], // { role: 'user' | 'kudi', text, id }
  isListening: false,
  isThinking: false,
  pendingAction: null, // { action, amount_kobo, recipient_ref, goal_ref, reply_text } — awaiting PIN
  notifications: [], // proactive messages, e.g. salary landed

  addMessage: (role, text) =>
    set((state) => ({
      messages: [...state.messages, { role, text, id: crypto.randomUUID() }],
    })),

  setListening: (val) => set({ isListening: val }),
  setThinking: (val) => set({ isThinking: val }),

  setPendingAction: (decision) => set({ pendingAction: decision }),
  clearPendingAction: () => set({ pendingAction: null }),

  pushNotification: (n) =>
    set((state) => ({ notifications: [...state.notifications, { ...n, id: crypto.randomUUID() }] })),

  dismissNotification: (id) =>
    set((state) => ({ notifications: state.notifications.filter((n) => n.id !== id) })),
}));
