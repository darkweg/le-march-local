import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Currency = "XAF" | "USD" | "EUR" | "NGN";

export const currencyMeta: Record<Currency, { symbol: string; label: string; rateFromXAF: number; locale: string }> = {
  XAF: { symbol: "FCFA", label: "XAF (CFA Francs)", rateFromXAF: 1, locale: "fr-FR" },
  USD: { symbol: "$", label: "USD ($)", rateFromXAF: 1 / 600, locale: "en-US" },
  EUR: { symbol: "€", label: "EUR (€)", rateFromXAF: 1 / 656, locale: "fr-FR" },
  NGN: { symbol: "₦", label: "NGN (₦)", rateFromXAF: 2.5, locale: "en-NG" },
};

const KEY = "afroboutique_currency";

type Ctx = { currency: Currency; setCurrency: (c: Currency) => void };
const CurrencyContext = createContext<Ctx>({ currency: "XAF", setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setLocal] = useState<Currency>("XAF");
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY) as Currency | null;
      if (v) setLocal(v);
    } catch {}
  }, []);
  const setCurrency = (c: Currency) => {
    setLocal(c);
    try { localStorage.setItem(KEY, c); } catch {}
  };
  // useState + provider via createElement to avoid JSX in .ts
  return require("react").createElement(CurrencyContext.Provider, { value: { currency, setCurrency } }, children);
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

export function formatPrice(xaf: number, currency: Currency): string {
  const m = currencyMeta[currency];
  const val = xaf * m.rateFromXAF;
  if (currency === "XAF") {
    return new Intl.NumberFormat("fr-FR").format(Math.round(val)) + " FCFA";
  }
  const n = new Intl.NumberFormat(m.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
  return currency === "USD" || currency === "NGN" ? `${m.symbol}${n}` : `${n} ${m.symbol}`;
}

export function useFormatPrice() {
  const { currency } = useCurrency();
  return (xaf: number) => formatPrice(xaf, currency);
}
