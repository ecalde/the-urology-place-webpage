import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/nuclear-medicine/contact-us",
  title: "Schedule Pluvicto Treatment in San Antonio",
  description:
    "Request a Pluvicto PSMA therapy consultation for advanced prostate cancer at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForNuclearMedicinePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Nuclear Medicine"
      serviceName="Nuclear Medicine"
      category="Men > Prostate Cancer"
      sourcePath="/men/prostate-cancer/nuclear-medicine/contact-us"
    />
    </>
  );
}

