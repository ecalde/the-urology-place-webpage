import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

/**
 * The three question-and-answer pairs beside the UroLift diagrams.
 * Later article sections on the same page are not part of this list.
 */
export const FAQ_ITEMS = [
  {
    id: "how-it-works",
    question: "How does the UroLift System work?",
    answer: (
      <p className="mt-3">
        The doctor places small, permanent implants into the prostate to lift and hold the
        enlarged tissue out of the way, relieving pressure on the urethra and allowing urine to
        flow. There is no cutting, heating, or removal of prostate tissue required, which means
        a minimally invasive, straightforward procedure and less downtime for patients.
      </p>
    ),
  },
  {
    id: "feel-better",
    question: "How soon will I feel better after having the UroLift System treatment?",
    answer: (
      <p className="mt-3">
        Patients may experience improvement in their lower urinary tract symptoms as early as two
        weeks after the procedure.
      </p>
    ),
  },
  {
    id: "sexual-function",
    question: "Will having the UroLift System treatment affect my sexual function?",
    answer: (
      <p className="mt-3">
        Sexual function has been preserved among the hundreds of patients treated in our
        clinical studies. This is a unique benefit of the UroLift System treatment compared
        with other BPH therapies such as TURP, laser, and even medication.
      </p>
    ),
  },
];

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
