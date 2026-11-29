import { MenUrinaryIncontinencePageContent } from "@/app/components/men-urinary-incontinence-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/urinary-incontinence",
  title: "Male Urinary Incontinence Treatment in San Antonio",
  description:
    "Male urinary incontinence treatment at The Urology Place in San Antonio, including evaluation and options to improve bladder control.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function UrinaryIncontinenceMenPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <MenUrinaryIncontinencePageContent />
    </>
  );
}
