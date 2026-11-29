import { ProstaticArteryEmbolizationPageContent } from "@/app/components/prostatic-artery-embolization-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/prostatic-artery-embolization",
  title: "Prostate Artery Embolization (PAE) in San Antonio, TX",
  description:
    "Prostate artery embolization (PAE) for enlarged prostate (BPH) at The Urology Place in San Antonio. Advanced, minimally invasive outpatient treatment without traditional surgery.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ProstaticArteryEmbolizationPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ProstaticArteryEmbolizationPageContent />
    </>
  );
}
