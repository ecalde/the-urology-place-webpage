import { AdultCircumcisionPageContent } from "@/app/components/adult-circumcision-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/adult-circumcision",
  title: "Adult Circumcision in San Antonio",
  description:
    "Board-certified urologists in San Antonio perform in-office adult circumcision with local anesthesia and nitrous oxide. Telemedicine for out-of-town patients. The Urology Place.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function AdultCircumcisionPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <AdultCircumcisionPageContent />
    </>
  );
}
