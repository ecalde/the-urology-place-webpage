/** Main clinic line (display format). */
export const CLINIC_PHONE = "210-617-3670";

export const CLINIC_EMAIL = "messages@theupi.com";

/** Published fax lines. Display text is shared by the footer and Contact Us page. */
export const CLINIC_REFERRAL_FAX = "(210) 761-8851";
export const CLINIC_OFFICE_FAX = "(888) 316-9464";

export const CLINIC_STREET_ADDRESS = "9618 Huebner Road, Suite 120";
export const CLINIC_ADDRESS_LOCALITY = "San Antonio";
export const CLINIC_ADDRESS_REGION = "TX";
export const CLINIC_POSTAL_CODE = "78240";
export const CLINIC_ADDRESS_COUNTRY = "US";

/** Second line on the Contact Us page. */
export const CLINIC_CITY_LINE = `${CLINIC_ADDRESS_LOCALITY}, ${CLINIC_ADDRESS_REGION} ${CLINIC_POSTAL_CODE}`;

/** Single line in the footer. There is no comma between the suite and the city. */
export const CLINIC_ADDRESS_SINGLE_LINE = `${CLINIC_STREET_ADDRESS} ${CLINIC_CITY_LINE}`;

/** Logo used in the site header. Dimensions are the file's pixel size. */
export const CLINIC_LOGO_PATH = "/images/branding/TheUrologyPlaceLogo.png";
export const CLINIC_LOGO_WIDTH = 640;
export const CLINIC_LOGO_HEIGHT = 338;

/**
 * Profiles linked from the footer. The TikTok href keeps the query string the
 * footer publishes. Structured data uses the profile URL without that tracking query.
 */
export const CLINIC_SOCIAL_PROFILES = [
  { label: "Facebook", href: "https://www.facebook.com/UrologyPlace" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCB2d_EhaltoTvQeVTKibmJQ" },
  { label: "X", href: "https://x.com/theurologyplace" },
  { label: "Instagram", href: "https://www.instagram.com/theurologyplace/" },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@theurology.place?_r=1&_t=ZT-96Ab08kzP93",
  },
] as const;

export function clinicPhoneTelHref(): string {
  return `tel:${CLINIC_PHONE.replace(/\D/g, "")}`;
}

/** Country code plus the published digits. Returns the original text if it is not a US number. */
export function clinicPhoneSchemaValue(display: string): string {
  const digits = display.replace(/\D/g, "");
  const national = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (national.length !== 10) return display;
  return `+1-${national.slice(0, 3)}-${national.slice(3, 6)}-${national.slice(6)}`;
}

/** Business hours shown in the footer and on the Contact Us page. */
export const CLINIC_BUSINESS_HOURS_ROWS = [
  { days: "Mon - Fri", hours: "8:00 am - 5:00 pm" },
  { days: "Saturday", hours: "Appointment Only" },
  { days: "Sunday", hours: "Closed" },
] as const;
