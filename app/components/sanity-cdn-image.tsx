"use client";

import Image, { type ImageLoader } from "next/image";

/**
 * Resize a capped Sanity URL (`w` is the maximum). Smaller srcset candidates
 * stay proportional and are never larger than that cap or the original asset.
 */
const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  const cap = Number(url.searchParams.get("w"));
  const nextWidth =
    Number.isFinite(cap) && cap > 0 ? Math.min(width, cap) : width;
  const height = Number(url.searchParams.get("h"));
  if (Number.isFinite(height) && height > 0 && Number.isFinite(cap) && cap > 0) {
    url.searchParams.set(
      "h",
      String(Math.max(1, Math.round((height * nextWidth) / cap))),
    );
  }
  url.searchParams.set("w", String(Math.max(1, nextWidth)));
  url.searchParams.set("auto", "format");
  url.searchParams.set("q", String(quality ?? 80));
  if (!url.searchParams.get("fit")) url.searchParams.set("fit", "max");
  return url.toString();
};

type SanityCdnImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  fill?: boolean;
  width?: number;
  height?: number;
};

export function SanityCdnImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  loading,
  fetchPriority,
  fill = false,
  width,
  height,
}: SanityCdnImageProps) {
  if (fill) {
    return (
      <Image
        loader={sanityLoader}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={80}
        priority={priority}
        loading={priority ? undefined : loading}
        fetchPriority={priority ? undefined : fetchPriority}
        className={className}
      />
    );
  }

  return (
    <Image
      loader={sanityLoader}
      src={src}
      alt={alt}
      width={width ?? 1200}
      height={height ?? 675}
      sizes={sizes}
      quality={80}
      priority={priority}
      loading={priority ? undefined : loading}
      fetchPriority={priority ? undefined : fetchPriority}
      className={className}
    />
  );
}
