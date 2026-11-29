import type { NextConfig } from "next";
import { THORNE_DISPENSARY_URL } from "./app/lib/external-links";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/privacy-policy",
        destination: "/patient-resources/privacy-policy-hipaa",
        permanent: false,
      },
      {
        source: "/patient-resources/order-supplements",
        destination: THORNE_DISPENSARY_URL,
        permanent: true,
      },
      {
        source: "/men/prostate-cancer/transperineal-prostate-biopsy",
        destination: "/men/prostate-cancer/psa-transperineal-prostate-biopsy",
        permanent: true,
      },
      {
        source: "/clinical-research/overactive-bladder",
        destination: "/clinical-research/urinary-incontinence-studies",
        permanent: true,
      },
      {
        source: "/clinical-research/renal-studies",
        destination: "/clinical-research/hypertension-studies",
        permanent: true,
      },
      {
        // Vanity URL for PAE (case-insensitive: /PAE, /pae, etc.)
        source: "/:pae([Pp][Aa][Ee])",
        destination: "/men/enlarged-prostate/prostatic-artery-embolization",
        permanent: true,
      },
      {
        source: "/urolift",
        destination: "/men/enlarged-prostate/urolift",
        permanent: true,
      },
      {
        source: "/low-testosterone",
        destination: "/men/low-testosterone",
        permanent: true,
      },
    ];
  },
  async headers() {
    const optimizedHero = [
      "/images/branding/TheUrologyPlaceBuilding.avif",
      "/images/branding/TheUrologyPlaceBuilding2.avif",
      "/images/enlarged prostate/sunset.avif",
      "/images/enlarged%20prostate/sunset.avif",
    ].map((source) => ({
      source,
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=604800, stale-while-revalidate=86400",
        },
      ],
    }));
    return [
      {
        source: "/studio",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/studio/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      ...optimizedHero,
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
  },
  compiler: {
    // Lets Next compile styled-components the same way for app + transpiled Sanity packages,
    // avoiding duplicate ThemeProvider / useTheme context from split SC bundles.
    styledComponents: true,
  },
  transpilePackages: [
    "sanity",
    "@sanity/ui",
    "next-sanity",
    "@sanity/vision",
  ],
};

export default nextConfig;
