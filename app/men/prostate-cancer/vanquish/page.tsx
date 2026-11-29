import { VanquishPageContent } from "@/app/components/vanquish-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/vanquish",
  title: "Vanquish Water Vapor Therapy in San Antonio, TX",
  description:
    "Vanquish Water Vapor Therapy at The Urology Place in San Antonio — minimally invasive prostate tissue ablation using water vapor. VAPOR-2 trial site; consultations and scheduling information.",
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
