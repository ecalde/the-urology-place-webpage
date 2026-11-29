import { PeyroniesDiseasePageContent } from "@/app/components/peyronies-disease-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { FAQ_ENTRIES } from "@/app/lib/faq/peyronies";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction/peyronies",
  title: "Peyronie's Disease Treatment in San Antonio",
  description:
    "Peyronie's disease — curvature of the penis, symptoms, causes, and treatment options including Xiaflex and alternatives at The Urology Place.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function PeyroniesDiseasePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <PeyroniesDiseasePageContent />
    </>
  );
}
