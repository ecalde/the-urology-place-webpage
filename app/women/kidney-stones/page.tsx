import { KidneyStonesPageContent } from "@/app/components/kidney-stones-page-content";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/women/kidney-stones",
  title: "Kidney Stone Treatment for Women in San Antonio",
  description:
    "Kidney stone diagnosis and treatment for women at The Urology Place in San Antonio, including prevention and procedure options.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function KidneyStonesWomenPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <KidneyStonesPageContent
      category="Women"
      sourcePath="/women/kidney-stones"
      idPrefix="women-kidney-stones"
    />
    </>
  );
}

