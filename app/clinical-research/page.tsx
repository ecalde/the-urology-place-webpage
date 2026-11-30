import { CategoryOverview } from "@/app/components/category-overview";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { categoryOverviewCards } from "@/app/lib/category-cards";
import { heroCoverStyle } from "@/app/lib/hero-covers";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/clinical-research",
  title: "Urology Clinical Trials in San Antonio",
  description:
    "Clinical research at The Urology Place in San Antonio, including studies in prostate cancer, BPH, bladder cancer, high blood pressure, and urinary incontinence.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ClinicalResearchPage() {
  return (
    <>
      <PageJsonLd
        path={pageStructuredData.path}
        title={pageStructuredData.title}
        description={pageStructuredData.description}
      />
      <CategoryOverview
        heroStyle={heroCoverStyle.building}
        title="Clinical Research"
        subtitle="Studies in prostate cancer, enlarged prostate, bladder cancer, urinary incontinence, and high blood pressure."
        sectionTitle="Study areas"
        intro="Clinical research at The Urology Place includes studies in prostate cancer, BPH, bladder cancer, high blood pressure, and urinary incontinence. Choose a topic to see what is listed and how to ask about enrollment."
        cards={categoryOverviewCards("/clinical-research")}
      />
    </>
  );
}
