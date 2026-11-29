import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction/contact-us",
  title: "Schedule Sexual Health Care in San Antonio",
  description:
    "Request an appointment for erectile dysfunction and male sexual health care at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForMaleSexualDysfunctionPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Male Sexual Dysfunction"
      serviceName="Male Sexual Dysfunction"
      category="Men > Male Sexual Dysfunction"
      sourcePath="/men/male-sexual-dysfunction/contact-us"
    />
    </>
  );
}

