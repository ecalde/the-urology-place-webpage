import { NuclearMedicinePageContent } from "@/app/components/nuclear-medicine-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/nuclear-medicine",
  title: "Pluvicto PSMA Therapy in San Antonio",
  description:
    "Lutetium-177 PSMA therapy (Pluvicto) for advanced prostate cancer at The Urology Place in San Antonio. Qualifications, how it works, follow-up care, and side effects.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function NuclearMedicinePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <NuclearMedicinePageContent />
    </>
  );
}
