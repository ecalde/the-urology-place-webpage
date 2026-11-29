import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction/peyronies/contact-us",
  title: "Schedule Peyronie's Disease Care in San Antonio",
  description:
    "Request a Peyronie's disease evaluation and treatment appointment at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForPeyroniesDiseasePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Peyronie's Disease"
      serviceName="Peyronies Disease"
      category="Men > Male Sexual Dysfunction"
      sourcePath="/men/male-sexual-dysfunction/peyronies/contact-us"
    />
    </>
  );
}

