import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/male-sexual-dysfunction/gainswave/contact-us",
  title: "Schedule GAINSWave in San Antonio",
  description:
    "Request a GAINSWave shockwave therapy appointment for erectile dysfunction at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForGainswavePage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="GAINSWave"
      serviceName="GAINSWave"
      category="Men > Male Sexual Dysfunction"
      sourcePath="/men/male-sexual-dysfunction/gainswave/contact-us"
    />
    </>
  );
}

