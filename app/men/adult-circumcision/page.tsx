import { AdultCircumcisionPageContent } from "@/app/components/adult-circumcision-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";
import { FAQ_ENTRIES } from "@/app/lib/faq/adult-circumcision";

const pageStructuredData = {
  path: "/men/adult-circumcision",
  title: "Adult Circumcision in San Antonio",
  description:
    "Board-certified urologists perform in-office adult circumcision in San Antonio, with local anesthesia, nitrous oxide, and telemedicine for out-of-town patients.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function AdultCircumcisionPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <AdultCircumcisionPageContent />
    </>
  );
}
