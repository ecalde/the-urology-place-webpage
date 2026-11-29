import { MaleSexualDysfunctionPageContent } from "@/app/components/male-sexual-dysfunction-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction",
  title: "Male Sexual Dysfunction Treatment in San Antonio",
  description:
    "Erectile dysfunction and male sexual health — symptoms, treatment options, and care at The Urology Place in San Antonio and Austin, Texas.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function MaleSexualDysfunctionPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <MaleSexualDysfunctionPageContent />
    </>
  );
}
