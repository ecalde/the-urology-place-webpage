import { ZusduriBcgPageContent } from "@/app/men/bladder-cancer/zusduri-bcg/page";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/bladder-cancer/zusduri-bcg-en-block",
  title: "Zusduri & BCG Bladder Cancer Treatment in San Antonio",
  description:
    "Advanced bladder cancer treatment options including Zusduri, BCG, and En Block at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ZusduriBcgEnBlockPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ZusduriBcgPageContent />
    </>
  );
}

