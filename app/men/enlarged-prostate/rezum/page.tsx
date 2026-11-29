import { RezumPageContent } from "@/app/components/rezum-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/rezum",
  title: "Rezūm for Enlarged Prostate in San Antonio",
  description:
    "Rezūm water vapor therapy for BPH at The Urology Place in San Antonio. Center of Excellence, in-office treatment, and lasting symptom relief with Dr. Naveen Kella.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function RezumPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <RezumPageContent />
    </>
  );
}
