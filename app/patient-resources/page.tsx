import { HERO_SUBTITLE_ON_LIGHT, HERO_TITLE_ON_LIGHT } from "@/app/lib/hero";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/patient-resources",
  title: "Patient Resources in San Antonio",
  description:
    "Patient resources for The Urology Place in San Antonio, including contact, insurance, the patient portal, referrals, and policies.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function PatientResourcesPage() {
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
          Patient Resources
        </h1>
        <p className={`mt-6 max-w-2xl ${HERO_SUBTITLE_ON_LIGHT}`}>
          Placeholder overview for patient resources, including contact
          information, forms, portal access, and more.
        </p>
      </section>
    </main>
    </>
  );
}

