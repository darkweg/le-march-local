import { createContext, useContext, useState, useCallback, useSyncExternalStore, type ReactNode } from "react";

export type CartItem = {
  id: string;
  nom: string;
  prix: number;
  image: string;
  qty: number;
};

type CartStore = {
  items: CartItem[];
  add: (item: Omit<CartItem, "qty">) => void;
  remove: (id: string) => void;
  updateQty: (id: string, delta: number) => void;
  clear: () => void;
};

let items: CartItem[] = [];
const listeners = new Set<() => void>();

function notify() { listeners.forEach((l) => l()); }

function subscribe(l: () => void) { listeners.add(l); return () => listeners.delete(l); }
function getSnapshot() { return items; }

const store: CartStore = {
  get items() { return items; },
  add: (item) => {
    const existing = items.find((c) => c.id === item.id);
    if (existing) { existing.qty++; } else { items = [...items, { ...item, qty: 1 }]; }
    notify();
  },
  remove: (id) => { items = items.filter((c) => c.id !== id); notify(); },
  updateQty: (id, delta) => {
    const item = items.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) items = items.filter((c) => c.id !== id);
    notify();
  },
  clear: () => { items = []; notify(); },
};

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    items: snapshot,
    add: store.add,
    remove: store.remove,
    updateQty: store.updateQty,
    clear: store.clear,
    get total() { return snapshot.reduce((s, i) => s + i.prix * i.qty, 0); },
    get count() { return snapshot.reduce((s, i) => s + i.qty, 0); },
  };
}
