import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction/varicocele/contact-us",
  title: "Schedule Varicocele Treatment in San Antonio",
  description:
    "Request a varicocele evaluation and treatment appointment at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForVaricocelePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Varicocele"
      serviceName="Varicocele"
      category="Men > Male Sexual Dysfunction"
      sourcePath="/men/male-sexual-dysfunction/varicocele/contact-us"
    />
    </>
  );
}
