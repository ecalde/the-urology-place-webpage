import { TulsaForProstatePageContent } from "@/app/components/tulsa-for-prostate-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";
import { FAQ_ENTRIES } from "@/app/lib/faq/tulsa-for-prostate";

const pageStructuredData = {
  path: "/men/prostate-cancer/tulsa-for-prostate",
  title: "TULSA-PRO for Prostate Cancer in San Antonio",
  description:
    "TULSA-PRO transurethral ultrasound ablation for prostate cancer at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function TulsaForProstatePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <TulsaForProstatePageContent />
    </>
  );
}
