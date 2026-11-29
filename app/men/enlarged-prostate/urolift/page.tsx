import { UroliftPageContent } from "@/app/components/urolift-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { FAQ_ENTRIES } from "@/app/lib/faq/urolift";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/urolift",
  title: "UroLift for Enlarged Prostate in San Antonio",
  description:
    "UroLift for enlarged prostate (BPH) at The Urology Place in San Antonio. Minimally invasive implants, preserved sexual function, compared with other options.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function UroliftPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <UroliftPageContent />
    </>
  );
}
