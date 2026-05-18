import { Globe } from "lucide-react";
import { currencyMeta, useCurrency, type Currency } from "@/lib/currency";

export function CurrencySwitcher({ compact = false }: { compact?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className={`inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 text-xs ${compact ? "" : "shrink-0"}`}>
      <Globe className="size-3.5 text-clay" />
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        className="bg-transparent outline-none text-xs font-medium pr-1 cursor-pointer"
        aria-label="Devise"
      >
        {(Object.keys(currencyMeta) as Currency[]).map((c) => (
          <option key={c} value={c}>{currencyMeta[c].label}</option>
        ))}
      </select>
    </label>
  );
}
