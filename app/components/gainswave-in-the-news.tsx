import type { GainswaveNewsItem } from "@/app/data/gainswave-in-the-news";
import { GAINSWAVE_IN_THE_NEWS } from "@/app/data/gainswave-in-the-news";
import Image from "next/image";

function isArticle(item: GainswaveNewsItem): item is Extract<GainswaveNewsItem, { kind: "article" }> {
  return item.kind === "article";
}

function isQuote(item: GainswaveNewsItem): item is Extract<GainswaveNewsItem, { kind: "quote" }> {
  return item.kind === "quote";
}

function isStat(item: GainswaveNewsItem): item is Extract<GainswaveNewsItem, { kind: "stat" }> {
  return item.kind === "stat";
}

function ExternalLinkIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M6 14L14 6M14 6H8.5M14 6v5.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArticleCell({
  source,
  tagline,
  badge,
  href,
  image,
}: Extract<GainswaveNewsItem, { kind: "article" }>) {
  return (
    <li className="h-full bg-white">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${source}${badge ? `, ${badge}` : ""} (opens in a new tab)`}
        className="group flex h-full flex-col px-5 py-5 transition hover:bg-blue-50/70 focus:outline-none focus-visible:bg-blue-50/80 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 md:px-6 md:py-6"
      >
        <div className="flex items-start gap-3">
          {image ? (
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100">
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="48px" />
            </div>
          ) : null}
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold leading-snug tracking-tight text-slate-900 group-hover:text-blue-800">
              {source}
            </h3>
            {badge ? (
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">{badge}</p>
            ) : null}
            {tagline ? <p className="mt-2 text-sm leading-relaxed text-slate-600">{tagline}</p> : null}
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
          Read more
          <span className="transition motion-safe:group-hover:translate-x-0.5">
            <ExternalLinkIcon />
          </span>
          <span className="sr-only">, opens in a new tab</span>
        </span>
      </a>
    </li>
  );
}

export function GainswaveInTheNewsSection() {
  const articles = GAINSWAVE_IN_THE_NEWS.filter(isArticle);
  const quotes = GAINSWAVE_IN_THE_NEWS.filter(isQuote);
  const stats = GAINSWAVE_IN_THE_NEWS.filter(isStat);

  return (
    <section
      className="relative border-t border-slate-200 bg-slate-50"
      aria-labelledby="gainswave-in-the-news-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="gainswave-in-the-news-heading"
            className="text-2xl font-bold tracking-tight text-blue-700 md:text-3xl"
          >
            In the news
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-[15px]">
            Press coverage, research context, and highlights — plus perspectives from men who&apos;ve explored care.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Outlet links open in a new tab. Quotes and statistics are for reading on this page only.
          </p>
        </header>

        {stats.length > 0 || articles.length > 0 ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {stats.length > 0 ? (
              <ul className="grid gap-px bg-slate-200 sm:grid-cols-2">
                {stats.map((item) => (
                  <li key={item.value} className="bg-slate-50 px-6 py-6 md:px-8 md:py-8">
                    <p className="text-4xl font-bold leading-none tracking-tight text-blue-700 tabular-nums md:text-5xl">
                      {item.value}
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-pretty text-slate-600 md:text-[15px]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}

            {articles.length > 0 ? (
              <>
                <div
                  className={`border-slate-200 px-5 py-3.5 md:px-6 ${stats.length > 0 ? "border-t" : ""}`}
                >
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Press and research
                  </h3>
                </div>
                <ul className="grid gap-px border-t border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
                  {articles.map((item) => (
                    <ArticleCell key={item.href} {...item} />
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        ) : null}

        {quotes.length > 0 ? (
          <div className="mt-14 md:mt-16">
            <h3 className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              In their words
            </h3>
            <div className="mx-auto mt-8 grid max-w-5xl gap-10 md:mt-10 md:grid-cols-2 md:gap-0">
              {quotes.map((item, index) => (
                <figure
                  key={item.attribution ?? item.quote}
                  className={
                    index % 2 === 0
                      ? "md:border-r md:border-slate-200 md:pr-10 lg:pr-14"
                      : "md:pl-10 lg:pl-14"
                  }
                >
                  <blockquote>
                    <p className="font-serif text-xl italic leading-relaxed text-slate-800 md:text-2xl md:leading-snug">
                      <span className="mr-1 not-italic text-blue-600" aria-hidden>
                        &ldquo;
                      </span>
                      {item.quote}
                      <span className="not-italic text-blue-600" aria-hidden>
                        &rdquo;
                      </span>
                    </p>
                  </blockquote>
                  {item.attribution ? (
                    <figcaption className="mt-5 text-sm font-semibold text-slate-700">{item.attribution}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
