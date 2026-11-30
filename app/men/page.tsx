import { CategoryOverview } from "@/app/components/category-overview";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { categoryOverviewCards, mergeCategoryOverviewCards } from "@/app/lib/category-cards";
import { heroCoverStyle } from "@/app/lib/hero-covers";
import { pageMetadata } from "@/app/lib/site-metadata";
import { treatmentServiceCards } from "@/app/lib/treatment-nav";
import { getTreatmentNav } from "@/app/lib/treatment-nav-load";

const pageStructuredData = {
  path: "/men",
  title: "Men's Urology in San Antonio",
  description:
    "Men's urologic care in San Antonio and Austin, including prostate cancer, enlarged prostate, sexual health, vasectomy, bladder cancer, and kidney stones.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default async function MenPage() {
  const cards = mergeCategoryOverviewCards(
    "/men",
    treatmentServiceCards(
      "men",
      await getTreatmentNav(),
      new Set(categoryOverviewCards("/men").map((card) => card.href)),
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
        title="Men's Urologic Care"
        subtitle="Prostate, bladder, kidney, and sexual health care at The Urology Place in San Antonio and Austin."
        sectionTitle="Men's services"
        intro="Board-certified urologists at The Urology Place treat prostate cancer, enlarged prostate, bladder cancer, kidney stones, urinary symptoms, and men's sexual and hormonal health. Choose a topic below to learn how we evaluate and treat it."
        cards={cards}
      />
    </>
  );
}
