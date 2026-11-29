import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";
import Link from "next/link";

export const FAQ_ITEMS = [
  {
    id: "comparing-options",
    question: "Is there data comparing BPH treatment options?",
    answer: (
      <p>
        BPH treatment options have become less and less invasive with clever new techniques. At The
        Urology Place, we have looked for new options with our patients with at least 3 year data
        showing durable and promising results.
      </p>
    ),
  },
  {
    id: "experience",
    question: "Does The Urology Place have experience with BPH treatments?",
    answer: (
      <p>
        We have significant experience with all the options. In fact, Dr. Kella was the first surgeon
        to perform UroLift in Texas and he was the first person to perform iTind in the Southwest.
        The Urology Place was also among the first groups in the region to partner with
        interventional radiology to offer{" "}
        <Link
          href="/men/enlarged-prostate/prostatic-artery-embolization"
          className="font-medium text-blue-600 hover:text-blue-700"
        >
          prostate artery embolization (PAE)
        </Link>
        .
      </p>
    ),
  },
  {
    id: "when-needed",
    question: "When is treatment needed?",
    answer: (
      <p>
        Patients&apos; quality of life suffers with repeated waking up at night, a dribbling stream,
        rushing to the bathroom to avoid an accident, or leaking after you have just urinated. Men with
        any of these symptoms can try medication. However, medication may not work, can create
        side-effects, and have to be taken for life. Treatment makes sense at this point.
      </p>
    ),
  },
] as const;

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
