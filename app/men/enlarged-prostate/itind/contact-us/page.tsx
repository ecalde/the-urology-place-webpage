import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/itind/contact-us",
  title: "Schedule iTind in San Antonio",
  description:
    "Request an iTind appointment for enlarged prostate treatment at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForItindPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="iTind for Enlarged Prostate (BPH)"
      serviceName="iTind for Enlarged Prostate (BPH)"
      category="Men > Enlarged Prostate"
      sourcePath="/men/enlarged-prostate/itind/contact-us"
    />
    </>
  );
}

