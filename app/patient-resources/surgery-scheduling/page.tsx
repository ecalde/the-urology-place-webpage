import Image from "next/image";
import Link from "next/link";
import {
  HERO_AFTER_SLIDE_BASE,
  HERO_IMAGE_SECTION,
  HERO_SUBTITLE_ON_IMAGE,
  HERO_TITLE_ON_IMAGE,
} from "@/app/lib/hero";
import { CLINIC_PHONE, clinicPhoneTelHref } from "@/app/lib/clinic-info";
import { PageJsonLd } from "@/app/components/page-json-ld";
import { pageMetadata } from "@/app/lib/site-metadata";

const HERO_IMAGE = encodeURI("/images/prostate cancer/OR+PICTURE-2880w.JPG").replace(
  /\+/g,
  "%2B",
);

const INSTRUCTION_ITEMS = [
  "When to stop eating and drinking",
  "Which medications to take or hold",
  "Any lab work or clearance you need",
  "What to bring",
] as const;

const CALL_REASONS = [
  "Fever",
  "Inability to urinate",
  "Heavy bleeding",
  "Uncontrolled pain",
] as const;

const pageStructuredData = {
  path: "/patient-resources/surgery-scheduling",
  title: "Surgery Scheduling in San Antonio",
  description:
    "How The Urology Place schedules surgery in San Antonio: insurance verification, your arrival time and cost, written instructions, and when to call.",
} as const;

export const metadata = pageMetadata(pageStructuredData);

export default function SurgerySchedulingPage() {
  return (
    <>
      <PageJsonLd
        path={pageStructuredData.path}
        title={pageStructuredData.title}
        description={pageStructuredData.description}
      />
      <main className="min-h-screen bg-white text-slate-900 antialiased">
        <section
          className={HERO_IMAGE_SECTION}
          style={{
            backgroundImage: `url('${HERO_IMAGE}')`,
            backgroundAttachment: "fixed",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-slate-900/55" aria-hidden />
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h1 className={HERO_TITLE_ON_IMAGE}>Surgery Scheduling</h1>
            <p className={`mt-4 ${HERO_SUBTITLE_ON_IMAGE}`}>
              Preparing for surgery with The Urology Place
            </p>
          </div>
        </section>

        <section className={`${HERO_AFTER_SLIDE_BASE} bg-white`}>
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                  What happens before your procedure
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
                  We verify your insurance and authorization first, then call
                  you with your date, arrival time, and estimated cost, which
                  we collect before your procedure. You will need a responsible
                  adult to drive you home.
                </p>
                <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
                  Plans we accept are listed on the{" "}
                  <Link
                    href="/patient-resources/insurance"
                    className="font-semibold text-blue-700 underline decoration-blue-700/30 underline-offset-4 hover:text-blue-800"
                  >
                    insurance
                  </Link>{" "}
                  page.
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
                <Image
                  src="/images/join our team/Canva+-+Work+Desk+of+a+Doctor-2880w.jpg"
                  alt="Clinician working at a desk with a laptop, clipboard, and stethoscope"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 480px, 100vw"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50/80">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
              <Image
                src="/images/new patient forms/content-img-patient-forms.jpg"
                alt="Hand completing a patient form on a clipboard"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 460px, 100vw"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Written instructions
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
                You will receive written instructions covering:
              </p>
              <ul className="mt-6 space-y-3">
                {INSTRUCTION_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-base leading-relaxed text-slate-700 md:text-lg"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-base leading-relaxed text-amber-950">
                <strong className="font-semibold">Blood thinners:</strong> never
                stop these until we tell you in writing.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                After surgery
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">
                Your follow-up appointment is usually booked before surgery, and
                we will tell you exactly when to call us afterward.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg">
                These should always prompt a call:
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {CALL_REASONS.map((reason) => (
                  <li
                    key={reason}
                    className="rounded-xl bg-slate-50 px-4 py-3 text-base font-semibold text-slate-900 ring-1 ring-slate-200"
                  >
                    {reason}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-relaxed text-slate-700 md:text-lg">
                Call the office at{" "}
                <a
                  href={clinicPhoneTelHref()}
                  className="font-semibold text-blue-700 underline decoration-blue-700/30 underline-offset-4 hover:text-blue-800"
                >
                  {CLINIC_PHONE}
                </a>
                .
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
              <Image
                src="/images/privacy policy hippa/Doctor-with-Patient-scaled.jpg"
                alt="Clinician reviewing information with a patient during a visit"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 480px, 100vw"
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
