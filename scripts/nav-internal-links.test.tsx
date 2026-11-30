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
  ["/men", "Men", "men", "Men"],
  ["/women", "Women", "women", "Women"],
  ["/clinical-research", "Clinical Research", "clinical-research", "Clinical-Research"],
  ["/patient-resources", "Patient Resources", "patient-resources", "Patient-Resources"],
] as const;

const REMOVED_OVERVIEW_LABELS = [
  "All men's services",
  "All women's services",
  "Research overview",
  "Resources overview",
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

function buttonAfterCategoryLink(html: string, href: string, label: string): string[] {
  const needle = `href="${href}"`;
  const buttons: string[] = [];
  let index = html.indexOf(needle);
  while (index >= 0) {
    const openEnd = html.indexOf(">", index);
    const close = html.indexOf("</a>", openEnd);
    assert.equal(html.slice(openEnd + 1, close), label, href);
    assert.ok(html.startsWith("</a><button", close), `${label} link is not followed by its menu button`);
    const buttonEnd = html.indexOf("</button>", close);
    buttons.push(html.slice(close + "</a>".length, buttonEnd));
    index = html.indexOf(needle, close);
  }
  return buttons;
}

test("category names are crawlable links and menu arrows are separate buttons", () => {
  const html = renderToStaticMarkup(React.createElement(Navbar, {}));
  const text = html.replace(/&#x27;/g, "'");

  for (const label of REMOVED_OVERVIEW_LABELS) {
    assert.equal(text.includes(label), false, label);
  }

  for (const [href, label, desktopSlug, mobileSlug] of CATEGORY_LINKS) {
    const buttons = buttonAfterCategoryLink(html, href, label);
    assert.equal(buttons.length, 2, `${label} should have a desktop link and a mobile link`);
    assert.match(buttons[0], new RegExp(`aria-controls="desktop-nav-panel-${desktopSlug}"`));
    assert.match(buttons[0], /aria-expanded="false"/);
    assert.match(buttons[0], /aria-haspopup="true"/);
    assert.match(buttons[0], new RegExp(`aria-label="${label} menu"`));
    assert.match(buttons[0], /type="button"/);
    assert.match(buttons[1], new RegExp(`aria-controls="mobile-nav-${mobileSlug}"`));
    assert.match(buttons[1], /aria-expanded="false"/);
    assert.match(buttons[1], new RegExp(`aria-label="${label} menu"`));
    assert.match(buttons[1], /type="button"/);
    assert.doesNotMatch(buttons[0] + buttons[1], /<a\b/);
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

  assert.match(html, /<aside[^>]*inert=""/);
  assert.doesNotMatch(html, /href="#"/);
  assert.doesNotMatch(html, /href="[^"]*vercel\.app/);
  assert.doesNotMatch(html, /<a\b[^>]*>\s*<button/);
  assert.doesNotMatch(html, /<button\b[^>]*>\s*<a\b/);
});
