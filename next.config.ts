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
      // Historical appointment URLs. The form lives on the treatment page.
      {
        source: "/men/enlarged-prostate/contact-us",
        destination: "/men/enlarged-prostate#contact-enlarged-prostate",
        permanent: true,
      },
      {
        source: "/men/enlarged-prostate/prostatic-artery-embolization/contact-us",
        destination: "/men/enlarged-prostate/prostatic-artery-embolization#men-pae-contact",
        permanent: true,
      },
      {
        source: "/men/male-sexual-dysfunction/contact-us",
        destination: "/men/male-sexual-dysfunction#contact-male-sexual-dysfunction",
        permanent: true,
      },
      {
        source: "/men/male-sexual-dysfunction/gainswave/contact-us",
        destination: "/men/male-sexual-dysfunction/gainswave#contact-gainswave",
        permanent: true,
      },
      {
        source: "/men/male-sexual-dysfunction/peyronies/contact-us",
        destination: "/men/male-sexual-dysfunction/peyronies#contact-peyronies",
        permanent: true,
      },
      {
        source: "/men/male-sexual-dysfunction/varicocele/contact-us",
        destination: "/men/male-sexual-dysfunction/varicocele#men-varicocele-contact",
        permanent: true,
      },
      {
        source: "/men/prostate-cancer/contact-us",
        destination: "/men/prostate-cancer#men-prostate-cancer-contact",
        permanent: true,
      },
      {
        source: "/men/prostate-cancer/prostate-biopsies/contact-us",
        destination:
          "/men/prostate-cancer/psa-transperineal-prostate-biopsy#men-prostate-biopsy-contact",
        permanent: true,
      },
      {
        source: "/men/prostate-cancer/robotic-prostatectomy/contact-us",
        destination:
          "/men/prostate-cancer/robotic-prostatectomy#men-robotic-prostatectomy-contact",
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
