import type { PortableTextBlock } from "@portabletext/types";

import type { TreatmentBlock } from "@/app/lib/treatment-pages";

/** One visible question and its visible answer. */
export type FaqEntry = {
  question: string;
  answer: string;
};

type PortableSpan = { text?: string };
type PortableBlock = {
  _type?: string;
  children?: PortableSpan[];
  listItem?: string;
};

/**
 * Question nodes for an FAQPage mainEntity.
 * Blank questions and answers are omitted. Repeated questions keep the first answer.
 */
export function faqQuestionNodes(
  faqs: readonly FaqEntry[] | null | undefined,
): Array<Record<string, unknown>> {
  const nodes: Array<Record<string, unknown>> = [];
  const seen = new Set<string>();
  for (const faq of faqs ?? []) {
    const question = faq.question.replace(/\s+/g, " ").trim();
    const answer = faq.answer
      .split("\n")
      .map((line) => line.replace(/[ \t]+/g, " ").trim())
      .filter(Boolean)
      .join("\n");
    if (!question || !answer) continue;
    const key = question.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    nodes.push({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    });
  }
  return nodes;
}

/** Visible text of Sanity portable text, in block order. Link labels are the span text. */
export function portableTextToPlain(
  value: PortableTextBlock[] | PortableBlock[] | null | undefined,
): string {
  if (!Array.isArray(value)) return "";
  const lines: string[] = [];
  for (const block of value) {
    if (!block || block._type !== "block" || !Array.isArray(block.children)) continue;
    const text = block.children
      .map((child) => (typeof child.text === "string" ? child.text : ""))
      .join("")
      .replace(/\s+/g, " ")
      .trim();
    if (text) lines.push(text);
  }
  return lines.join("\n");
}

/** FAQ entries from Sanity treatmentFaq blocks. The accordion renders the same items. */
export function faqsFromTreatmentBlocks(
  blocks: TreatmentBlock[] | null | undefined,
): FaqEntry[] {
  const entries: FaqEntry[] = [];
  for (const block of blocks ?? []) {
    if (block._type !== "treatmentFaq") continue;
    for (const item of block.items ?? []) {
      const question = item.question?.trim() ?? "";
      const answer = portableTextToPlain(item.answer);
      if (!question || !answer) continue;
      entries.push({ question, answer });
    }
  }
  return entries;
}
