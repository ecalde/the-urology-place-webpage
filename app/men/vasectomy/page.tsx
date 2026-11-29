import { VasectomyPageContent } from "@/app/components/vasectomy-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";
import { FAQ_ENTRIES } from "@/app/lib/faq/vasectomy";

const pageStructuredData = {
  path: "/men/vasectomy",
  title: "No-Scalpel Vasectomy in San Antonio",
  description:
    "No-scalpel, no-needle vasectomy in the office at The Urology Place in San Antonio, with nitrous oxide available for comfort.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function VasectomyPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <VasectomyPageContent />
    </>
  );
}
