import { CategoryOverview } from "@/app/components/category-overview";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { categoryOverviewCards } from "@/app/lib/category-cards";
import { heroCoverStyle } from "@/app/lib/hero-covers";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/patient-resources",
  title: "Patient Resources in San Antonio",
  description:
    "Patient resources for The Urology Place in San Antonio, including contact, insurance, surgery scheduling, the patient portal, referrals, and policies.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function PatientResourcesPage() {
  return (
    <>
      <PageJsonLd
        path={pageStructuredData.path}
        title={pageStructuredData.title}
        description={pageStructuredData.description}
      />
      <CategoryOverview
        heroStyle={heroCoverStyle.building}
        title="Patient Resources"
        subtitle="Contact, insurance, surgery scheduling, the patient portal, referrals, and policies."
        sectionTitle="Resources"
        intro="Find contact information, insurance, surgery scheduling, the patient portal, referrals, policies, and help planning a visit from out of town."
        cards={categoryOverviewCards("/patient-resources")}
      />
    </>
  );
}
