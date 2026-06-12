export function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Reliable placeholder photos via picsum.photos (always returns 200). */
export function imageUrl(id: number, width = 1200, height?: number) {
  const h = height ?? Math.round(width * 0.625);
  return `https://picsum.photos/id/${id}/${width}/${h}`;
}
