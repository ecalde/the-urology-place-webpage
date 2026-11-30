import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  categoryCardImageSrc,
  type CategoryCard,
} from "@/app/lib/category-cards";
import { BTN_MAKE_APPOINTMENT_HERO } from "@/app/lib/button-styles";
import {
  HERO_AFTER_SLIDE_BASE,
  HERO_IMAGE_SECTION,
  HERO_SUBTITLE_ON_IMAGE,
  HERO_TITLE_ON_IMAGE,
} from "@/app/lib/hero";

const CARD_IMAGE_SIZES = "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw";

function CategoryServiceCard({ card }: { card: CategoryCard }) {
  const className =
    "group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";
  const body = (
    <>
      <div className="relative aspect-[3/2] bg-slate-100">
        <Image
          src={categoryCardImageSrc(card.imagePath)}
          alt=""
          fill
          sizes={CARD_IMAGE_SIZES}
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold tracking-tight text-slate-900">
          {card.title}
          {card.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </h3>
        {card.description ? (
          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{card.description}</p>
        ) : null}
        <span className="mt-5 text-sm font-semibold text-blue-600">Learn more</span>
      </div>
    </>
  );

  if (card.external) {
    return (
      <a
        href={card.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
      </a>
    );
  }

  return (
    <Link href={card.href} className={className}>
      {body}
    </Link>
  );
}

export function CategoryOverview({
  heroStyle,
  title,
  subtitle,
  intro,
  sectionTitle,
  cards,
}: {
  heroStyle: CSSProperties;
  title: string;
  subtitle: string;
  intro: string;
  sectionTitle: string;
  cards: readonly CategoryCard[];
}) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className={HERO_IMAGE_SECTION} style={heroStyle}>
        <div className="absolute inset-0 bg-slate-900/50" aria-hidden />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className={HERO_TITLE_ON_IMAGE}>{title}</h1>
          <p className={`mt-4 ${HERO_SUBTITLE_ON_IMAGE}`}>{subtitle}</p>
          <div className="mt-8">
            <Link href="/patient-resources/contact-us" className={BTN_MAKE_APPOINTMENT_HERO}>
              Make Appointment
            </Link>
          </div>
        </div>
      </section>

      <section className={`${HERO_AFTER_SLIDE_BASE} bg-slate-50/50`}>
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              {sectionTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg">{intro}</p>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <li key={card.href} className="h-full">
                <CategoryServiceCard card={card} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
