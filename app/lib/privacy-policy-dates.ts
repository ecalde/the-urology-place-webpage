/** Clinic timezone for CMS modification timestamps (San Antonio). */
export const PRIVACY_POLICY_DISPLAY_TIMEZONE = "America/Chicago";

const DISPLAY_OPTIONS: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "long",
  year: "numeric",
};

/**
 * Shared display formatter for privacy policy dates.
 * - Sanity `date` fields (`YYYY-MM-DD`) format as calendar dates (UTC) to avoid
 *   timezone day-shifts.
 * - ISO timestamps (`_updatedAt`) format in the clinic timezone.
 */
export function formatPrivacyPolicyDisplayDate(isoOrDate: string): string {
  const trimmed = isoOrDate.trim();
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (dateOnly) {
    const year = Number(dateOnly[1]);
    const month = Number(dateOnly[2]);
    const day = Number(dateOnly[3]);
    return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString(
      "en-GB",
      {
        ...DISPLAY_OPTIONS,
        timeZone: "UTC",
      },
    );
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return trimmed;
  }

  return parsed.toLocaleDateString("en-GB", {
    ...DISPLAY_OPTIONS,
    timeZone: PRIVACY_POLICY_DISPLAY_TIMEZONE,
  });
}

/** @deprecated Use formatPrivacyPolicyDisplayDate — kept as a stable alias. */
export function formatPrivacyPolicyLastUpdated(iso: string): string {
  return formatPrivacyPolicyDisplayDate(iso);
}

type PortableTextChild = {
  _type?: string;
  text?: string;
};

type PortableTextLike = {
  _type?: string;
  children?: PortableTextChild[];
};

/** Plain text of a Portable Text block (spans only). */
export function portableTextBlockPlainText(
  block: PortableTextLike | null | undefined,
): string {
  if (!block?.children?.length) return "";
  return block.children
    .map((child) => (typeof child.text === "string" ? child.text : ""))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

const LAST_UPDATED_BLOCK = /^last\s*updated\s*:/i;

/**
 * True when a body block is a standalone “Last Updated: …” meta line that
 * should be rendered from `_updatedAt` instead of hardcoded CMS text.
 */
export function isHardcodedLastUpdatedBlock(
  block: PortableTextLike | null | undefined,
): boolean {
  if (!block || block._type !== "block") return false;
  return LAST_UPDATED_BLOCK.test(portableTextBlockPlainText(block));
}

/**
 * Resolve the lead-image caption with backward compatibility for the legacy
 * `effectiveDate` Portable Text field that incorrectly stored the caption.
 */
export function resolveLeadImageCaption(input: {
  leadImageCaption?: string | null;
  legacyEffectiveDateBlocks?: PortableTextLike[] | null;
}): string | null {
  const fromField = input.leadImageCaption?.trim();
  if (fromField) return fromField;

  const blocks = input.legacyEffectiveDateBlocks;
  if (!blocks?.length) return null;

  const texts = blocks
    .map((block) => portableTextBlockPlainText(block))
    .filter(Boolean);
  if (texts.length === 0) return null;
  return texts.join(" ").trim() || null;
}

const EFFECTIVE_DATE_PREFIX = /^effective\s*date\s*:\s*/i;

export function isEffectiveDateIntroBlock(
  block: PortableTextLike | null | undefined,
): boolean {
  if (!block || block._type !== "block") return false;
  return EFFECTIVE_DATE_PREFIX.test(portableTextBlockPlainText(block));
}

/**
 * Legal sentence that follows the “Effective Date:” label.
 * The label and any missing space after the colon are removed.
 * The remaining words are not rewritten.
 */
export function effectiveDateBodyRemainder(
  block: PortableTextLike | null | undefined,
): string {
  if (!isEffectiveDateIntroBlock(block)) return "";
  return portableTextBlockPlainText(block).replace(EFFECTIVE_DATE_PREFIX, "").trim();
}

export type PrivacyPolicyBodyRenderItem<T extends PortableTextLike = PortableTextLike> =
  | { kind: "lastUpdated" }
  | { kind: "effectiveDate"; remainder: string; block: T; key: string }
  | { kind: "block"; block: T; key: string };

/**
 * Build body render items: replace hardcoded “Last Updated” lines with a shared
 * `_updatedAt` marker, preserving the original position when present.
 */
export function buildPrivacyPolicyBodyItems<T extends PortableTextLike>(
  body: T[] | null | undefined,
): PrivacyPolicyBodyRenderItem<T>[] {
  const source = body ?? [];
  const items: PrivacyPolicyBodyRenderItem<T>[] = [];
  let replacedHardcoded = false;

  source.forEach((block, index) => {
    const key =
      block &&
      typeof block === "object" &&
      "_key" in block &&
      typeof (block as { _key?: unknown })._key === "string"
        ? (block as { _key: string })._key
        : `body-${index}`;

    if (isHardcodedLastUpdatedBlock(block)) {
      items.push({ kind: "lastUpdated" });
      replacedHardcoded = true;
      return;
    }
    if (isEffectiveDateIntroBlock(block)) {
      items.push({
        kind: "effectiveDate",
        remainder: effectiveDateBodyRemainder(block),
        block,
        key,
      });
      return;
    }
    items.push({ kind: "block", block, key });
  });

  if (replacedHardcoded) {
    return items;
  }

  let insertAt = 0;
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (item.kind === "effectiveDate") {
      insertAt = i + 1;
      break;
    }
    if (item.kind !== "block") continue;
    const style =
      item.block &&
      typeof item.block === "object" &&
      "style" in item.block &&
      typeof (item.block as { style?: unknown }).style === "string"
        ? (item.block as { style: string }).style
        : null;
    if (style && /^h[1-6]$/.test(style)) {
      insertAt = i + 1;
    }
  }
  items.splice(insertAt, 0, { kind: "lastUpdated" });
  return items;
}
