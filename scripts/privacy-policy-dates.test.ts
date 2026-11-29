/**
 * Privacy policy date sync and caption field helpers.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  buildPrivacyPolicyBodyItems,
  formatPrivacyPolicyDisplayDate,
  formatPrivacyPolicyLastUpdated,
  isHardcodedLastUpdatedBlock,
  portableTextBlockPlainText,
  resolveLeadImageCaption,
} from "../app/lib/privacy-policy-dates";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(rel: string): string {
  return readFileSync(path.join(ROOT, rel), "utf8");
}

test("formatPrivacyPolicyDisplayDate keeps Sanity date fields on the calendar day", () => {
  assert.equal(formatPrivacyPolicyDisplayDate("2026-03-23"), "23 March 2026");
  assert.equal(formatPrivacyPolicyDisplayDate("2026-04-12"), "12 April 2026");
  // Late-UTC calendar dates must not slip to the previous local day.
  assert.equal(formatPrivacyPolicyDisplayDate("2026-03-11"), "11 March 2026");
});

test("formatPrivacyPolicyDisplayDate formats _updatedAt in the clinic timezone", () => {
  // 17:31 UTC on 12 April is still 12 April in America/Chicago.
  assert.equal(
    formatPrivacyPolicyDisplayDate("2026-04-12T17:31:02Z"),
    "12 April 2026",
  );
  // Alias remains identical.
  assert.equal(
    formatPrivacyPolicyLastUpdated("2026-04-12T17:31:02Z"),
    formatPrivacyPolicyDisplayDate("2026-04-12T17:31:02Z"),
  );
});

test("isHardcodedLastUpdatedBlock detects legacy body meta lines", () => {
  assert.equal(
    isHardcodedLastUpdatedBlock({
      _type: "block",
      children: [{ _type: "span", text: "Last Updated: 23 March 2026" }],
    }),
    true,
  );
  assert.equal(
    isHardcodedLastUpdatedBlock({
      _type: "block",
      children: [
        {
          _type: "span",
          text: "Effective Date:This Privacy Policy has been in place.",
        },
      ],
    }),
    false,
  );
  assert.equal(
    isHardcodedLastUpdatedBlock({
      _type: "image",
      children: [{ text: "Last Updated: 23 March 2026" }],
    }),
    false,
  );
});

test("resolveLeadImageCaption prefers the dedicated string field", () => {
  assert.equal(
    resolveLeadImageCaption({
      leadImageCaption: "Sample HIPAA consent form (for reference only).",
      legacyEffectiveDateBlocks: [
        {
          _type: "block",
          children: [{ text: "legacy caption should be ignored" }],
        },
      ],
    }),
    "Sample HIPAA consent form (for reference only).",
  );
});

test("resolveLeadImageCaption falls back to legacy effectiveDate Portable Text", () => {
  assert.equal(
    resolveLeadImageCaption({
      leadImageCaption: null,
      legacyEffectiveDateBlocks: [
        {
          _type: "block",
          children: [
            {
              _type: "span",
              text: "Sample HIPAA consent form (for reference only)",
            },
          ],
        },
      ],
    }),
    "Sample HIPAA consent form (for reference only)",
  );
  assert.equal(
    portableTextBlockPlainText({
      children: [{ text: "  a  " }, { text: " b " }],
    }),
    "a b",
  );
});

test("schema separates effective date, image, and caption fields", () => {
  const schema = read("studio/schemaTypes/privacyPolicyType.ts");
  assert.match(schema, /name:\s*'policyEffectiveDate'/);
  assert.match(schema, /type:\s*'date'/);
  assert.match(schema, /name:\s*'leadImageCaption'/);
  assert.match(schema, /title:\s*'HIPAA consent form image'/);
  assert.match(schema, /Legacy caption field \(deprecated\)/);
  // Existing populated field type is not changed from array → date.
  assert.match(
    schema,
    /name:\s*'effectiveDate'[\s\S]*?type:\s*'array'/,
  );
});

test("buildPrivacyPolicyBodyItems replaces hardcoded last-updated in place", () => {
  const items = buildPrivacyPolicyBodyItems([
    {
      _key: "h",
      _type: "block",
      style: "h1",
      children: [{ _type: "span", text: "Privacy Policy" }],
    },
    {
      _key: "e",
      _type: "block",
      style: "normal",
      children: [
        {
          _type: "span",
          text: "Effective Date:This Privacy Policy has been in place.",
        },
      ],
    },
    {
      _key: "lu",
      _type: "block",
      style: "normal",
      children: [{ _type: "span", text: "Last Updated: 23 March 2026" }],
    },
    {
      _key: "p",
      _type: "block",
      style: "normal",
      children: [{ _type: "span", text: "We protect your information." }],
    },
  ]);

  assert.equal(items.length, 4);
  assert.equal(items[0]?.kind, "block");
  assert.equal(items[1]?.kind, "block");
  assert.equal(items[2]?.kind, "lastUpdated");
  assert.equal(items[3]?.kind, "block");
});

test("GROQ query and renderer share _updatedAt for both last-updated locations", () => {
  const query = read("lib/sanity.ts");
  assert.match(query, /privacyPolicyQuery/);
  assert.match(query, /_updatedAt/);
  assert.match(query, /policyEffectiveDate/);
  assert.match(query, /leadImageCaption/);
  assert.match(query, /effectiveDate/);

  const component = read("app/components/privacy-policy-sanity-content.tsx");
  assert.match(component, /formatPrivacyPolicyDisplayDate\(data\._updatedAt\)/);
  assert.match(component, /Last Updated:/);
  assert.match(component, /buildPrivacyPolicyBodyItems/);
  assert.match(component, /resolveLeadImageCaption/);
  assert.doesNotMatch(component, /23 March 2026/);
  assert.doesNotMatch(component, /12 April 2026/);

  const datesLib = read("app/lib/privacy-policy-dates.ts");
  assert.match(datesLib, /isHardcodedLastUpdatedBlock/);
  assert.match(datesLib, /America\/Chicago/);
});

test("canonical privacy policy path and legacy redirect remain unchanged", () => {
  const page = read("app/patient-resources/privacy-policy-hipaa/page.tsx");
  assert.match(page, /path:\s*"\/patient-resources\/privacy-policy-hipaa"/);

  const nextConfig = read("next.config.ts");
  assert.match(
    nextConfig,
    /source:\s*"\/privacy-policy"[\s\S]*?destination:\s*"\/patient-resources\/privacy-policy-hipaa"/,
  );

  const contact = read("app/components/contact-form-fields.tsx");
  assert.match(
    contact,
    /PRIVACY_POLICY_PATH\s*=\s*"\/patient-resources\/privacy-policy-hipaa"/,
  );
});
