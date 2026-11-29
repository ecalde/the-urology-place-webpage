import { ProstateCancerPageContent } from "@/app/components/prostate-cancer-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer",
  title: "Prostate Cancer Treatment in San Antonio",
  description:
    "Prostate cancer treatment at The Urology Place in San Antonio — robotic surgery, radiation perspectives, active surveillance, and second opinions with Dr. Naveen Kella.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ProstateCancerMenPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ProstateCancerPageContent />
    </>
  );
}
