/**
 * Phase 8B appointment consolidation.
 * The nine historical URLs redirect. Their page files are gone.
 * The TULSA appointment page stays.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const CONSOLIDATIONS = [
  {
    source: "/men/enlarged-prostate/contact-us",
    destination: "/men/enlarged-prostate#contact-enlarged-prostate",
    anchor: "contact-enlarged-prostate",
    page: "app/components/enlarged-prostate-page-content.tsx",
    sourcePath: "/men/enlarged-prostate",
    pageName: "Enlarged Prostate",
  },
  {
    source: "/men/enlarged-prostate/prostatic-artery-embolization/contact-us",
    destination: "/men/enlarged-prostate/prostatic-artery-embolization#men-pae-contact",
    anchor: "men-pae-contact",
    page: "app/components/prostatic-artery-embolization-page-content.tsx",
    sourcePath: "/men/enlarged-prostate/prostatic-artery-embolization",
    pageName: "Prostatic Artery Embolization (PAE)",
  },
  {
    source: "/men/male-sexual-dysfunction/contact-us",
    destination: "/men/male-sexual-dysfunction#contact-male-sexual-dysfunction",
    anchor: "contact-male-sexual-dysfunction",
    page: "app/components/male-sexual-dysfunction-page-content.tsx",
    sourcePath: "/men/male-sexual-dysfunction",
    pageName: "Male Sexual Dysfunction",
  },
  {
    source: "/men/male-sexual-dysfunction/gainswave/contact-us",
    destination: "/men/male-sexual-dysfunction/gainswave#contact-gainswave",
    anchor: "contact-gainswave",
    page: "app/components/gainswave-page-content.tsx",
    sourcePath: "/men/male-sexual-dysfunction/gainswave",
    pageName: "GAINSWave",
  },
  {
    source: "/men/male-sexual-dysfunction/peyronies/contact-us",
    destination: "/men/male-sexual-dysfunction/peyronies#contact-peyronies",
    anchor: "contact-peyronies",
    page: "app/components/peyronies-disease-page-content.tsx",
    sourcePath: "/men/male-sexual-dysfunction/peyronies",
    pageName: "Peyronie's Disease",
  },
  {
    source: "/men/male-sexual-dysfunction/varicocele/contact-us",
    destination: "/men/male-sexual-dysfunction/varicocele#men-varicocele-contact",
    anchor: "men-varicocele-contact",
    page: "app/components/varicocele-page-content.tsx",
    sourcePath: "/men/male-sexual-dysfunction/varicocele",
    pageName: "Varicocele",
  },
  {
    source: "/men/prostate-cancer/contact-us",
    destination: "/men/prostate-cancer#men-prostate-cancer-contact",
    anchor: "men-prostate-cancer-contact",
    page: "app/components/prostate-cancer-page-content.tsx",
    sourcePath: "/men/prostate-cancer",
    pageName: "Prostate Cancer",
  },
  {
    source: "/men/prostate-cancer/prostate-biopsies/contact-us",
    destination:
      "/men/prostate-cancer/psa-transperineal-prostate-biopsy#men-prostate-biopsy-contact",
    anchor: "men-prostate-biopsy-contact",
    page: "app/components/prostate-biopsy-page-content.tsx",
    sourcePath: "/men/prostate-cancer/psa-transperineal-prostate-biopsy",
    pageName: "PSA / Transperineal Prostate Biopsy",
  },
  {
    source: "/men/prostate-cancer/robotic-prostatectomy/contact-us",
    destination:
      "/men/prostate-cancer/robotic-prostatectomy#men-robotic-prostatectomy-contact",
    anchor: "men-robotic-prostatectomy-contact",
    page: "app/components/robotic-prostatectomy-page-content.tsx",
    sourcePath: "/men/prostate-cancer/robotic-prostatectomy",
    pageName: "Robotic Prostatectomy",
  },
] as const;

const RETAINED = [
  "app/men/prostate-cancer/tulsa-for-prostate/contact-us/page.tsx",
  "app/men/enlarged-prostate/laser-treatment/contact-us/page.tsx",
  "app/men/enlarged-prostate/rezum/contact-us/page.tsx",
  "app/men/enlarged-prostate/itind/contact-us/page.tsx",
  "app/men/enlarged-prostate/urolift/contact-us/page.tsx",
  "app/men/prostate-cancer/nuclear-medicine/contact-us/page.tsx",
  "app/patient-resources/contact-us/page.tsx",
  "app/components/contact-form-template.tsx",
  "app/components/contact-form-fields.tsx",
  "app/lib/contact-form-defaults.ts",
  "app/lib/contact-validation.ts",
  "app/lib/contact-crm.ts",
];

function read(relativePath: string): string {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next") continue;
    const full = path.join(dir, entry);
    const info = statSync(full);
    if (info.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function parseRedirects(config: string): Array<{ source: string; destination: string; permanent: boolean }> {
  const redirects = [];
  const re =
    /source:\s*"([^"]+)"[\s\S]*?destination:\s*(?:"([^"]+)"|([A-Za-z0-9_]+))[\s\S]*?permanent:\s*(true|false)/g;
  let match;
  while ((match = re.exec(config)) !== null) {
    redirects.push({
      source: match[1],
      destination: match[2] ?? match[3],
      permanent: match[4] === "true",
    });
  }
  return redirects;
}

test("nine appointment URLs permanently redirect and their page files are gone", () => {
  const config = read("next.config.ts");
  const redirects = parseRedirects(config);
  for (const item of CONSOLIDATIONS) {
    const rule = redirects.find((entry) => entry.source === item.source);
    assert.ok(rule, item.source);
    assert.equal(rule.destination, item.destination);
    assert.equal(rule.permanent, true);
    assert.equal(existsSync(path.join(root, "app", item.source.slice(1), "page.tsx")), false);
  }
  assert.equal(new Set(redirects.map((entry) => entry.source)).size, redirects.length);

  const preserved = [
    ["/privacy-policy", "/patient-resources/privacy-policy-hipaa", false],
    ["/urolift", "/men/enlarged-prostate/urolift", true],
    ["/low-testosterone", "/men/low-testosterone", true],
  ] as const;
  for (const [source, destination, permanent] of preserved) {
    const rule = redirects.find((entry) => entry.source === source);
    assert.ok(rule, source);
    assert.equal(rule.destination, destination);
    assert.equal(rule.permanent, permanent);
  }
});

test("treatment appointment sections keep one anchor and the existing form contract", () => {
  const appFiles = walk(path.join(root, "app")).filter((file) => file.endsWith(".tsx") || file.endsWith(".ts"));
  const appText = new Map(appFiles.map((file) => [file, readFileSync(file, "utf8")]));
  for (const item of CONSOLIDATIONS) {
    const hits = [...appText.values()].reduce(
      (count, text) => count + (text.split(`id="${item.anchor}"`).length - 1),
      0,
    );
    assert.equal(hits, 1, item.anchor);
    const page = read(item.page);
    assert.match(page, new RegExp(`id="${item.anchor}"[\\s\\S]{0,240}scroll-mt-28`));
    assert.match(page, /variant="embedded"/);
    assert.match(page, new RegExp(`pageName="${item.pageName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
    assert.match(page, new RegExp(`sourcePath="${item.sourcePath}"`));
    assert.match(page, /ContactFormTemplate/);
    const hrefHits = [...appText.values()].reduce(
      (count, text) => count + (text.split(`href="${item.source}"`).length - 1),
      0,
    );
    assert.equal(hrefHits, 0, item.source);
  }
});

test("TULSA appointment page stays and the out-of-town control is a link", () => {
  for (const relativePath of RETAINED) {
    assert.equal(existsSync(path.join(root, relativePath)), true, relativePath);
  }
  const tulsa = read("app/components/tulsa-for-prostate-page-content.tsx");
  assert.match(
    tulsa,
    /<Link\s+href="\/patient-resources\/out-of-town-patients"[\s\S]*?>\s*Learn More Here\s*<\/Link>/,
  );
  assert.equal(tulsa.includes("aria-hidden"), true);
  const control = tulsa.slice(tulsa.indexOf('href="/patient-resources/out-of-town-patients"'));
  assert.equal(control.slice(0, 500).includes("aria-hidden"), false);
  assert.equal(control.slice(0, 500).includes("cursor-default"), false);
  assert.match(control.slice(0, 500), /focus:ring-2/);
  assert.match(tulsa, /href="\/men\/prostate-cancer\/tulsa-for-prostate\/contact-us"/);
  assert.equal(existsSync(path.join(root, "app/men/prostate-cancer/tulsa-for-prostate/contact-us/page.tsx")), true);
});

test("generated inventory lists the nine URLs as redirects and not as pages", () => {
  const inventory = read("studio/routeInventory.generated.ts");
  const sitemap = read("app/sitemap.ts");
  assert.match(sitemap, /redirects/);
  assert.match(sitemap, /EXCLUDED_PATHS/);
  for (const item of CONSOLIDATIONS) {
    assert.match(inventory, new RegExp(`"source": "${item.source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
    assert.equal(inventory.includes(`"path": "${item.source}"`), false);
    assert.match(inventory, /"permanent": true/);
  }
  assert.match(inventory, /"path": "\/men\/prostate-cancer\/tulsa-for-prostate\/contact-us"/);
  assert.match(inventory, /"source": "\/urolift"/);
  assert.match(inventory, /"source": "\/privacy-policy"/);
});
