import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/prostatic-artery-embolization/contact-us",
  title: "Schedule Prostate Artery Embolization in San Antonio",
  description:
    "Request a prostatic artery embolization appointment for BPH at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForPaePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Prostatic Artery Embolization (PAE)"
      serviceName="Prostatic Artery Embolization (PAE)"
      category="Men > Enlarged Prostate"
      sourcePath="/men/enlarged-prostate/prostatic-artery-embolization/contact-us"
    />
    </>
  );
}
