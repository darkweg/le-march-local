import { useEffect, useRef, useState } from "react";
import { Camera, Upload, X, Image as ImageIcon, Search, Loader2, Check } from "lucide-react";
import { stockLibrary } from "@/lib/marketplace";
import { toast } from "sonner";

export type EditorCategory = "camerounaise" | "patisserie" | "international";

export function ImageEditorModal({
  open,
  onClose,
  onSave,
  category = "camerounaise",
  currentImage,
  aspect = 1, // 1 = square, 4/3 = wide
}: {
  open: boolean;
  onClose: () => void;
  onSave: (dataUrl: string) => void;
  category?: EditorCategory;
  currentImage?: string;
  aspect?: number;
}) {
  const [tab, setTab] = useState<"device" | "library">("device");
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setSelected(currentImage ?? null);
      setZoom(1);
      setRotation(0);
      setTab("device");
    }
  }, [open, currentImage]);

  if (!open) return null;

  const handleFile = (f?: File) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setSelected(reader.result as string);
    reader.readAsDataURL(f);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files?.[0]);
  };

  const lib = stockLibrary[category] ?? stockLibrary.camerounaise;
  const filtered = lib.filter((i) => i.alt.toLowerCase().includes(search.toLowerCase()));

  const save = () => {
    if (!selected) {
      toast.error("Sélectionnez d'abord une image");
      return;
    }
    setSaving(true);
    setTimeout(() => {
      onSave(selected);
      setSaving(false);
      toast.success("Illustration mise à jour");
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-card w-full max-w-3xl rounded-3xl border border-border shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
        <header className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Gestion média</div>
            <h2 className="font-display text-xl text-primary">Modifier l'illustration du produit</h2>
          </div>
          <button onClick={onClose} className="size-9 grid place-items-center rounded-full hover:bg-muted">
            <X className="size-4" />
          </button>
        </header>

        <div className="px-5 pt-4">
          <div className="inline-flex bg-muted rounded-full p-1 text-sm">
            <button
              onClick={() => setTab("device")}
              className={`px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 ${tab === "device" ? "bg-card shadow text-primary" : "text-foreground/60"}`}
            >
              <Upload className="size-3.5" /> Mon Appareil / Galerie
            </button>
            <button
              onClick={() => setTab("library")}
              className={`px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 ${tab === "library" ? "bg-card shadow text-primary" : "text-foreground/60"}`}
            >
              <ImageIcon className="size-3.5" /> Bibliothèque AfroBoutique
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-5 p-5 overflow-y-auto">
          <div>
            {tab === "device" ? (
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-border rounded-2xl p-8 text-center cursor-pointer hover:bg-muted/30 transition"
              >
                <div className="size-12 mx-auto rounded-2xl bg-mustard/30 grid place-items-center">
                  <Camera className="size-5 text-primary" />
                </div>
                <p className="mt-3 font-medium">Glissez une photo ici ou parcourez vos fichiers</p>
                <p className="text-xs text-muted-foreground mt-1">JPG, PNG · max 10 MB · ratio recommandé {aspect === 1 ? "1:1" : "4:3"}</p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <div className="mt-4 inline-flex items-center gap-2 text-xs text-clay">
                  <Camera className="size-3.5" /> Sur mobile : prise photo directe activée
                </div>
              </div>
            ) : (
              <div>
                <label className="relative block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Rechercher dans la bibliothèque…"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm"
                  />
                </label>
                <div className="mt-3 grid grid-cols-3 gap-2 max-h-72 overflow-y-auto">
                  {filtered.map((i) => (
                    <button
                      key={i.id}
                      onClick={() => setSelected(i.url)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition ${selected === i.url ? "border-primary ring-2 ring-primary/30" : "border-transparent hover:border-border"}`}
                    >
                      <img src={i.url} alt={i.alt} className="size-full object-cover" loading="lazy" />
                      {selected === i.url && (
                        <span className="absolute top-1 right-1 size-5 rounded-full bg-primary text-primary-foreground grid place-items-center">
                          <Check className="size-3" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground mt-2">
                  Catégorie : <strong>{category}</strong> · {filtered.length} photos pré-optimisées
                </p>
              </div>
            )}
          </div>

          {/* Crop preview */}
          <div className="flex flex-col">
            <div className="text-xs font-medium text-foreground/80 mb-2">Aperçu & cadrage ({aspect === 1 ? "1:1" : "4:3"})</div>
            <div
              className="relative bg-muted rounded-2xl overflow-hidden mx-auto"
              style={{ width: "100%", aspectRatio: aspect, maxWidth: 260 }}
            >
              {selected ? (
                <img
                  src={selected}
                  alt="aperçu"
                  className="absolute inset-0 size-full object-cover transition-transform"
                  style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
                />
              ) : (
                <div className="size-full grid place-items-center text-xs text-muted-foreground">
                  Aucune image sélectionnée
                </div>
              )}
              <div className="absolute inset-0 ring-2 ring-primary/40 rounded-2xl pointer-events-none" />
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs"><span>Zoom</span><span className="text-muted-foreground">{zoom.toFixed(2)}×</span></div>
                <input type="range" min={1} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(+e.target.value)} className="w-full accent-primary" />
              </div>
              <div>
                <div className="flex justify-between text-xs"><span>Rotation</span><span className="text-muted-foreground">{rotation}°</span></div>
                <input type="range" min={-180} max={180} step={1} value={rotation} onChange={(e) => setRotation(+e.target.value)} className="w-full accent-primary" />
              </div>
            </div>
          </div>
        </div>

        <footer className="p-5 border-t border-border flex items-center justify-between gap-3">
          <p className="text-[11px] text-muted-foreground">Ratio uniforme imposé — pas d'image déformée sur la boutique.</p>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 rounded-full text-sm border border-border hover:bg-muted">Annuler</button>
            <button
              onClick={save}
              disabled={!selected || saving}
              className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40 inline-flex items-center gap-2"
            >
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
              Enregistrer les modifications
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export function EditableProductImage({
  src,
  alt,
  category,
  aspect = 1,
  className = "",
  onChange,
}: {
  src: string;
  alt: string;
  category?: EditorCategory;
  aspect?: number;
  className?: string;
  onChange?: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(src);
  return (
    <>
      <div className={`relative group overflow-hidden ${className}`}>
        <img src={current} alt={alt} className="size-full object-cover" />
        <button
          onClick={() => setOpen(true)}
          className="absolute inset-0 grid place-items-center bg-black/55 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition cursor-pointer"
          aria-label="Changer l'image"
        >
          <div className="flex flex-col items-center gap-1.5">
            <Camera className="size-6" />
            <span className="text-xs font-semibold tracking-wide">Changer l'image</span>
          </div>
        </button>
      </div>
      <ImageEditorModal
        open={open}
        onClose={() => setOpen(false)}
        currentImage={current}
        category={category}
        aspect={aspect}
        onSave={(d) => { setCurrent(d); onChange?.(d); }}
      />
    </>
  );
}
