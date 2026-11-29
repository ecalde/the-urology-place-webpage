import { LaserTreatmentPageContent } from "@/app/components/laser-treatment-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";
import { FAQ_ENTRIES } from "@/app/lib/faq/laser-treatment";

const pageStructuredData = {
  path: "/men/enlarged-prostate/laser-treatment",
  title: "Laser Treatment for BPH in San Antonio",
  description:
    "Greenlight and Thulium laser photoselective vaporization for enlarged prostate (BPH) at The Urology Place in San Antonio, compared with TURP.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function LaserTreatmentPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <LaserTreatmentPageContent />
    </>
  );
}
