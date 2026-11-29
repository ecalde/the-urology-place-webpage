import { VanquishPageContent } from "@/app/components/vanquish-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/vanquish",
  title: "Vanquish Water Vapor in San Antonio",
  description:
    "Minimally invasive Vanquish water vapor therapy for prostate tissue ablation at The Urology Place in San Antonio, a VAPOR-2 trial site.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function VanquishPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <VanquishPageContent />
    </>
  );
}
