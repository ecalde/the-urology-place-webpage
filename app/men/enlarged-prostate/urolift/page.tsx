import { UroliftPageContent } from "@/app/components/urolift-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/urolift",
  title: "UroLift for Enlarged Prostate in San Antonio",
  description:
    "UroLift System for BPH at The Urology Place in San Antonio. Minimally invasive implants, preserved sexual function, and how UroLift compares to other treatment options.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function UroliftPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <UroliftPageContent />
    </>
  );
}
