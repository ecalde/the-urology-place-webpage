import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

/** Visible Pluvicto side-effect questions. The accordion renders these nodes. */
export const FAQ_ITEMS = [
  {
    id: "common-side-effects",
    question: "What are the common side effects of Pluvicto?",
    answer: (
      <p>
        Patients often report fatigue, nausea, and loss of appetite. These effects can vary in
        intensity and duration.
      </p>
    ),
  },
  {
    id: "serious-side-effects",
    question: "Are there serious side effects to watch for?",
    answer: (
      <p>
        Yes, some patients may experience more severe reactions such as allergic reactions or
        significant changes in blood counts. It&apos;s crucial to report any unusual symptoms to your
        doctor immediately.
      </p>
    ),
  },
  {
    id: "managing-side-effects",
    question: "How can side effects be managed?",
    answer: (
      <p>
        Managing side effects often involves supportive care, such as hydration and dietary
        adjustments. Your healthcare team can provide personalized strategies to help alleviate
        discomfort.
      </p>
    ),
  },
  {
    id: "contact-doctor",
    question: "When should I contact my doctor?",
    answer: (
      <p>
        If you experience severe side effects or any new symptoms that concern you, reach out to your
        healthcare provider right away for guidance.
      </p>
    ),
  },
  {
    id: "side-effects-over-time",
    question: "Can side effects change over time?",
    answer: (
      <p>
        Yes, side effects can evolve as treatment progresses. Regular check-ins with your healthcare
        provider can help manage these changes effectively.
      </p>
    ),
  },
];

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
