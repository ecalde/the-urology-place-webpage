import { THORNE_DISPENSARY_URL } from "@/app/lib/external-links";

export type SiteNavNode = {
  label: string;
  href: string;
  badgeLabel?: string;
  children?: SiteNavNode[];
};

export type SiteNavItem = {
  label: string;
  href?: string;
  badgeLabel?: string;
  children?: SiteNavNode[];
};

/**
 * Patient-facing navigation labels and destinations.
 * The navbar renders this tree. Breadcrumb names use the same labels.
 */
export const SITE_NAV_ITEMS: SiteNavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Men",
    href: "/men",
    children: [
      { label: "Men's Wellness", href: "/men/mens-wellness" },
      { label: "Vasectomy", href: "/men/vasectomy" },
      {
        label: "Prostate Cancer",
        href: "/men/prostate-cancer",
        children: [
          { label: "Robotic Prostatectomy", href: "/men/prostate-cancer/robotic-prostatectomy" },
          {
            label: "PSA / Transperineal Prostate Biopsy",
            href: "/men/prostate-cancer/psa-transperineal-prostate-biopsy",
          },
          {
            label: "Radiation Treatments",
            href: "/men/prostate-cancer/radiation-treatments",
            badgeLabel: "New",
            children: [
              {
                label: "Brachytherapy",
                href: "/men/prostate-cancer/radiation-treatments/brachytherapy",
                badgeLabel: "New",
              },
              {
                label: "Rectal Spacer",
                href: "/men/prostate-cancer/radiation-treatments/rectal-spacer",
                badgeLabel: "New",
              },
            ],
          },
          { label: "TULSA for Prostate", href: "/men/prostate-cancer/tulsa-for-prostate" },
          { label: "Nuclear Medicine", href: "/men/prostate-cancer/nuclear-medicine" },
          {
            label: "Vanquish (Water Vapor Ablation)",
            href: "/men/prostate-cancer/vanquish",
            badgeLabel: "New",
          },
        ],
      },
      {
        label: "Enlarged Prostate",
        href: "/men/enlarged-prostate",
        children: [
          { label: "iTind for Enlarged Prostate (BPH)", href: "/men/enlarged-prostate/itind" },
          { label: "Rezūm", href: "/men/enlarged-prostate/rezum" },
          { label: "Enlarged Prostate Laser Treatment", href: "/men/enlarged-prostate/laser-treatment" },
          { label: "UroLift", href: "/men/enlarged-prostate/urolift" },
          {
            label: "Prostatic Artery Embolization (PAE)",
            href: "/men/enlarged-prostate/prostatic-artery-embolization",
            badgeLabel: "New",
          },
        ],
      },
      {
        label: "Bladder Cancer",
        href: "/men/bladder-cancer",
        children: [
          {
            label: "Zusduri, BCG & En Block",
            href: "/men/bladder-cancer/zusduri-bcg-en-block",
            badgeLabel: "New",
          },
        ],
      },
      { label: "Adult Circumcision", href: "/men/adult-circumcision" },
      { label: "Hematuria", href: "/men/hematuria" },
      { label: "Low Testosterone", href: "/men/low-testosterone" },
      {
        label: "Male Sexual Dysfunction",
        href: "/men/male-sexual-dysfunction",
        children: [
          { label: "Peyronie's Disease", href: "/men/male-sexual-dysfunction/peyronies" },
          { label: "GAINSWave", href: "/men/male-sexual-dysfunction/gainswave" },
          {
            label: "Varicocele",
            href: "/men/male-sexual-dysfunction/varicocele",
            badgeLabel: "New",
          },
        ],
      },
      { label: "Urinary Incontinence", href: "/men/urinary-incontinence" },
      { label: "Kidney Stones", href: "/men/kidney-stones" },
    ],
  },
  {
    label: "Women",
    href: "/women",
    children: [
      { label: "Hematuria", href: "/women/hematuria" },
      { label: "Emsella for Incontinence", href: "/women/emsella-for-incontinence" },
      {
        label: "Bulkamid for Stress Incontinence",
        href: "/women/bulkamid-for-stress-incontinence",
      },
      {
        label: "Hormone Replacement Therapy",
        href: "/women/hormone-replacement-therapy",
      },
      { label: "Kidney Stones", href: "/women/kidney-stones" },
    ],
  },
  {
    label: "Clinical Research",
    href: "/clinical-research",
    children: [
      {
        label: "Prostate Cancer Studies",
        href: "/clinical-research/prostate-cancer-studies",
      },
      {
        label: "Bladder Cancer Studies",
        href: "/clinical-research/bladder-cancer-studies",
      },
      {
        label: "Urinary Incontinence Studies",
        href: "/clinical-research/urinary-incontinence-studies",
      },
      {
        label: "Benign Prostatic Hyperplasia (BPH) Studies",
        href: "/clinical-research/bph-studies",
      },
      {
        label: "Hypertension Studies",
        href: "/clinical-research/hypertension-studies",
      },
    ],
  },
  {
    label: "Patient Resources",
    href: "/patient-resources",
    children: [
      { label: "Contact Us", href: "/patient-resources/contact-us" },
      { label: "Physician Referral", href: "/patient-resources/physician-referral" },
      { label: "Patient Portal", href: "/patient-resources/patient-portal" },
      { label: "Insurance", href: "/patient-resources/insurance" },
      { label: "Surgery Scheduling", href: "/patient-resources/surgery-scheduling" },
      { label: "Out of Town Patients", href: "/patient-resources/out-of-town-patients" },
      { label: "Blog", href: "/patient-resources/blog" },
      { label: "Order Supplements", href: THORNE_DISPENSARY_URL },
      { label: "Appointment Policy", href: "/patient-resources/appointment-policy" },
      { label: "Privacy Policy HIPAA", href: "/patient-resources/privacy-policy-hipaa" },
    ],
  },
  {
    label: "Financing",
    href: "/financing",
    badgeLabel: "New",
  },
  { label: "Join Our Team", href: "/join-our-team" },
  { label: "In-Office Anesthesia", href: "/in-office-anesthesia" },
];
