import { THORNE_DISPENSARY_URL } from "@/app/lib/external-links";
import { SITE_NAV_ITEMS, type SiteNavNode } from "@/app/lib/site-nav";

export type CategoryCard = {
  title: string;
  href: string;
  description: string;
  /** Public file path, before URL encoding. */
  imagePath: string;
  /** True when imagePath is the destination page's existing hero. */
  reusesDestinationHero: boolean;
  external: boolean;
};

export const CATEGORY_OVERVIEW_HREFS = [
  "/men",
  "/women",
  "/clinical-research",
  "/patient-resources",
] as const;

export type CategoryOverviewHref = (typeof CATEGORY_OVERVIEW_HREFS)[number];

/** Approved clinic photo used when a destination has no suitable hero. */
export const CATEGORY_CARD_FALLBACK_IMAGE =
  "/images/branding/TheUrologyPlaceBuilding.avif";

type CardMedia = {
  description: string;
  imagePath: string;
  reusesDestinationHero: boolean;
};

/**
 * Copy and imagery for overview cards. Destinations and titles come from
 * SITE_NAV_ITEMS. Descriptions are shortened from the published pages.
 * Image paths are the destination hero files, except the two fallbacks.
 */
const CARD_MEDIA: Record<string, CardMedia> = {
  "/men/mens-wellness": {
    description:
      "Sexual function and hormonal optimization with board-certified urologists in San Antonio.",
    imagePath: "/images/men/MenWellness.jpg",
    reusesDestinationHero: true,
  },
  "/men/vasectomy": {
    description:
      "No-scalpel, no-needle vasectomy in the office, with nitrous oxide available for comfort.",
    imagePath: "/images/vasectomy/photo-1449177009399-be6867ef0505-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/men/prostate-cancer": {
    description:
      "Robotic prostatectomy, TULSA-PRO, radiation planning, nuclear medicine, Vanquish water vapor therapy, and second opinions.",
    imagePath: "/images/prostate cancer/OR+PICTURE-2880w.JPG",
    reusesDestinationHero: true,
  },
  "/men/enlarged-prostate": {
    description:
      "Symptoms, staging, and treatment for benign prostatic hyperplasia, including iTind, Rezūm, laser treatment, UroLift, and prostatic artery embolization.",
    imagePath: "/images/enlarged prostate/sunset.avif",
    reusesDestinationHero: true,
  },
  "/men/bladder-cancer": {
    description:
      "Symptoms, risk factors, and treatment options, including Zusduri, BCG, and en bloc resection.",
    imagePath: "/images/bladder cancer/Blog_Post-Bladder_Cancer.webp",
    reusesDestinationHero: true,
  },
  "/men/adult-circumcision": {
    description:
      "In-office adult circumcision with local anesthesia and nitrous oxide. Telemedicine is available for out-of-town patients.",
    imagePath: "/images/adult circumcision/couple_smiling-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/men/hematuria": {
    description:
      "Evaluation when blood is visible in the urine or found on a routine urine test.",
    imagePath: "/images/men/pexels-photo-2280547-2880w.jpeg",
    reusesDestinationHero: true,
  },
  "/men/low-testosterone": {
    description:
      "Hormone evaluation and treatment for low testosterone, including fatigue, low energy, and reduced libido.",
    imagePath:
      "/images/hormone replacement therapy/photo-1491582990992-68ec88e070a3-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/men/male-sexual-dysfunction": {
    description:
      "Erectile dysfunction, Peyronie's disease, GAINSWave, and varicocele care in San Antonio.",
    imagePath:
      "/images/male sexual dysfunction/photo-1525206809752-65312b959c88-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/men/urinary-incontinence": {
    description:
      "Evaluation and treatment for stress, urge, and mixed incontinence, and for chronic urinary retention.",
    imagePath:
      "/images/urinary incontinence/photo-1501527022782-000a8cd28122-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/men/kidney-stones": {
    description: "Kidney stone treatment and prevention for patients in San Antonio.",
    imagePath: "/images/kidney stones/photo-1512615199361-5c7a110a8d11-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/women/hematuria": {
    description:
      "Evaluation when blood is visible in the urine or found on a routine urine test.",
    imagePath: "/images/men/pexels-photo-2280547-2880w.jpeg",
    reusesDestinationHero: true,
  },
  "/women/emsella-for-incontinence": {
    description:
      "A non-invasive treatment that strengthens the pelvic floor to help with urgency, frequency, and bladder leaks.",
    imagePath:
      "/images/emsella for incontinence/photo-1488778578932-0f84d315fcae-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/women/bulkamid-for-stress-incontinence": {
    description:
      "A one-time, 10–15 minute in-office procedure for stress urinary incontinence. No surgery, no mesh, and no incisions.",
    imagePath: "/images/branding/TheUrologyPlaceBuilding.avif",
    reusesDestinationHero: true,
  },
  "/women/hormone-replacement-therapy": {
    description:
      "Hormone evaluation and treatment for symptoms such as fatigue, sleeplessness, reduced libido, and mood changes.",
    imagePath:
      "/images/hormone replacement therapy/photo-1491582990992-68ec88e070a3-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/women/kidney-stones": {
    description: "Kidney stone treatment and prevention for patients in San Antonio.",
    imagePath: "/images/kidney stones/photo-1512615199361-5c7a110a8d11-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/clinical-research/prostate-cancer-studies": {
    description:
      "Prostate cancer clinical trials in San Antonio, including TULSA-PRO, PSMA PET scans, PYLARIFY, and water vapor ablation.",
    imagePath:
      "/images/prostate cancer studies/photo-1522308300961-fdb949cac8aa-58602788-2880w.png",
    reusesDestinationHero: true,
  },
  "/clinical-research/bladder-cancer-studies": {
    description:
      "Bladder cancer clinical trials at The Urology Place. Review open studies and eligibility, then contact the research team.",
    imagePath: "/images/bladder cancer/Blog_Post-Bladder_Cancer.webp",
    reusesDestinationHero: true,
  },
  "/clinical-research/urinary-incontinence-studies": {
    description:
      "Urge incontinence and bladder-control research at The Urology Place, including a study of the Revi ankle implant.",
    imagePath: "/images/overactive bladder studies/pexels-photo-1705093-2880w.jpeg",
    reusesDestinationHero: true,
  },
  "/clinical-research/bph-studies": {
    description:
      "Enlarged prostate (BPH) clinical trials, including a study comparing iTind and UroLift and research on pulsed field ablation.",
    imagePath: "/images/bph studies/pexels-photo-4194857-2880w.jpeg",
    reusesDestinationHero: true,
  },
  "/clinical-research/hypertension-studies": {
    description:
      "High blood pressure clinical trials for adults whose hypertension stays high despite blood pressure medication.",
    imagePath: "/images/kidney stones/photo-1512615199361-5c7a110a8d11-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/patient-resources/contact-us": {
    description:
      "Call or message The Urology Place in San Antonio to schedule a urology appointment or ask a question about care.",
    imagePath: "/images/branding/TheUrologyPlaceBuilding.avif",
    reusesDestinationHero: true,
  },
  "/patient-resources/physician-referral": {
    description:
      "Referring offices can send a patient referral or procedure authorization to The Urology Place in San Antonio.",
    imagePath:
      "/images/physician referral/businessman-using-a-computer-talking-on-the-mobile-phone-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/patient-resources/patient-portal": {
    description:
      "Sign in to the Elation Patient Passport to message The Urology Place, review records, and manage your care.",
    imagePath: "/images/patient portal/photo-1516321318423-f06f85e504b3-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/patient-resources/insurance": {
    description:
      "Insurance plans accepted at The Urology Place in San Antonio, including major PPO, HMO, Medicare, and Tricare options.",
    imagePath: "/images/insurance/photo-1521540124319-66c09f0d5999-2880w.jpg",
    reusesDestinationHero: true,
  },
  "/patient-resources/surgery-scheduling": {
    description:
      "How surgery is scheduled at The Urology Place, from insurance verification through written instructions and follow-up.",
    imagePath: "/images/prostate cancer/OR+PICTURE-2880w.JPG",
    reusesDestinationHero: true,
  },
  "/patient-resources/out-of-town-patients": {
    description:
      "Many patients visit from across the country for procedures with Dr. Naveen Kella in San Antonio.",
    imagePath: "/images/out of town patients/plane.jpg",
    reusesDestinationHero: true,
  },
  "/patient-resources/blog": {
    description:
      "Urology articles and patient education from the physicians at The Urology Place in San Antonio.",
    imagePath: CATEGORY_CARD_FALLBACK_IMAGE,
    reusesDestinationHero: false,
  },
  [THORNE_DISPENSARY_URL]: {
    description: "Order supplements through the practice Thorne dispensary.",
    imagePath: CATEGORY_CARD_FALLBACK_IMAGE,
    reusesDestinationHero: false,
  },
  "/patient-resources/appointment-policy": {
    description:
      "Missed appointment and late cancellation policy, including notice requirements and applicable fees.",
    imagePath: "/images/privacy policy hippa/Doctor-with-Patient-scaled.jpg",
    reusesDestinationHero: true,
  },
  "/patient-resources/privacy-policy-hipaa": {
    description:
      "Privacy Policy for The Urology Place website and services, including how information is handled.",
    imagePath: "/images/privacy policy hippa/Doctor-with-Patient-scaled.jpg",
    reusesDestinationHero: true,
  },
};

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function categoryChildren(categoryHref: string): readonly SiteNavNode[] {
  const item = SITE_NAV_ITEMS.find((entry) => entry.href === categoryHref);
  return item?.children ?? [];
}

function cardFromNavNode(node: SiteNavNode): CategoryCard {
  const media = CARD_MEDIA[node.href];
  return {
    title: node.label,
    href: node.href,
    description: media?.description ?? "",
    imagePath: media?.imagePath ?? CATEGORY_CARD_FALLBACK_IMAGE,
    reusesDestinationHero: media?.reusesDestinationHero ?? false,
    external: isExternalHref(node.href),
  };
}

/** Top-level destinations for one category overview, in navigation order. */
export function categoryOverviewCards(categoryHref: CategoryOverviewHref): CategoryCard[] {
  return categoryChildren(categoryHref).map(cardFromNavNode);
}

/**
 * Keep navigation-order cards, then append published top-level CMS services
 * that are not already listed. Nested treatments stay in the menu.
 */
export function mergeCategoryOverviewCards(
  categoryHref: CategoryOverviewHref,
  extras: readonly { title: string; href: string; description: string }[],
): CategoryCard[] {
  const cards = categoryOverviewCards(categoryHref);
  const seen = new Set(cards.map((card) => card.href));
  for (const extra of extras) {
    if (seen.has(extra.href)) continue;
    seen.add(extra.href);
    const media = CARD_MEDIA[extra.href];
    cards.push({
      title: extra.title,
      href: extra.href,
      description: extra.description,
      imagePath: media?.imagePath ?? CATEGORY_CARD_FALLBACK_IMAGE,
      reusesDestinationHero: media?.reusesDestinationHero ?? false,
      external: isExternalHref(extra.href),
    });
  }
  return cards;
}

/** Encode a public image path the same way existing hero and card images do. */
export function categoryCardImageSrc(imagePath: string): string {
  return encodeURI(imagePath).replace(/\+/g, "%2B");
}
