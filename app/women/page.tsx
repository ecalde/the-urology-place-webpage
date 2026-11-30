import { CategoryOverview } from "@/app/components/category-overview";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { categoryOverviewCards, mergeCategoryOverviewCards } from "@/app/lib/category-cards";
import { heroCoverStyle } from "@/app/lib/hero-covers";
import { pageMetadata } from "@/app/lib/site-metadata";
import { treatmentServiceCards } from "@/app/lib/treatment-nav";
import { getTreatmentNav } from "@/app/lib/treatment-nav-load";

const pageStructuredData = {
  path: "/women",
  title: "Women's Urology in San Antonio",
  description:
    "Women's pelvic and urologic care at The Urology Place in San Antonio: hematuria, Emsella, Bulkamid, hormone therapy, and kidney stones.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default async function WomenPage() {
  const cards = mergeCategoryOverviewCards(
    "/women",
    treatmentServiceCards(
      "women",
      await getTreatmentNav(),
      new Set(categoryOverviewCards("/women").map((card) => card.href)),
    ),
  );

  return (
    <>
      <PageJsonLd
        path={pageStructuredData.path}
        title={pageStructuredData.title}
        description={pageStructuredData.description}
      />
      <CategoryOverview
        heroStyle={heroCoverStyle.building}
        title="Women's Urologic Care"
        subtitle="Urinary, pelvic, and hormone care at The Urology Place in San Antonio."
        sectionTitle="Women's services"
        intro="Board-certified urologists at The Urology Place evaluate blood in the urine, urinary incontinence, hormone concerns, and kidney stones. Choose a topic below to learn how we evaluate and treat it."
        cards={cards}
      />
    </>
  );
}
