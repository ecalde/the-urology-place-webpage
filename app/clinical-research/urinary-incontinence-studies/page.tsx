import { ClinicalStudiesContactSection } from "@/app/components/clinical-studies-contact-section";
import { ClinicalStudiesList } from "@/app/components/clinical-studies-list";
import { UrinaryIncontinenceStudiesSupplementary } from "@/app/components/urinary-incontinence-studies-supplementary";
import { URINARY_INCONTINENCE_STUDY_ELIGIBILITY } from "@/app/data/clinical-study-eligibility";
import { URINARY_INCONTINENCE_STUDIES } from "@/app/data/urinary-incontinence-studies";
import { HERO_IMAGE_SECTION, HERO_SUBTITLE_ON_IMAGE, HERO_TITLE_ON_IMAGE } from "@/app/lib/hero";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const HERO_BG =
  "/images/overactive%20bladder%20studies/pexels-photo-1705093-2880w.jpeg";

const pageStructuredData = {
  path: "/clinical-research/urinary-incontinence-studies",
  title: "Urinary Incontinence Trials in San Antonio",
  description:
    "Urge incontinence and bladder-control research at The Urology Place in San Antonio, including a study of the Revi ankle implant.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function UrinaryIncontinenceStudiesPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <main className="min-h-screen bg-white text-slate-900">
      <section
        className={HERO_IMAGE_SECTION}
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-slate-900/55" aria-hidden />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <h1 className={HERO_TITLE_ON_IMAGE}>Urinary Incontinence Studies</h1>
          <p className={`mx-auto mt-6 max-w-3xl leading-relaxed ${HERO_SUBTITLE_ON_IMAGE}`}>
            Join us and participate in the new developments in medicine
          </p>
        </div>
      </section>

      <section className="rounded-t-3xl border-t border-slate-200 bg-white">
        <ClinicalStudiesList
          studies={URINARY_INCONTINENCE_STUDIES}
          heading="Explore our urinary incontinence studies"
          description="Filter by enrollment status to find studies that may be right for you. We value your participation in advancing care for bladder control and incontinence."
          filterAriaLabel="Filter urinary incontinence studies by status"
          eligibility={URINARY_INCONTINENCE_STUDY_ELIGIBILITY}
          showContactSection={false}
        />

        <UrinaryIncontinenceStudiesSupplementary />

        <div className="mx-auto max-w-6xl px-6 pb-16 md:pb-20">
          <ClinicalStudiesContactSection />
        </div>
      </section>
    </main>
    </>
  );
}
