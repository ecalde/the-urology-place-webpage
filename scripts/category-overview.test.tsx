/**
 * Category overview cards stay aligned with the navigation tree and use
 * image files that already exist on disk.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { CategoryOverview } from "../app/components/category-overview";
import { heroCoverStyle } from "../app/lib/hero-covers";
import {
  CATEGORY_CARD_FALLBACK_IMAGE,
  CATEGORY_OVERVIEW_HREFS,
  categoryCardImageSrc,
  categoryOverviewCards,
} from "../app/lib/category-cards";
import { SITE_NAV_ITEMS } from "../app/lib/site-nav";
import { THORNE_DISPENSARY_URL } from "../app/lib/external-links";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const FALLBACK_HREFS = new Set([
  "/patient-resources/blog",
  THORNE_DISPENSARY_URL,
]);

test("overview cards match top-level navigation destinations", () => {
  for (const href of CATEGORY_OVERVIEW_HREFS) {
    const nav = SITE_NAV_ITEMS.find((item) => item.href === href);
    assert.ok(nav?.children?.length, href);
    const cards = categoryOverviewCards(href);
    assert.deepEqual(
      cards.map((card) => card.href),
      nav.children.map((child) => child.href),
    );
    assert.deepEqual(
      cards.map((card) => card.title),
      nav.children.map((child) => child.label),
    );
    for (const card of cards) {
      assert.ok(card.description.length > 0, card.href);
      const file = path.join(root, "public", card.imagePath);
      assert.equal(existsSync(file), true, card.imagePath);
      assert.equal(card.imagePath.includes("medical-educational-purpose"), false, card.href);
      assert.equal(card.imagePath.includes("circumcision-photos"), false, card.href);
      assert.equal(card.reusesDestinationHero, !FALLBACK_HREFS.has(card.href), card.href);
      if (!card.reusesDestinationHero) {
        assert.equal(card.imagePath, CATEGORY_CARD_FALLBACK_IMAGE);
      }
      assert.equal(categoryCardImageSrc(card.imagePath).includes(" "), false, card.href);
    }
  }
});

test("overview markup is a list of single links with sized images", () => {
  const cards = categoryOverviewCards("/women");
  const html = renderToStaticMarkup(
    React.createElement(CategoryOverview, {
      heroStyle: heroCoverStyle.building,
      title: "Women's Urologic Care",
      subtitle: "Urinary, pelvic, and hormone care.",
      intro: "Choose a topic below.",
      sectionTitle: "Women's services",
      cards,
    }),
  );

  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.match(html, /Women&#x27;s Urologic Care|Women's Urologic Care/);
  assert.equal((html.match(/<h3\b/g) ?? []).length, cards.length);
  assert.equal((html.match(/<img\b/g) ?? []).length, cards.length);
  for (const card of cards) {
    assert.match(html, new RegExp(`href="${card.href}"`));
    const encoded = categoryCardImageSrc(card.imagePath);
    assert.ok(
      html.includes(encoded) || html.includes(encodeURIComponent(encoded)),
      card.imagePath,
    );
  }
  assert.doesNotMatch(html, /aria-labelledby=/);
  assert.match(html, /sizes="\(min-width: 1024px\) 360px, \(min-width: 640px\) 50vw, 100vw"/);
  assert.doesNotMatch(html, /<a\b[^>]*>[\s\S]*?<button/);
  assert.doesNotMatch(html, /<button\b[^>]*>[\s\S]*?<a\b/);
  assert.doesNotMatch(html, /medical-educational-purpose|circumcision-photos/);
});
