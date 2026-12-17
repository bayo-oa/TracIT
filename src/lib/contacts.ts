"use client";
import { useMemo, useSyncExternalStore } from "react";

export type Contact = { id: string; name: string; phone: string; relationship: string; selected: boolean };

const KEY = "safetrack.contacts";
const EVENT = "safetrack:contacts";

function subscribe(notify: () => void) {
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", notify);
  };
}

function read() {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

// Stored only in this browser until the backend is added in Step 9.
export function useContacts() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const contacts = useMemo<Contact[]>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }, [raw]);

  function save(next: Contact[]) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT));
      return true;
    } catch {
      return false;
    }
  }
  return { contacts, save };
}

// Returns digits in international format for wa.me links, or null if invalid.
export function toWhatsApp(input: string) {
  let n = input.replace(/[\s()-]/g, "");
  if (/^0\d{10}$/.test(n)) n = "+234" + n.slice(1); // local Nigerian number
  return /^\+[1-9]\d{9,14}$/.test(n) ? n.slice(1) : null;
}
