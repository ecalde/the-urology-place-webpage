import { EnlargedProstatePageContent } from "@/app/components/enlarged-prostate-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";
import { FAQ_ENTRIES } from "@/app/lib/faq/enlarged-prostate";

const pageStructuredData = {
  path: "/men/enlarged-prostate",
  title: "Enlarged Prostate (BPH) in San Antonio",
  description:
    "Benign prostatic hyperplasia (BPH) — symptoms, staging, and treatment options at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function EnlargedProstatePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <EnlargedProstatePageContent />
    </>
  );
}
