import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase environment variables are missing.');
}

export const STAY_SIGNED_IN_KEY = 're-portal:stay-signed-in';

export function getStaySignedInPreference(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(STAY_SIGNED_IN_KEY) !== '0';
  } catch {
    return true;
  }
}

export function setStaySignedInPreference(staySignedIn: boolean) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STAY_SIGNED_IN_KEY, staySignedIn ? '1' : '0');
  } catch {
    /* Preference is best-effort; auth still works for this visit. */
  }
}

type AuthStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
};

const memoryStore = new Map<string, string>();

function readBrowserStore(store: Storage | undefined, key: string) {
  if (!store) return null;
  try {
    return store.getItem(key);
  } catch {
    return null;
  }
}

function writeBrowserStore(store: Storage | undefined, key: string, value: string) {
  if (!store) return;
  try {
    store.setItem(key, value);
  } catch {
    /* Ignore quota / private-mode write failures. */
  }
}

function clearBrowserStore(store: Storage | undefined, key: string) {
  if (!store) return;
  try {
    store.removeItem(key);
  } catch {
    /* Ignore storage access failures. */
  }
}

/** Persist auth in localStorage when stay-signed-in is on; otherwise sessionStorage. */
const authStorage: AuthStorage = {
  getItem(key) {
    if (typeof window === 'undefined') return memoryStore.get(key) ?? null;
    return readBrowserStore(window.localStorage, key) ?? readBrowserStore(window.sessionStorage, key) ?? memoryStore.get(key) ?? null;
  },
  setItem(key, value) {
    if (typeof window === 'undefined') {
      memoryStore.set(key, value);
      return;
    }
    const staySignedIn = getStaySignedInPreference();
    if (staySignedIn) {
      writeBrowserStore(window.localStorage, key, value);
      clearBrowserStore(window.sessionStorage, key);
    } else {
      writeBrowserStore(window.sessionStorage, key, value);
      clearBrowserStore(window.localStorage, key);
    }
    memoryStore.set(key, value);
  },
  removeItem(key) {
    memoryStore.delete(key);
    if (typeof window === 'undefined') return;
    clearBrowserStore(window.localStorage, key);
    clearBrowserStore(window.sessionStorage, key);
  },
};

export const supabase = createClient(
  supabaseUrl || 'https://example.supabase.co',
  supabaseKey || 'missing-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: authStorage,
    },
  }
);
