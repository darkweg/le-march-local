import * as React from "react";
// Pseudo QR code: deterministic mosaic generated from a seed string.
export function MockQR({ value, size = 180 }: { value: string; size?: number }) {
  const cells = 21;
  // simple hash
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rng = (i: number) => {
    let x = (h ^ (i * 374761393)) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 1274126177);
    return ((x ^ (x >>> 16)) >>> 0) / 0xffffffff;
  };
  const cell = size / cells;
  const rects: React.ReactElement[] = [];
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const isFinder =
        (x < 7 && y < 7) || (x >= cells - 7 && y < 7) || (x < 7 && y >= cells - 7);
      const on = isFinder
        ? !((x > 0 && x < 6 && y > 0 && y < 6) && !(x > 1 && x < 5 && y > 1 && y < 5))
        : rng(y * cells + x) > 0.55;
      if (on) rects.push(<rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} />);
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="bg-white" aria-label={`QR ${value}`}>
      <rect width={size} height={size} fill="white" />
      <g fill="black">{rects}</g>
    </svg>
  );
}
