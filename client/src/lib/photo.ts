/**
 * Responsive photo sources: `/images/x` → WebP at 480, 800 and 1200 px wide, so a phone
 * downloads a ~15 KB file instead of the full-size original.
 */
export function photo(base: string, sizes = '(min-width: 1024px) 33vw, 100vw') {
  return {
    src: `${base}-800.webp`,
    srcSet: `${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1200.webp 1200w`,
    sizes,
  };
}
