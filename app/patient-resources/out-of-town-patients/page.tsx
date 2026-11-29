import { OutOfTownPatientsPageContent } from "@/app/components/out-of-town-patients-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/patient-resources/out-of-town-patients",
  title: "Out-of-Town Urology Patients in San Antonio",
  description:
    "Traveling to San Antonio for care at The Urology Place — virtual consultation, scheduling, procedures, and hotel accommodations.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function OutOfTownPatientsPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <OutOfTownPatientsPageContent />
    </>
  );
}
