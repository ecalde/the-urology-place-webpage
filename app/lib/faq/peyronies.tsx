import Link from "next/link";

import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

/** The three question boxes at the end of the Peyronie's page. */
export const FAQ_ITEMS = [
  {
    id: "pills",
    question: "Can I Just Take Pills for My Bent Penis?",
    answer: (
      <p>
        Unfortunately, many pills are not 100% reliable. However, we have seen that the combination of
        Tadalafil and Pentoxifylline has been effective for Peyronie&apos;s. A recent randomized study has
        shown a 10% improvement in plaque and reduction of pain with the use of Tadalafil. In regards to
        Pentoxifylline, a randomized and controlled trial had shown the reduction of curvature with this
        medication.
      </p>
    ),
  },
  {
    id: "gainswave",
    question: "Does GAINSWave Help with Peyronie's?",
    answer: (
      <p>
        <Link
          href="/men/male-sexual-dysfunction/gainswave"
          className="font-medium text-sky-600 underline decoration-sky-600/80 underline-offset-2 hover:text-sky-700"
        >
          GAINSWave
        </Link>{" "}
        or low intensity shockwave therapy helps stimulate the growth of small blood vessels and nerve
        tissue. The shockwaves are able to break up microplaque as well. The American Urology Association
        considers shockwaves effective for any pain with Peyronie&apos;s, which is known as the acute phase.
        The effect of soundwaves for treating the penis curve is mixed. However, a recent study had noted
        improvement when the soundwaves were directly targeting into the plaque. Luckily, the treatment does
        not have any downtime or side-effects associated.
      </p>
    ),
  },
  {
    id: "testosterone",
    question: "Does Testosterone Help with Peyronies?",
    answer: (
      <p>
        This is still a topic of discussion that is being researched. However, studies have shown that low
        testosterone levels are associated with Peyronie&apos;s disease. If you have symptoms of low T such
        as low energy or sleeplessness, we can check your levels and start a safe program to optimize your
        levels into a normal range. Read more about hormone replacement therapy{" "}
        <Link
          href="/men/low-testosterone"
          className="font-medium text-sky-600 underline decoration-sky-600/80 underline-offset-2 hover:text-sky-700"
        >
          here
        </Link>
        .
      </p>
    ),
  },
];

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
