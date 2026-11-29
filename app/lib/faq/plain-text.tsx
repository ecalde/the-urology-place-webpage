import { Fragment, isValidElement, type ReactNode } from "react";

import type { FaqEntry } from "@/app/lib/structured-data/faq";

export type FaqSourceItem = {
  question: string;
  answer: ReactNode;
};

const BLOCK = new Set(["p", "div", "li", "blockquote", "h2", "h3", "h4"]);

/**
 * Visible text of the same React answer the accordion renders.
 * Paragraphs and list items stay on separate lines. Markup is not copied.
 */
export function faqAnswerText(node: ReactNode): string {
  const blocks: string[] = [];
  let current: string[] = [];

  function flush() {
    const text = current.join("").replace(/\s+/g, " ").trim();
    current = [];
    if (text) blocks.push(text);
  }

  function walk(child: ReactNode) {
    if (child == null || typeof child === "boolean") return;
    if (typeof child === "string" || typeof child === "number") {
      current.push(String(child));
      return;
    }
    if (Array.isArray(child)) {
      child.forEach(walk);
      return;
    }
    if (!isValidElement(child)) return;

    const type = child.type;
    const children = (child.props as { children?: ReactNode }).children;
    if (type === "br") {
      flush();
      return;
    }
    if (type === "li" || (typeof type === "string" && BLOCK.has(type))) {
      flush();
      walk(children);
      flush();
      return;
    }
    if (type === Fragment || type === "ul" || type === "ol") {
      walk(children);
      return;
    }
    walk(children);
  }

  walk(node);
  flush();
  return blocks.join("\n");
}

/** Schema entries taken from the accordion's question and answer nodes. */
export function faqEntriesFromItems(items: readonly FaqSourceItem[]): FaqEntry[] {
  return items.flatMap((item) => {
    const question = item.question.replace(/\s+/g, " ").trim();
    const answer = faqAnswerText(item.answer);
    if (!question || !answer) return [];
    return [{ question, answer }];
  });
}
