import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/rezum/contact-us",
  title: "Schedule Rezūm in San Antonio",
  description:
    "Request a Rezūm water vapor therapy appointment for enlarged prostate at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForRezumPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Rezūm"
      serviceName="Rezum"
      category="Men > Enlarged Prostate"
      sourcePath="/men/enlarged-prostate/rezum/contact-us"
    />
    </>
  );
}

