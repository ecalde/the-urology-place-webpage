import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/urolift/contact-us",
  title: "Schedule UroLift in San Antonio",
  description:
    "Request a UroLift appointment for enlarged prostate treatment at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForUroliftPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="UroLift"
      serviceName="UroLift"
      category="Men > Enlarged Prostate"
      sourcePath="/men/enlarged-prostate/urolift/contact-us"
    />
    </>
  );
}

