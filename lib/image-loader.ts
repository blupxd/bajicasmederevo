// next/image's loader: the photographs come from the copies scripts/resize-images.mjs makes before every
// build (public/img/<width>/...), not from Vercel's Image Optimization. Above the largest copy, and for
// anything that is not a WebP photograph (the SVG logos), the file is served as it is.
const WIDTHS = [400, 800, 1200, 1800]; // keep in step with scripts/resize-images.mjs

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!/^\/(gallery|assets)\/.*\.webp$/i.test(src)) return src;
  const w = WIDTHS.find((x) => x >= width);
  return w ? `/img/${w}${src}` : src;
}
