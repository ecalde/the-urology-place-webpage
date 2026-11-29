import { BladderCancerPageContent } from "@/app/components/bladder-cancer-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/bladder-cancer",
  title: "Bladder Cancer Treatment in San Antonio",
  description:
    "Bladder cancer diagnosis and treatment for men at The Urology Place in San Antonio, including surveillance and office-based therapy.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function BladderCancerMenPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <BladderCancerPageContent
      category="Men"
      sourcePath="/men/bladder-cancer"
      idPrefix="men-bladder-cancer"
    />
    </>
  );
}
