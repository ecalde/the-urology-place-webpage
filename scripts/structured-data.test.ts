/**
 * Structured data builders. These tests check the JSON-LD we emit.
 * They do not call Schema.org or Google validators.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";

import { CLINIC_ADDRESS_SINGLE_LINE } from "../app/lib/clinic-info";
import { FAQ_ENTRIES as bladderFaqs } from "../app/lib/faq/bladder-cancer-diagnosis";
import { FAQ_ENTRIES as gainswaveFaqs } from "../app/lib/faq/gainswave";
import { FAQ_ENTRIES as hormoneFaqs } from "../app/lib/faq/hormone-replacement";
import { FAQ_ENTRIES as nuclearFaqs } from "../app/lib/faq/nuclear-medicine";
import { FAQ_ENTRIES as peyroniesFaqs } from "../app/lib/faq/peyronies";
import { FAQ_ENTRIES as uroliftFaqs } from "../app/lib/faq/urolift";
import { faqAnswerText } from "../app/lib/faq/plain-text";
import {
  blogPostingNode,
  breadcrumbList,
  clinicNode,
  isMedicalInformationPath,
  isPublishedPhysician,
  pageGraph,
  physicianNode,
  siteGraph,
  websiteNode,
} from "../app/lib/structured-data/graph";
import {
  faqQuestionNodes,
  portableTextToPlain,
} from "../app/lib/structured-data/faq";
import { renderedDocumentTitle } from "../app/lib/site-metadata";
import { serializeJsonLd } from "../app/lib/structured-data/serialize";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(relativePath: string): string {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function typesOf(graph: { "@graph": Array<{ "@type"?: string }> }): string[] {
  return graph["@graph"].map((node) => String(node["@type"]));
}

test("JSON-LD serialization cannot close a script tag", () => {
  const attack =
    '</script><script type="application/ld+json">{"@type":"FAQPage"}</script><script>alert(1)</script>';
  const json = serializeJsonLd({ text: attack, line: "a\u2028b\u2029c" });
  assert.equal(json.includes("<"), false);
  assert.equal(json.includes(">"), false);
  assert.equal(json.includes("&"), false);
  assert.equal(json.includes("\u2028"), false);
  assert.equal(json.includes("\u2029"), false);
  assert.equal(JSON.parse(json).text, attack);
  const html = `<script type="application/ld+json">${json}</script>`;
  assert.equal(html.match(/<script\b/gi)?.length, 1);
  assert.equal(html.match(/<\/script>/gi)?.length, 1);
});

test("the site graph is one clinic and one website with stable ids", () => {
  const graph = siteGraph();
  assert.deepEqual(typesOf(graph as never), ["WebSite", "MedicalClinic"]);
  const [website, clinic] = graph["@graph"] as [ReturnType<typeof websiteNode>, ReturnType<typeof clinicNode>];
  assert.equal(website["@id"], "https://theurologyplace.com/#website");
  assert.equal(clinic["@id"], "https://theurologyplace.com/#clinic");
  assert.deepEqual(website.publisher, { "@id": clinic["@id"] });
  assert.equal(website.url, "https://theurologyplace.com");
  assert.equal(String(website.url).includes("www."), false);
});

test("clinic markup uses the published San Antonio address, phone, and weekday hours", () => {
  const clinic = clinicNode();
  const address = clinic.address as { streetAddress: string; postalCode: string };
  assert.equal(address.streetAddress, "9618 Huebner Road, Suite 120");
  assert.equal(address.postalCode, "78240");
  assert.equal(CLINIC_ADDRESS_SINGLE_LINE, "9618 Huebner Road, Suite 120 San Antonio, TX 78240");
  assert.equal(clinic.telephone, "+1-210-617-3670");
  assert.equal(clinic.medicalSpecialty, "https://schema.org/Urologic");
  assert.equal("geo" in clinic, false);
  assert.equal("aggregateRating" in clinic, false);
  assert.equal("review" in clinic, false);
  assert.equal(JSON.stringify(clinic).includes("Austin"), false);
  assert.equal(JSON.stringify(clinic).includes("3810"), false);

  const hours = clinic.openingHoursSpecification as Array<{
    dayOfWeek: string | string[];
    opens: string;
    closes: string;
  }>;
  assert.equal(hours.length, 2);
  assert.deepEqual(hours[0].dayOfWeek, [
    "https://schema.org/Monday",
    "https://schema.org/Tuesday",
    "https://schema.org/Wednesday",
    "https://schema.org/Thursday",
    "https://schema.org/Friday",
  ]);
  assert.equal(hours[0].opens, "08:00");
  assert.equal(hours[0].closes, "17:00");
  assert.equal(hours[1].dayOfWeek, "https://schema.org/Sunday");
  assert.equal(hours[1].opens, "00:00");
  assert.equal(hours[1].closes, "00:00");
  assert.equal(JSON.stringify(hours).includes("Saturday"), false);

  const sameAs = clinic.sameAs as string[];
  assert.deepEqual(sameAs, [
    "https://www.facebook.com/UrologyPlace",
    "https://www.youtube.com/channel/UCB2d_EhaltoTvQeVTKibmJQ",
    "https://x.com/theurologyplace",
    "https://www.instagram.com/theurologyplace/",
    "https://www.tiktok.com/@theurology.place",
  ]);
});

test("only published physicians become Physician entities", () => {
  assert.equal(
    isPublishedPhysician({ name: "Naveen Kella, MD", role: "Founder of The Urology Place" }),
    true,
  );
  assert.equal(
    isPublishedPhysician({ name: "Savannah Eggerss, PA-C", role: "Physician Assistant" }),
    false,
  );
  assert.equal(isPublishedPhysician({ name: "Jorge", role: "Medical Assistant" }), false);

  const node = physicianNode({
    id: "ca09064b-cea2-4992-9bd1-4349faab3db6",
    name: "Naveen Kella, MD",
    role: "Founder of The Urology Place",
    imageUrl: "https://cdn.sanity.io/images/example.jpg",
  });
  assert.deepEqual(node["@type"], ["IndividualPhysician", "Physician"]);
  assert.equal(node["@id"], "https://theurologyplace.com/about-us#physician-ca09064b-cea2-4992-9bd1-4349faab3db6");
  assert.equal(node.name, "Naveen Kella, MD");
  assert.equal(node.description, "Founder of The Urology Place");
  assert.equal(node.url, "https://theurologyplace.com/about-us");
  assert.deepEqual(node.practicesAt, { "@id": "https://theurologyplace.com/#clinic" });
  assert.equal("memberOf" in node, false);
  assert.equal("honorificPrefix" in node, false);
  assert.equal("aggregateRating" in node, false);
  assert.equal("hasCredential" in node, false);
  assert.notEqual(node["@id"], "https://theurologyplace.com/about-us#person-naveen-kella");
});

test("breadcrumbs follow navigation labels and canonical URLs", () => {
  assert.equal(breadcrumbList("/", "Home"), null);

  const rezum = breadcrumbList("/men/enlarged-prostate/rezum", "Ignored SEO title");
  const names = (rezum?.itemListElement as Array<{ name: string; item: string }>).map(
    (item) => item.name,
  );
  assert.deepEqual(names, ["Home", "Men", "Enlarged Prostate", "Rezūm"]);
  const items = rezum?.itemListElement as Array<{ item: string }>;
  assert.equal(items[0].item, "https://theurologyplace.com");
  assert.equal(items[3].item, "https://theurologyplace.com/men/enlarged-prostate/rezum");
  assert.equal(JSON.stringify(rezum).includes("www."), false);

  const appointment = breadcrumbList(
    "/men/prostate-cancer/tulsa-for-prostate/contact-us",
    "Schedule TULSA-PRO in San Antonio",
  );
  const appointmentNames = (
    appointment?.itemListElement as Array<{ name: string; item: string }>
  ).map((item) => [item.name, item.item]);
  assert.deepEqual(appointmentNames, [
    ["Home", "https://theurologyplace.com"],
    ["Men", "https://theurologyplace.com/men"],
    ["Prostate Cancer", "https://theurologyplace.com/men/prostate-cancer"],
    ["TULSA for Prostate", "https://theurologyplace.com/men/prostate-cancer/tulsa-for-prostate"],
    [
      "Schedule TULSA-PRO in San Antonio",
      "https://theurologyplace.com/men/prostate-cancer/tulsa-for-prostate/contact-us",
    ],
  ]);
});

test("medical pages are MedicalWebPage and appointment forms are not", () => {
  assert.equal(isMedicalInformationPath("/men/vasectomy"), true);
  assert.equal(isMedicalInformationPath("/women/kidney-stones"), true);
  assert.equal(isMedicalInformationPath("/clinical-research/bph-studies"), true);
  assert.equal(isMedicalInformationPath("/in-office-anesthesia"), true);
  assert.equal(isMedicalInformationPath("/men/vasectomy/contact-us"), false);
  assert.equal(isMedicalInformationPath("/patient-resources/contact-us"), false);
  assert.equal(isMedicalInformationPath("/financing"), false);
  assert.equal(isMedicalInformationPath("/men/prostate-cancer/prostate-biopsy"), false);
  assert.equal(isMedicalInformationPath("/men/bladder-cancer/zusduri-bcg"), false);

  const page = pageGraph({
    path: "/men/vasectomy",
    title: "No-Scalpel Vasectomy in San Antonio",
    description: "No-scalpel, no-needle vasectomy in the office at The Urology Place in San Antonio, with nitrous oxide available for comfort.",
  });
  assert.ok(page);
  assert.deepEqual(typesOf(page as never), ["BreadcrumbList", "MedicalWebPage"]);
  const medical = (page?.["@graph"] as Array<Record<string, unknown>>)[1];
  assert.equal(medical.name, "No-Scalpel Vasectomy in San Antonio");
  assert.equal(medical.specialty, "https://schema.org/Urologic");
  assert.deepEqual(medical.medicalAudience, { "@type": "Patient" });
  assert.deepEqual(medical.publisher, { "@id": "https://theurologyplace.com/#clinic" });
  assert.equal("indication" in medical, false);
  assert.equal(JSON.stringify(page).includes("FAQPage"), false);
  assert.equal(JSON.stringify(page).includes("MedicalProcedure"), false);
  assert.equal(JSON.stringify(page).includes("MedicalCondition"), false);
});

test("FAQPage is added to the medical page from the same visible questions", () => {
  const page = pageGraph({
    path: "/men/vasectomy",
    title: "No-Scalpel Vasectomy in San Antonio",
    description:
      "No-scalpel, no-needle vasectomy in the office at The Urology Place in San Antonio, with nitrous oxide available for comfort.",
    faqs: [
      {
        question: " How do I prepare for a Vasectomy? ",
        answer: "Patients need to avoid blood thinners.\n\nBring compression shorts.",
      },
      { question: "   ", answer: "Ignored" },
      { question: "How do I prepare for a Vasectomy?", answer: "This duplicate is dropped." },
    ],
  });
  assert.ok(page);
  const nodes = page?.["@graph"] as Array<Record<string, unknown>>;
  assert.equal(nodes.length, 2);
  assert.equal(nodes[0]["@type"], "BreadcrumbList");
  assert.deepEqual(nodes[1]["@type"], ["MedicalWebPage", "FAQPage"]);
  assert.equal(nodes[1]["@id"], "https://theurologyplace.com/men/vasectomy#webpage");
  assert.equal(nodes[1].name, "No-Scalpel Vasectomy in San Antonio");
  const questions = nodes[1].mainEntity as Array<{
    "@type": string;
    name: string;
    acceptedAnswer: { "@type": string; text: string };
  }>;
  assert.equal(questions.length, 1);
  assert.equal(questions[0]["@type"], "Question");
  assert.equal(questions[0].name, "How do I prepare for a Vasectomy?");
  assert.equal(questions[0].acceptedAnswer["@type"], "Answer");
  assert.equal(
    questions[0].acceptedAnswer.text,
    "Patients need to avoid blood thinners.\nBring compression shorts.",
  );
  assert.equal(JSON.stringify(page).split('"FAQPage"').length - 1, 1);
  assert.equal(faqQuestionNodes([{ question: "Only a heading", answer: "  " }]).length, 0);
});

test("accordion FAQ text is the structured-data answer", () => {
  assert.equal(gainswaveFaqs.length, 10);
  assert.equal(hormoneFaqs.length, 8);
  assert.equal(
    gainswaveFaqs[0]?.question,
    "What is Low Intensity Shockwave Therapy or GAINSWave?",
  );
  assert.match(gainswaveFaqs[0]?.answer ?? "", /LI-SWT or GAINSWave is a protocol/);
  assert.match(gainswaveFaqs[4]?.answer ?? "", /Enhanced erections/);
  assert.match(gainswaveFaqs[4]?.answer ?? "", /Better orgasms/);
  assert.equal(uroliftFaqs.length, 3);
  assert.equal(uroliftFaqs[0]?.question, "How does the UroLift System work?");
  assert.match(uroliftFaqs[0]?.answer ?? "", /small, permanent implants/);
  assert.equal(peyroniesFaqs.length, 3);
  assert.equal(peyroniesFaqs[1]?.question, "Does GAINSWave Help with Peyronie's?");
  assert.match(peyroniesFaqs[1]?.answer ?? "", /^GAINSWave or low intensity shockwave/);
  assert.match(peyroniesFaqs[2]?.answer ?? "", /hormone replacement therapy here\./);
  assert.equal(nuclearFaqs.length, 5);
  assert.equal(nuclearFaqs[0]?.question, "What are the common side effects of Pluvicto?");
  assert.match(nuclearFaqs[1]?.answer ?? "", /It's crucial to report/);
  assert.equal(bladderFaqs.length, 3);
  assert.equal(bladderFaqs[0]?.question, "What is a Cystoscopy?");
  assert.match(bladderFaqs[1]?.answer ?? "", /Urinalysis/);
  assert.match(bladderFaqs[2]?.answer ?? "", /Staging and Grading/);
  for (const entries of [uroliftFaqs, peyroniesFaqs, nuclearFaqs, bladderFaqs]) {
    const names = entries.map((item) => item.question);
    assert.equal(new Set(names).size, names.length);
    for (const item of entries) {
      assert.equal(item.question.length > 0, true);
      assert.equal(item.answer.length > 0, true);
    }
  }
  const uroliftPage = read("app/men/enlarged-prostate/urolift/page.tsx");
  const uroliftContent = read("app/components/urolift-page-content.tsx");
  assert.match(uroliftPage, /faqs=\{FAQ_ENTRIES\}/);
  assert.match(uroliftContent, /FAQ_ITEMS/);
  assert.equal(uroliftContent.includes("How does the UroLift System work?"), false);
  assert.match(read("app/men/male-sexual-dysfunction/peyronies/page.tsx"), /faqs=\{FAQ_ENTRIES\}/);
  assert.equal(
    read("app/components/peyronies-disease-page-content.tsx").includes("Can I Just Take Pills"),
    false,
  );
  assert.match(read("app/men/prostate-cancer/nuclear-medicine/page.tsx"), /faqs=\{FAQ_ENTRIES\}/);
  assert.match(read("app/men/bladder-cancer/page.tsx"), /faqs=\{FAQ_ENTRIES\}/);
  const gainswaveLocation = gainswaveFaqs.find((item) => item.question.startsWith("Where can I get"));
  assert.match(gainswaveLocation?.answer ?? "", /9618 Huebner Rd Suite 120, San Antonio, Texas/);
  assert.equal((gainswaveLocation?.answer ?? "").includes("Austin"), false);
  assert.equal((gainswaveLocation?.answer ?? "").includes("3810"), false);
  assert.equal((gainswaveLocation?.answer ?? "").includes("theurologyplace.com"), false);
  const pellets = hormoneFaqs.find((item) => item.question === "How can bioidentical hormones help me?");
  assert.match(pellets?.answer ?? "", /^Pellets can:\nIncrease energy/);
  assert.equal(
    faqAnswerText(
      createElement(
        "p",
        null,
        "Text with a ",
        createElement("a", { href: "/men/enlarged-prostate/prostatic-artery-embolization" }, "link label"),
        ".",
      ),
    ),
    "Text with a link label.",
  );
  assert.equal(
    portableTextToPlain([
      {
        _type: "block",
        children: [{ text: "Bring a list." }, { text: " Ask the clinic." }],
      },
      {
        _type: "block",
        listItem: "bullet",
        children: [{ text: "How long the visit usually takes" }],
      },
    ]),
    "Bring a list. Ask the clinic.\nHow long the visit usually takes",
  );
});

test("the remaining shortened titles render at or under 65 characters", () => {
  const suffix = " | The Urology Place";
  const titles = [
    "GAINSWave: Erectile Dysfunction, San Antonio",
    "Zusduri & BCG for Bladder Cancer, San Antonio",
  ];
  for (const title of titles) {
    const rendered = renderedDocumentTitle(title);
    assert.equal(rendered, `${title}${suffix}`);
    assert.equal(rendered.replace(/\s+/g, " ").trim().length <= 65, true, rendered);
    assert.match(rendered, /San Antonio/);
    assert.match(rendered, /\| The Urology Place$/);
  }
  const sources = [
    ["app/men/male-sexual-dysfunction/gainswave/page.tsx", "GAINSWave: Erectile Dysfunction, San Antonio"],
    ["app/men/bladder-cancer/zusduri-bcg-en-block/page.tsx", "Zusduri & BCG for Bladder Cancer, San Antonio"],
  ] as const;
  for (const [source, title] of sources) {
    const file = read(source);
    assert.match(file, new RegExp(`title: "${title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
    assert.equal(file.includes("GAINSWave for Erectile Dysfunction in San Antonio"), false);
    assert.equal(file.includes("Schedule Enlarged Prostate Care in San Antonio"), false);
    assert.equal(file.includes("Zusduri & BCG for Bladder Cancer in San Antonio"), false);
  }
  assert.equal(
    existsSync(path.join(root, "app/men/enlarged-prostate/contact-us/page.tsx")),
    false,
  );
});

test("blog posts use the article title, publication date, and an author only when one is set", () => {
  const anonymous = blogPostingNode({
    path: "/patient-resources/blog/urolift-myths-and-misconceptions",
    headline: "UroLift Myths and Misconceptions",
    description: "A urology article.",
    datePublished: "2019-10-23T21:17:00.000Z",
    imageUrl: "https://cdn.sanity.io/images/example.jpg",
  });
  assert.equal(anonymous?.["@type"], "BlogPosting");
  assert.equal(anonymous?.datePublished, "2019-10-23T21:17:00.000Z");
  assert.equal("dateModified" in (anonymous ?? {}), false);
  assert.equal("author" in (anonymous ?? {}), false);
  assert.equal(JSON.stringify(anonymous).includes("2026-03-26"), false);
  assert.deepEqual(anonymous?.publisher, { "@id": "https://theurologyplace.com/#clinic" });

  const authored = blogPostingNode({
    path: "/patient-resources/blog/how-to-pick-an-expert-prostate-cancer-surgeon",
    headline: "How to Pick an Expert Prostate Cancer Surgeon",
    description: "A urology article.",
    datePublished: "2019-10-23T20:25:00.000Z",
    dateModified: "2019-11-01T00:00:00.000Z",
    authorName: "Dr. Naveen Kella",
  });
  assert.deepEqual(authored?.author, {
    "@type": "Person",
    "@id": "https://theurologyplace.com/about-us#person-naveen-kella",
    name: "Naveen Kella",
    honorificPrefix: "Dr.",
  });
  assert.notEqual(
    (authored?.author as { "@id": string })["@id"],
    "https://theurologyplace.com/about-us#physician-ca09064b-cea2-4992-9bd1-4349faab3db6",
  );
  assert.equal(authored?.dateModified, "2019-11-01T00:00:00.000Z");
});

test("new blog posts and treatment pages use the shared builders", () => {
  const article = read("app/patient-resources/blog/[slug]/page.tsx");
  assert.match(article, /authorName: post\.author\?\.name/);
  assert.match(article, /dateModified: isoTimestamp\(post\.updatedAt\)/);
  assert.doesNotMatch(article, /_updatedAt/);
  const treatment = read("app/components/treatment-page/treatment-page-view.tsx");
  assert.match(treatment, /treatmentPageSeo\(page\)/);
  assert.match(treatment, /<PageJsonLd/);
  const layout = read("app/layout.tsx");
  assert.match(layout, /siteGraph\(\)/);
});
