import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/contact-us",
  title: "Schedule Prostate Cancer Care in San Antonio",
  description:
    "Request a prostate cancer consultation or second opinion with Dr. Naveen Kella at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForProstateCancerPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Prostate Cancer"
      serviceName="Prostate Cancer"
      category="Men > Prostate Cancer"
      sourcePath="/men/prostate-cancer/contact-us"
    />
    </>
  );
}

