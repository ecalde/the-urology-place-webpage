import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/tulsa-for-prostate/contact-us",
  title: "Schedule TULSA-PRO in San Antonio",
  description:
    "Request a TULSA-PRO prostate treatment consultation at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForTulsaForProstatePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="TULSA for Prostate"
      serviceName="TULSA for Prostate"
      category="Men > Prostate Cancer"
      sourcePath="/men/prostate-cancer/tulsa-for-prostate/contact-us"
    />
    </>
  );
}

