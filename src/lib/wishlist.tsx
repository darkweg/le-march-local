import { createContext, useContext, useState, useCallback, useSyncExternalStore, type ReactNode } from "react";

export type WishlistItem = { id: string; nom: string; image: string; prix: number };

type WishlistStore = {
  items: WishlistItem[];
  toggle: (item: WishlistItem) => void;
  has: (id: string) => boolean;
};

let items: WishlistItem[] = [];
const listeners = new Set<() => void>();

function notify() { listeners.forEach((l) => l()); }
function subscribe(l: () => void) { return (listeners.add(l), () => listeners.delete(l)); }
function getSnapshot() { return items; }

export function useWishlist() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    items: snapshot,
    toggle: (item: WishlistItem) => {
      if (items.find((i) => i.id === item.id)) {
        items = items.filter((i) => i.id !== item.id);
      } else {
        items = [...items, item];
      }
      notify();
    },
    has: (id: string) => snapshot.some((i) => i.id === id),
  };
}
