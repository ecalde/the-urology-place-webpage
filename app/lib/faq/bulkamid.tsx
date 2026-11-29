import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

export const FAQ_ITEMS = [
  {
    id: "insurance",
    question: "Does insurance cover Bulkamid?",
    answer:
      "Bulkamid is commonly covered by insurance when medically appropriate. Our staff can review your coverage and costs with you before treatment.",
  },
  {
    id: "pain",
    question: "Does the procedure hurt?",
    answer:
      "A numbing gel or local anesthetic is used, and most patients find the 10–15 minute procedure very tolerable.",
  },
  {
    id: "combine",
    question: "Can I combine treatments?",
    answer:
      "Yes. Some patients use pelvic floor therapy or Emsella along with Bulkamid. We can help you build a plan.",
  },
  {
    id: "later-surgery",
    question: "Will I be able to have surgery later if needed?",
    answer: "Yes. Bulkamid does not prevent you from having surgery later.",
  },
] as const;

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
