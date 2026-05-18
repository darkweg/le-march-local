import { Heart, Play } from "lucide-react";
import { shortVideos } from "@/lib/marketplace";

export function TikTokFeed() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="flex items-end justify-between mb-5">
        <div>
          <div className="text-xs uppercase tracking-widest text-clay">Chop & Show</div>
          <h2 className="text-2xl sm:text-3xl font-display text-primary">Ils ont filmé leurs plats</h2>
        </div>
        <span className="text-xs text-muted-foreground hidden sm:block">Contenu authentique de la communauté</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {shortVideos.map((v) => (
          <div key={v.id} className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer border border-border">
            <img src={v.thumb} alt={v.caption} className="size-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute top-2 right-2 size-8 rounded-full bg-white/20 backdrop-blur grid place-items-center text-white">
              <Play className="size-3.5 fill-white" />
            </div>
            <div className="absolute bottom-2 left-2 right-2 text-white text-[11px] leading-tight">
              <div className="font-semibold">{v.author}</div>
              <div className="opacity-90 line-clamp-2">{v.caption}</div>
              <div className="mt-1 flex items-center gap-2 opacity-90">
                <Heart className="size-3 fill-white" /> {v.likes}
                <span className="text-[10px] opacity-70">· {v.resto}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
