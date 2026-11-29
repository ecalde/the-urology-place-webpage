import { RoboticProstatectomyPageContent } from "@/app/components/robotic-prostatectomy-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";
import { FAQ_ENTRIES } from "@/app/lib/faq/robotic-prostatectomy";

const pageStructuredData = {
  path: "/men/prostate-cancer/robotic-prostatectomy",
  title: "Robotic Prostatectomy in San Antonio",
  description:
    "Robotic prostatectomy with Dr. Naveen Kella at The Urology Place in San Antonio — experienced team, advanced technology, and resources for recovery.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function RoboticProstatectomyPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
      faqs={FAQ_ENTRIES}
    />
    <RoboticProstatectomyPageContent />
    </>
  );
}
