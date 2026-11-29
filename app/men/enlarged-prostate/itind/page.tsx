import { ItindForBphPageContent } from "@/app/components/itind-for-bph-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/itind",
  title: "iTind for Enlarged Prostate in San Antonio",
  description:
    "iTind reshapes the prostatic urethra to improve urine flow, with no cutting, burning, or permanent implant. Outpatient care in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ItindForBphPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ItindForBphPageContent />
    </>
  );
}
