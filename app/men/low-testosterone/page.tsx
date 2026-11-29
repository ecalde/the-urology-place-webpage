import { LowTestosteronePageContent } from "@/app/components/low-testosterone-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";
import { FAQ_ENTRIES } from "@/app/lib/faq/hormone-replacement";

const pageStructuredData = {
  path: "/men/low-testosterone",
  title: "Low Testosterone Treatment in San Antonio",
  description:
    "Low testosterone evaluation and treatment for men at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function LowTestosteronePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <LowTestosteronePageContent />
    </>
  );
}
