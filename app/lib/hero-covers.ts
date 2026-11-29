import type { CSSProperties } from "react";

/**
 * Same crop and fixed cover as the original inline backgrounds.
 * AVIF files are the source dimensions, so the hero stays sharp.
 * The URL stays on the element that paints it. A preload or shared
 * stylesheet is fetched again when Next prefetches that route from other pages.
 */
const cover = {
  backgroundAttachment: "fixed",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
} as const satisfies CSSProperties;

function coverStyle(url: string): CSSProperties {
  return { ...cover, backgroundImage: `url("${url}")` };
}

export const heroCoverStyle = {
  building: coverStyle("/images/branding/TheUrologyPlaceBuilding.avif"),
  building2: coverStyle("/images/branding/TheUrologyPlaceBuilding2.avif"),
  sunset: coverStyle("/images/enlarged%20prostate/sunset.avif"),
} as const;
