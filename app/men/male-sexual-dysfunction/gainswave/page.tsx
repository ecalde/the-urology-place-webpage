import { GainswavePageContent } from "@/app/components/gainswave-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction/gainswave",
  title: "GAINSWave for Erectile Dysfunction in San Antonio",
  description:
    "GAINSWave low-intensity shockwave therapy for erectile dysfunction — drug-free, non-invasive treatment at The Urology Place in San Antonio and Austin.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function GainswavePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <GainswavePageContent />
    </>
  );
}
