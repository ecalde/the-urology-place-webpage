import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/enlarged-prostate/laser-treatment/contact-us",
  title: "Schedule Prostate Laser Treatment in San Antonio",
  description:
    "Request a GreenLight or thulium laser prostate treatment appointment at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForLaserTreatmentPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Enlarged Prostate Laser Treatment"
      serviceName="Enlarged Prostate Laser Treatment"
      category="Men > Enlarged Prostate"
      sourcePath="/men/enlarged-prostate/laser-treatment/contact-us"
    />
    </>
  );
}

