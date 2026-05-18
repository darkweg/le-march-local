import { Star, Flower2 } from "lucide-react";

export function UserRatingBadge({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-mustard/30 text-foreground px-2 py-0.5 text-[11px] font-semibold">
      <Star className="size-3 fill-mustard text-mustard" />
      {rating.toFixed(1)} <span className="font-normal opacity-70">({reviews} avis)</span>
    </span>
  );
}

export function MichelinBadge({ stars }: { stars: number }) {
  if (!stars) return null;
  return (
    <span className="inline-flex items-center gap-0.5 rounded-full bg-destructive/10 text-destructive px-2 py-0.5 text-[11px] font-semibold">
      {Array.from({ length: stars }).map((_, i) => (
        <Flower2 key={i} className="size-3 fill-destructive text-destructive" />
      ))}
      <span className="ml-0.5">Michelin {stars} Étoile{stars > 1 ? "s" : ""}</span>
    </span>
  );
}

export function DoubleRating({ rating, reviews, michelin }: { rating: number; reviews: number; michelin?: number }) {
  return (
    <div className="inline-flex flex-wrap gap-1">
      <UserRatingBadge rating={rating} reviews={reviews} />
      {michelin ? <MichelinBadge stars={michelin} /> : null}
    </div>
  );
}
