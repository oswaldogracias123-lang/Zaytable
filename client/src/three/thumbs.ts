// Pre-rendered stills of each 3D dish (client/public/thumbs), so menus show pictures
// instantly without downloading any 3D. Re-render them when a model changes.
export const ASSET_VERSION = '3';

export const thumbUrl = (name?: string) => (name ? `/thumbs/${name}.webp?v=${ASSET_VERSION}` : null);

export function useThumb(name?: string) {
  return thumbUrl(name);
}
