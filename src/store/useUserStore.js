// src/store/useUserStore.js
import { create } from 'zustand';

const STORAGE_KEY = 'kudi_session';

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (session) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

const initial = loadSession();

export const useUserStore = create((set) => ({
  token: initial?.token || null,
  user: initial?.user || null,
  account: initial?.account || null,

  setSession: (session) => {
    saveSession(session);
    set({ token: session.token, user: session.user, account: session.account || null });
  },

  logout: () => {
    saveSession(null);
    set({ token: null, user: null, account: null });
  },
}));
