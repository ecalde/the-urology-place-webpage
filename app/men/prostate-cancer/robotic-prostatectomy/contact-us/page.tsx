import { ContactFormTemplate } from "@/app/components/contact-form-template";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const pageStructuredData = {
  path: "/men/prostate-cancer/robotic-prostatectomy/contact-us",
  title: "Schedule Robotic Prostatectomy in San Antonio",
  description:
    "Request a robotic prostatectomy consultation with Dr. Naveen Kella at The Urology Place in San Antonio.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function ContactUsForRoboticProstatectomyPage() {
  return (
    <>
    <PageJsonLd
      path={pageStructuredData.path}
      title={pageStructuredData.title}
      description={pageStructuredData.description}
    />
    <ContactFormTemplate
      pageName="Robotic Prostatectomy"
      serviceName="Robotic Prostatectomy"
      category="Men > Prostate Cancer"
      sourcePath="/men/prostate-cancer/robotic-prostatectomy/contact-us"
    />
    </>
  );
}

