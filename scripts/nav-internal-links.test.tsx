/**
 * Server HTML for the public navigation.
 * Closed menus keep their links in the document and out of the tab order.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { Navbar } from "../app/components/navbar";

const CATEGORY_LINKS = [
  ["/men", "All men's services"],
  ["/women", "All women's services"],
  ["/clinical-research", "Research overview"],
  ["/patient-resources", "Resources overview"],
] as const;

const NESTED_TREATMENTS = [
  "/men/prostate-cancer/vanquish",
  "/men/prostate-cancer/nuclear-medicine",
  "/men/prostate-cancer/radiation-treatments",
  "/men/prostate-cancer/psa-transperineal-prostate-biopsy",
  "/men/male-sexual-dysfunction/peyronies",
  "/men/male-sexual-dysfunction/varicocele",
  "/men/bladder-cancer/zusduri-bcg-en-block",
] as const;

type OpenTag = { name: string; concealed: boolean };

function concealedAt(html: string, index: number): boolean {
  const stack: OpenTag[] = [];
  const tags = /<(\/?)([a-z0-9]+)([^>]*)>/gi;
  let match: RegExpExecArray | null;
  while ((match = tags.exec(html)) && match.index < index) {
    const closing = match[1] === "/";
    const name = match[2].toLowerCase();
    const attrs = match[3] ?? "";
    if (closing) {
      for (let i = stack.length - 1; i >= 0; i -= 1) {
        if (stack[i].name === name) {
          stack.splice(i, 1);
          break;
        }
      }
      continue;
    }
    if (attrs.trimEnd().endsWith("/") || ["img", "br", "input", "meta", "link"].includes(name)) {
      continue;
    }
    const className = /class="([^"]*)"/.exec(attrs)?.[1] ?? "";
    const classTokens = className.split(/\s+/);
    const concealed =
      /\bhidden(?:\s*=\s*(?:"[^"]*"|'[^']*')|(?=[\s>/]))/.test(attrs) ||
      classTokens.includes("hidden") ||
      /\binert(?:\s*=|\s|>|$)/.test(attrs);
    stack.push({ name, concealed });
  }
  return stack.some((tag) => tag.concealed);
}

test("category and nested treatment links are in the initial navbar HTML", () => {
  const html = renderToStaticMarkup(React.createElement(Navbar, {}));

  const text = html.replace(/&#x27;/g, "'");

  for (const [href, label] of CATEGORY_LINKS) {
    const needle = `href="${href}"`;
    assert.ok(html.includes(needle), href);
    assert.ok(text.includes(label), label);
    let index = html.indexOf(needle);
    assert.ok(index >= 0);
    while (index >= 0) {
      assert.equal(concealedAt(html, index), true, `${href} at ${index} is exposed while closed`);
      index = html.indexOf(needle, index + needle.length);
    }
  }

  for (const href of NESTED_TREATMENTS) {
    const needle = `href="${href}"`;
    let index = html.indexOf(needle);
    assert.ok(index >= 0, href);
    while (index >= 0) {
      assert.equal(concealedAt(html, index), true, `${href} at ${index} is exposed while closed`);
      index = html.indexOf(needle, index + needle.length);
    }
  }

  assert.match(html, /<button[^>]*aria-haspopup="true"[^>]*>[\s\S]*?Men/);
  assert.match(html, /<button[^>]*aria-expanded="false"[^>]*>[\s\S]*?Men/);
  assert.match(html, /<button[^>]*aria-expanded="false"[^>]*>[\s\S]*?Women/);
  assert.match(html, /<button[^>]*aria-expanded="false"[^>]*>[\s\S]*?Clinical Research/);
  assert.match(html, /<button[^>]*aria-expanded="false"[^>]*>[\s\S]*?Patient Resources/);
  assert.match(html, /<aside[^>]*inert=""/);
  assert.doesNotMatch(html, /href="[^"]*vercel\.app/);
});
