import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { seedTables, type RestoTable } from "@/lib/restaurant-data";
import { MockQR } from "@/components/MockQR";
import { Plus, Printer, Trash2 } from "lucide-react";

export const Route = createFileRoute("/tables")({
  head: () => ({ meta: [{ title: "Gestion des Tables — Le Bercail" }] }),
  component: TablesPage,
});

function TablesPage() {
  useRequireRole("/tables");
  const [tables, setTables] = useState<RestoTable[]>(seedTables);
  const [name, setName] = useState("");
  const [preview, setPreview] = useState<RestoTable | null>(seedTables[0]);

  const create = () => {
    if (!name.trim()) return;
    const t = { id: `t${Date.now()}`, nom: name.trim() };
    setTables((p) => [...p, t]);
    setPreview(t);
    setName("");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 grid lg:grid-cols-[1fr_1.1fr] gap-6">
        <section className="bg-card rounded-2xl border border-border p-6">
          <div className="text-xs uppercase tracking-widest text-clay">Salle · QR codes</div>
          <h1 className="text-2xl font-display text-primary mt-1">Gestion des Tables</h1>

          <div className="mt-5 flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Numéro / nom de la table"
              className="flex-1 rounded-xl border border-input bg-background px-4 py-2.5 text-sm"
            />
            <button
              onClick={create}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
            >
              <Plus className="size-4" /> Générer QR Code
            </button>
          </div>

          <ul className="mt-5 grid gap-2">
            {tables.map((t) => (
              <li
                key={t.id}
                onClick={() => setPreview(t)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer border ${
                  preview?.id === t.id ? "border-primary bg-primary/5" : "border-border bg-card"
                }`}
              >
                <span className="font-medium text-sm">{t.nom}</span>
                <div className="flex items-center gap-2">
                  <Link
                    to="/menu/$tableId"
                    params={{ tableId: t.id }}
                    className="text-xs px-3 py-1 rounded-full border border-border"
                  >
                    Tester scan
                  </Link>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setTables((p) => p.filter((x) => x.id !== t.id));
                    }}
                    className="size-8 grid place-items-center rounded-full hover:bg-destructive/10 text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="text-xs uppercase tracking-widest text-clay">Aperçu imprimable</div>
          <h2 className="text-2xl font-display text-primary">Carte de table</h2>
          {preview && (
            <div className="mt-4">
              <PrintCard table={preview} />
              <button
                onClick={() => window.print()}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-sm"
              >
                <Printer className="size-4" /> Télécharger / Imprimer
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function PrintCard({ table }: { table: RestoTable }) {
  const url = typeof window !== "undefined" ? `${window.location.origin}/menu/${table.id}` : `/menu/${table.id}`;
  return (
    <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-xl max-w-sm">
      <div className="bg-primary text-primary-foreground px-6 py-4 flex items-center gap-2">
        <span className="size-9 rounded-xl bg-accent text-accent-foreground grid place-items-center font-display">A</span>
        <div className="font-display text-xl">AfroBoutique <span className="opacity-60 text-sm font-sans">· Le Bercail</span></div>
      </div>
      <div className="p-6 grid place-items-center">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Scannez pour commander</div>
        <h3 className="font-display text-3xl text-primary mt-1">{table.nom}</h3>
        <div className="mt-4 p-3 bg-white rounded-2xl border border-border">
          <MockQR value={url} size={200} />
        </div>
        <div className="mt-3 text-[10px] text-center text-muted-foreground break-all">{url}</div>
      </div>
      <div className="px-6 py-3 bg-muted text-center text-xs text-muted-foreground">
        Paiement MoMo · Orange Money · Espèces
      </div>
    </div>
  );
}
