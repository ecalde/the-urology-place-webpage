import { VaricocelePageContent } from "@/app/components/varicocele-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction/varicocele",
  title: "Varicocele Treatment in San Antonio, TX",
  description:
    "Varicocele embolization at The Urology Place in San Antonio. Minimally invasive, image-guided treatment for pain relief and fertility support without surgery.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function VaricocelePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <VaricocelePageContent />
    </>
  );
}
