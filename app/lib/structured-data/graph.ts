import {
  CLINIC_ADDRESS_COUNTRY,
  CLINIC_ADDRESS_LOCALITY,
  CLINIC_ADDRESS_REGION,
  CLINIC_BUSINESS_HOURS_ROWS,
  CLINIC_EMAIL,
  CLINIC_LOGO_HEIGHT,
  CLINIC_LOGO_PATH,
  CLINIC_LOGO_WIDTH,
  CLINIC_OFFICE_FAX,
  CLINIC_PHONE,
  CLINIC_POSTAL_CODE,
  CLINIC_REFERRAL_FAX,
  CLINIC_SOCIAL_PROFILES,
  CLINIC_STREET_ADDRESS,
  clinicPhoneSchemaValue,
} from "@/app/lib/clinic-info";
import { SITE_NAV_ITEMS, type SiteNavItem, type SiteNavNode } from "@/app/lib/site-nav";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/app/lib/site-metadata";
import { faqQuestionNodes, type FaqEntry } from "@/app/lib/structured-data/faq";

export const CLINIC_ID = `${SITE_URL}/#clinic`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const UROLOGIC_SPECIALTY = "https://schema.org/Urologic";

const WEEKDAYS = [
  "https://schema.org/Monday",
  "https://schema.org/Tuesday",
  "https://schema.org/Wednesday",
  "https://schema.org/Thursday",
  "https://schema.org/Friday",
] as const;

export type JsonLdNode = Record<string, unknown>;

export type PageStructuredDataInput = {
  path: string;
  title: string;
  description: string;
  physicians?: PhysicianProfile[];
  article?: BlogPostingInput | null;
  /** Visible FAQ pairs. Omitted when the page has no question-and-answer section. */
  faqs?: readonly FaqEntry[] | null;
};

export type PhysicianProfile = {
  id: string;
  name: string;
  role?: string;
  imageUrl?: string;
};

export type BlogPostingInput = {
  path: string;
  headline: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  imageUrl?: string;
  authorName?: string;
};

type Crumb = { name: string; path: string };

export function normalizeSitePath(path: string): string {
  const raw = (path || "/").trim();
  const pathname = raw.split(/[?#]/)[0] || "/";
  if (!pathname || pathname === "/") return "/";
  const withSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

function externalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function walkNav(
  nodes: readonly (SiteNavItem | SiteNavNode)[],
  target: string,
  stack: Crumb[],
): Crumb[] | null {
  for (const node of nodes) {
    if (!node.href || externalHref(node.href)) {
      if (node.children?.length) {
        const found = walkNav(node.children, target, stack);
        if (found) return found;
      }
      continue;
    }
    const next = [...stack, { name: node.label, path: normalizeSitePath(node.href) }];
    if (normalizeSitePath(node.href) === target) return next;
    if (node.children?.length) {
      const found = walkNav(node.children, target, next);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Breadcrumb trail from the navigation tree.
 * Intermediate URL segments that are not navigation destinations are omitted
 * so the markup does not name a page that does not exist.
 * Returns null when the trail would be a single Home item.
 */
export function breadcrumbList(path: string, currentName: string): JsonLdNode | null {
  const normalized = normalizeSitePath(path);
  if (normalized === "/") return null;

  const fromNav = walkNav(SITE_NAV_ITEMS, normalized, []);
  let crumbs: Crumb[];
  if (fromNav) {
    crumbs = fromNav[0]?.path === "/" ? fromNav : [{ name: "Home", path: "/" }, ...fromNav];
  } else {
    crumbs = [{ name: "Home", path: "/" }];
    const segments = normalized.split("/").filter(Boolean);
    let built = "";
    for (let index = 0; index < segments.length; index += 1) {
      built += `/${segments[index]}`;
      const isLast = index === segments.length - 1;
      const match = walkNav(SITE_NAV_ITEMS, built, []);
      if (match && match[match.length - 1]?.path === built) {
        crumbs.push({ name: match[match.length - 1].name, path: built });
      } else if (isLast) {
        const name = currentName.trim();
        if (!name) return null;
        crumbs.push({ name, path: built });
      }
    }
  }

  const unique: Crumb[] = [];
  for (const crumb of crumbs) {
    if (unique.some((item) => item.path === crumb.path)) continue;
    unique.push(crumb);
  }
  if (unique.length < 2) return null;

  const pageUrl = canonicalUrl(normalized);
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: unique.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}

/** Informational medical pages. Appointment forms and redirect aliases are excluded. */
export function isMedicalInformationPath(path: string): boolean {
  const normalized = normalizeSitePath(path);
  if (normalized.includes("/contact-us")) return false;
  if (
    normalized === "/men/prostate-cancer/prostate-biopsy" ||
    normalized === "/men/bladder-cancer/zusduri-bcg"
  ) {
    return false;
  }
  return (
    normalized === "/in-office-anesthesia" ||
    normalized === "/men" ||
    normalized.startsWith("/men/") ||
    normalized === "/women" ||
    normalized.startsWith("/women/") ||
    normalized === "/clinical-research" ||
    normalized.startsWith("/clinical-research/")
  );
}

function clock24(value: string): string | null {
  const match = /^(\d{1,2}):(\d{2})\s*(am|pm)$/i.exec(value.trim());
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = match[2];
  const meridiem = match[3].toLowerCase();
  if (hour < 1 || hour > 12) return null;
  if (meridiem === "pm" && hour < 12) hour += 12;
  if (meridiem === "am" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${minute}`;
}

/**
 * Weekday hours become OpeningHoursSpecification.
 * Sunday "Closed" uses Google's 00:00–00:00 closed-all-day form.
 * Saturday "Appointment Only" is omitted: it is neither a clock range nor closed.
 */
export function openingHoursSpecification(): JsonLdNode[] {
  const specs: JsonLdNode[] = [];
  for (const row of CLINIC_BUSINESS_HOURS_ROWS) {
    if (row.days === "Mon - Fri") {
      const [opensLabel, closesLabel] = row.hours.split(/\s+-\s+/);
      const opens = opensLabel ? clock24(opensLabel) : null;
      const closes = closesLabel ? clock24(closesLabel) : null;
      if (!opens || !closes) continue;
      specs.push({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...WEEKDAYS],
        opens,
        closes,
      });
      continue;
    }
    if (row.days === "Sunday" && row.hours === "Closed") {
      specs.push({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "https://schema.org/Sunday",
        opens: "00:00",
        closes: "00:00",
      });
    }
  }
  return specs;
}

export function clinicSameAs(): string[] {
  return CLINIC_SOCIAL_PROFILES.map((profile) => {
    if (!profile.href.includes("tiktok.com")) return profile.href;
    const url = new URL(profile.href);
    url.search = "";
    return url.toString();
  });
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-US",
    publisher: { "@id": CLINIC_ID },
  };
}

export function clinicNode(): JsonLdNode {
  const logoUrl = canonicalUrl(CLINIC_LOGO_PATH);
  return {
    "@type": "MedicalClinic",
    "@id": CLINIC_ID,
    name: SITE_NAME,
    url: SITE_URL,
    telephone: clinicPhoneSchemaValue(CLINIC_PHONE),
    email: CLINIC_EMAIL,
    medicalSpecialty: UROLOGIC_SPECIALTY,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_STREET_ADDRESS,
      addressLocality: CLINIC_ADDRESS_LOCALITY,
      addressRegion: CLINIC_ADDRESS_REGION,
      postalCode: CLINIC_POSTAL_CODE,
      addressCountry: CLINIC_ADDRESS_COUNTRY,
    },
    openingHoursSpecification: openingHoursSpecification(),
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
      width: CLINIC_LOGO_WIDTH,
      height: CLINIC_LOGO_HEIGHT,
    },
    image: logoUrl,
    sameAs: clinicSameAs(),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: clinicPhoneSchemaValue(CLINIC_PHONE),
        contactType: "customer service",
        areaServed: CLINIC_ADDRESS_COUNTRY,
        availableLanguage: "en",
      },
      {
        "@type": "ContactPoint",
        faxNumber: clinicPhoneSchemaValue(CLINIC_REFERRAL_FAX),
        contactType: "New Patient Referral Fax",
      },
      {
        "@type": "ContactPoint",
        faxNumber: clinicPhoneSchemaValue(CLINIC_OFFICE_FAX),
        contactType: "Office Fax",
      },
    ],
  };
}

const PHYSICIAN_CREDENTIAL = /,\s*M\.?D\.?\.?$/i;
const NON_PHYSICIAN = /physician assistant|\bPA-C\b|\bFNP\b|\bNP\b/i;

export function isPublishedPhysician(member: {
  name?: string | null;
  role?: string | null;
}): boolean {
  const name = member.name?.trim() ?? "";
  const role = member.role?.trim() ?? "";
  if (!name) return false;
  if (NON_PHYSICIAN.test(name) || NON_PHYSICIAN.test(role)) return false;
  return PHYSICIAN_CREDENTIAL.test(name) || /\burologist\b/i.test(role);
}

/**
 * IndividualPhysician is the individual practitioner. It is a Physician, and
 * Physician is a MedicalOrganization, not a Person. practicesAt is the
 * Schema.org relationship to the clinic. The blog author remains a separate
 * Person with a different @id, because those types are not the same entity.
 */
export function physicianNode(profile: PhysicianProfile): JsonLdNode {
  const id = `${canonicalUrl("/about-us")}#physician-${profile.id}`;
  const node: JsonLdNode = {
    "@type": ["IndividualPhysician", "Physician"],
    "@id": id,
    name: profile.name.trim(),
    url: canonicalUrl("/about-us"),
    medicalSpecialty: UROLOGIC_SPECIALTY,
    practicesAt: { "@id": CLINIC_ID },
  };
  const role = profile.role?.trim();
  if (role) node.description = role;
  if (profile.imageUrl) node.image = profile.imageUrl;
  return node;
}

function personId(name: string): string {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${canonicalUrl("/about-us")}#person-${slug || "author"}`;
}

export function medicalWebPageNode(input: {
  path: string;
  title: string;
  description: string;
  faqs?: readonly FaqEntry[] | null;
}): JsonLdNode {
  const url = canonicalUrl(input.path);
  const node: JsonLdNode = {
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.title.trim(),
    description: input.description.trim(),
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": CLINIC_ID },
    specialty: UROLOGIC_SPECIALTY,
    medicalAudience: { "@type": "Patient" },
  };
  const crumbs = breadcrumbList(input.path, input.title);
  if (crumbs) node.breadcrumb = { "@id": crumbs["@id"] };
  const questions = faqQuestionNodes(input.faqs);
  if (questions.length > 0) {
    node["@type"] = ["MedicalWebPage", "FAQPage"];
    node.mainEntity = questions;
  }
  return node;
}

function authorNode(authorName: string): JsonLdNode {
  const trimmed = authorName.trim();
  const honorific = /^(Dr\.?)\s+(.+)$/i.exec(trimmed);
  const name = honorific ? honorific[2].trim() : trimmed;
  const node: JsonLdNode = {
    "@type": "Person",
    "@id": personId(name),
    name,
  };
  if (honorific) {
    node.honorificPrefix = honorific[1].endsWith(".") ? honorific[1] : `${honorific[1]}.`;
  }
  return node;
}

export function blogPostingNode(input: BlogPostingInput): JsonLdNode | null {
  const headline = input.headline.trim();
  const description = input.description.trim();
  if (!headline || !description) return null;
  const url = canonicalUrl(input.path);
  const node: JsonLdNode = {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": CLINIC_ID },
  };
  if (input.datePublished) node.datePublished = input.datePublished;
  if (input.dateModified) node.dateModified = input.dateModified;
  if (input.imageUrl) node.image = [input.imageUrl];
  const authorName = input.authorName?.trim();
  if (authorName) node.author = authorNode(authorName);
  return node;
}

export function siteGraph(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@graph": [websiteNode(), clinicNode()],
  };
}

export function pageGraph(input: PageStructuredDataInput): JsonLdNode | null {
  const nodes: JsonLdNode[] = [];
  const crumbs = breadcrumbList(input.path, input.title);
  if (crumbs) nodes.push(crumbs);
  if (isMedicalInformationPath(input.path)) nodes.push(medicalWebPageNode(input));
  if (input.article) {
    const article = blogPostingNode(input.article);
    if (article) nodes.push(article);
  }
  for (const profile of input.physicians ?? []) {
    if (!profile.id || !profile.name.trim()) continue;
    nodes.push(physicianNode(profile));
  }
  if (nodes.length === 0) return null;
  return { "@context": "https://schema.org", "@graph": nodes };
}
