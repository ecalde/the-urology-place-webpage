import { HERO_SUBTITLE_ON_LIGHT, HERO_TITLE_ON_LIGHT } from "@/app/lib/hero";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/clinical-research",
  title: "Urology Clinical Trials in San Antonio",
  description:
    "Clinical research at The Urology Place in San Antonio, including studies in prostate cancer, BPH, bladder cancer, high blood pressure, and urinary incontinence.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ClinicalResearchPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <main className="min-h-screen bg-white text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h1 className={HERO_TITLE_ON_LIGHT}>
          Clinical Research
        </h1>
        <p className={`mt-6 max-w-2xl ${HERO_SUBTITLE_ON_LIGHT}`}>
          Placeholder overview for clinical research opportunities and ongoing
          studies available through the clinic.
        </p>
      </section>
    </main>
    </>
  );
}

