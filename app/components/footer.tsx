import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ClinicMapEmbed } from "@/app/components/clinic-map-embed";
import { BTN_ICON_PRIMARY } from "@/app/lib/button-styles";
import {
  CLINIC_CITY_LINE,
  CLINIC_EMAIL,
  CLINIC_LOGO_HEIGHT,
  CLINIC_LOGO_PATH,
  CLINIC_LOGO_WIDTH,
  CLINIC_BUSINESS_HOURS_ROWS,
  CLINIC_OFFICE_FAX,
  CLINIC_PHONE,
  CLINIC_REFERRAL_FAX,
  CLINIC_SOCIAL_PROFILES,
  CLINIC_STREET_ADDRESS,
  clinicPhoneTelHref,
} from "@/app/lib/clinic-info";
import { SITE_NAME } from "@/app/lib/site-metadata";

const SITE_LINKS = [
  { label: "Contact Us", href: "/patient-resources/contact-us" },
  { label: "Patient Portal", href: "/patient-resources/patient-portal" },
] as const;

const SECTION_LABEL =
  "text-xs font-semibold uppercase tracking-[0.14em] text-slate-500";

const TEXT_LINK =
  "rounded-sm font-medium text-slate-900 transition hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-30 bg-slate-50" role="contentinfo">
      <div className="h-1 bg-blue-600" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
            >
              <Image
                src={CLINIC_LOGO_PATH}
                alt={SITE_NAME}
                width={CLINIC_LOGO_WIDTH}
                height={CLINIC_LOGO_HEIGHT}
                sizes="200px"
                className="h-16 w-auto"
              />
            </Link>

            <ul className="mt-8 space-y-5">
              <Detail icon={<PhoneIcon />} label="Phone">
                <a href={clinicPhoneTelHref()} className={TEXT_LINK}>
                  {CLINIC_PHONE}
                </a>
              </Detail>
              <Detail icon={<MailIcon />} label="Email">
                <a href={`mailto:${CLINIC_EMAIL}`} className={`${TEXT_LINK} break-all`}>
                  {CLINIC_EMAIL}
                </a>
              </Detail>
              <Detail icon={<PinIcon />} label="Address">
                <p>{CLINIC_STREET_ADDRESS}</p>
                <p>{CLINIC_CITY_LINE}</p>
              </Detail>
              <Detail icon={<FaxIcon />} label="Fax">
                <p>
                  <span className="text-slate-500">Referral </span>
                  {CLINIC_REFERRAL_FAX}
                </p>
                <p className="mt-0.5">
                  <span className="text-slate-500">Office </span>
                  {CLINIC_OFFICE_FAX}
                </p>
              </Detail>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={SECTION_LABEL}>Hours</h2>
            <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {CLINIC_BUSINESS_HOURS_ROWS.map((row) => (
                <div
                  key={row.days}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-slate-500">{row.days}</dt>
                  <dd className="text-right font-medium text-slate-900">{row.hours}</dd>
                </div>
              ))}
            </dl>

            <h2 className={`${SECTION_LABEL} mt-10`}>Site Links</h2>
            <ul className="mt-4 space-y-2.5">
              {SITE_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={`text-sm ${TEXT_LINK}`}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className={SECTION_LABEL}>Location</h2>
            <ClinicMapEmbed
              height={200}
              frameClassName="mt-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"
            />

            <h2 className={`${SECTION_LABEL} mt-8`}>Follow Us</h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
              Get fresh, cutting edge health news from us
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {CLINIC_SOCIAL_PROFILES.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BTN_ICON_PRIMARY}
                  aria-label={label}
                >
                  <SocialIcon label={label} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500 md:px-6">
          © {year} {SITE_NAME}
        </p>
      </div>
    </footer>
  );
}

function Detail({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm ring-1 ring-slate-200">
        {icon}
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <div className="mt-0.5 text-sm leading-5 text-slate-900">{children}</div>
      </div>
    </li>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function PhoneIcon() {
  return (
    <Icon>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </Icon>
  );
}

function MailIcon() {
  return (
    <Icon>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
      />
    </Icon>
  );
}

function PinIcon() {
  return (
    <Icon>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
      />
    </Icon>
  );
}

function FaxIcon() {
  return (
    <Icon>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247m-14.5 0c-.64.027-1.28.068-1.913.247C2.768 7.441 2 8.375 2 9.456v6.294a2.25 2.25 0 0 0 2.25 2.25h1.091"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 8.25h10.5v-2.25a2.25 2.25 0 0 0-2.25-2.25h-6a2.25 2.25 0 0 0-2.25 2.25v2.25Z"
      />
    </Icon>
  );
}

function SocialIcon({ label }: { label: string }) {
  const className = "h-4 w-4";
  if (label === "Facebook") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    );
  }
  if (label === "YouTube") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  if (label === "X") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (label === "Instagram") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    );
  }
  if (label === "TikTok") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M21 8.2c-1.3 0-2.6-.4-3.7-1.1-1-.7-1.8-1.7-2.2-2.9V16c0 3.9-3.1 7-7 7s-7-3.1-7-7 3.1-7 7-7c.4 0 .8 0 1.2.1v3.9c-.4-.2-.8-.3-1.2-.3-1.7 0-3.1 1.4-3.1 3.1S6.6 19.9 8.3 19.9s3.1-1.4 3.1-3.1V1h3.9c.4 1.7 1.4 3.1 2.8 4.1 1 .7 2.2 1.1 3.4 1.1v2z" />
      </svg>
    );
  }
  return null;
}
