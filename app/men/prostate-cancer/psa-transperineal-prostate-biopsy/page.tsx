import { ProstateBiopsyPageContent } from "@/app/components/prostate-biopsy-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/psa-transperineal-prostate-biopsy",
  title: "Transperineal Prostate Biopsy in San Antonio",
  description:
    "PSA screening and transperineal prostate biopsy with Navigo at The Urology Place in San Antonio, including MRI fusion targeting.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function PsaTransperinealProstateBiopsyPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ProstateBiopsyPageContent />
    </>
  );
}

