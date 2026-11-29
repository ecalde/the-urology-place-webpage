import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/prostate-biopsies/contact-us",
  title: "Schedule a Prostate Biopsy in San Antonio",
  description:
    "Request a transperineal prostate biopsy appointment at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForProstateBiopsiesPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Prostate Biopsies"
      serviceName="Prostate Biopsies"
      category="Men > Prostate Cancer"
      sourcePath="/men/prostate-cancer/prostate-biopsies/contact-us"
    />
    </>
  );
}

