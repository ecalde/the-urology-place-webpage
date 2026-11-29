import { urlFor } from "@/lib/sanity";
import { sanityImageDimensions } from "@/app/lib/treatment-images";

type SanityImageSource = Parameters<typeof urlFor>[0];

function assetRef(image: SanityImageSource | null | undefined): string | undefined {
  if (image == null || typeof image !== "object") return undefined;
  const asset = (image as { asset?: unknown }).asset;
  if (asset == null || typeof asset !== "object") return undefined;
  const ref = (asset as { _ref?: unknown })._ref;
  return typeof ref === "string" && ref.length > 0 ? ref : undefined;
}

export type SanityImageRequest = {
  /** Largest width to request. Never exceeds the original asset width. */
  maxWidth: number;
  /** When set with fit crop, also caps the requested height. */
  maxHeight?: number;
  fit?: "crop" | "max";
};

export type BuiltSanityImage = {
  src: string;
  width: number;
  height: number;
};

/**
 * Build a Sanity CDN URL at a display size that does not upscale the asset.
 * `auto=format` lets the CDN return AVIF or WebP. Future documents use the
 * same path because callers pass the Sanity image object, not a one-off URL.
 */
export function buildSanityImage(
  image: SanityImageSource | null | undefined,
  request: SanityImageRequest,
): BuiltSanityImage | null {
  const ref = assetRef(image);
  if (!ref || !image) return null;
  const intrinsic = sanityImageDimensions(ref);
  const width = intrinsic
    ? Math.min(request.maxWidth, intrinsic.width)
    : request.maxWidth;
  if (!Number.isFinite(width) || width < 1) return null;

  const targetHeight = request.maxHeight
    ? Math.max(1, Math.round((request.maxHeight * width) / request.maxWidth))
    : intrinsic
      ? Math.max(1, Math.round((intrinsic.height * width) / intrinsic.width))
      : Math.max(1, Math.round(width * 0.75));
  const height =
    intrinsic && targetHeight > intrinsic.height ? intrinsic.height : targetHeight;
  const fit = request.fit ?? (request.maxHeight ? "crop" : "max");

  try {
    let builder = urlFor(image).width(width).fit(fit).auto("format").quality(80);
    if (request.maxHeight || fit === "crop") {
      builder = builder.height(height);
    }
    return { src: builder.url(), width, height };
  } catch {
    return null;
  }
}
