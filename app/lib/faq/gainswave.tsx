import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

export const FAQ_ITEMS = [
  {
    id: "what-is",
    question: "What is Low Intensity Shockwave Therapy or GAINSWave?",
    answer: (
      <p>
        LI-SWT or GAINSWave is a protocol for men to improve sexual performance, treats ED and keeps the penis
        healthy. The protocol will benefit men seeking to enhance sexual pleasure and performance.
      </p>
    ),
  },
  {
    id: "how-works",
    question: "How does LI-SWT or GAINSWave work?",
    answer: (
      <p>
        LI-SWT or GAINSWave works by using high-frequency acoustic waves to open existing blood vessels in the
        penis, stimulate the growth of new blood vessels, and eliminate micro-plaque. The result is increased
        blood flow in the penis resulting in stronger, harder and more sustainable erections.
      </p>
    ),
  },
  {
    id: "expect",
    question: "What to expect with GAINSWave?",
    answer: (
      <p>
        Acoustic therapy has been through many clinical trials. We utilize an FDA cleared device for improved
        blood flow. The GAINSWave protocol can be completed in as little as 3 weeks. Severe cases of poor erectile
        function may require more treatments. Each treatment takes 15 to 30 minutes. The treatments are done in
        the office. Our physicians will initiate the treatment protocol and one of our male medical staff may help
        with the ongoing treatments. The sessions are extremely well-tolerated. Risks are very low. As
        Board-Certified Urologists, we can address any issues and help establish expectations.
      </p>
    ),
  },
  {
    id: "how-many",
    question: "How many treatments are needed with LI-SWT or GAINSWave?",
    answer: (
      <p>
        This depends on your goals. Typically 6 – 12 treatments are needed. Some patients may benefit from
        combination treatment. Platelet rich plasma (PRP) is an option. You can learn more about PRP for ED at our
        sister website. We also have expertise with other biological growth factors such as Amniotic fluid. You can
        discuss this in detail with our Urologists.
      </p>
    ),
  },
  {
    id: "benefits",
    question: "What are the benefits of GAINSWave?",
    answer: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Enhanced erections</li>
        <li>Improved sexual performance</li>
        <li>More spontaneous erections</li>
        <li>Better orgasms</li>
      </ul>
    ),
  },
  {
    id: "advantages",
    question: "What are the advantages of LI-SWT or GAINSWave over other ED medications and treatments?",
    answer: (
      <div className="space-y-3">
        <p>LI-SWT or GAINSWave is:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Drug and surgery free</li>
          <li>Completely non-invasive</li>
          <li>Without known side-effects</li>
          <li>Simple, practically painless in-office procedure lasting 20–30 minutes</li>
          <li>No downtime</li>
          <li>Helps address the root cause of ED, which is typically poor blood flow</li>
        </ul>
      </div>
    ),
  },
  {
    id: "research",
    question: "Is there clinical research?",
    answer: (
      <p>
        Yes. At The Urology Place, we have researched LI-SWT in depth and have a wealth of experience from the
        patients we have treated.
      </p>
    ),
  },
  {
    id: "insurance",
    question: "Is GAINSWave covered by insurance?",
    answer: (
      <p>
        No. Please discuss treatment packages and pricing with the office. Specifics cannot be given out over the
        phone because every patient may have a different prescribed protocol.
      </p>
    ),
  },
  {
    id: "why-uip",
    question: "Why The Urology Place?",
    answer: (
      <div className="space-y-4">
        <p>We believe The Urology Place is the best for GAINSWave or LI-SWT.</p>
        <p>
          We are board certified Urologists with a passion for wellness. Dr Kella has treated male and female
          sexual dysfunction for years and will personally oversee your treatment. GAINSWave may be just one part
          of your treatment plan. We are San Antonio&apos;s most experienced provider for GAINSWave.
        </p>
      </div>
    ),
  },
  {
    id: "where",
    question: "Where can I get GAINSWave therapy?",
    answer: (
      <div className="space-y-4">
        <p>
          We offer GAINSWave in our San Antonio and Austin offices. Visit us at The Urology Place at 9618 Huebner
          Rd Suite 120 or in Austin at 3810 Medical Parkway, Suite 219 Austin Texas 78756
        </p>
        <p>
          <a
            href="https://www.theurologyplace.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 underline decoration-blue-600/80 underline-offset-2 hover:text-blue-700"
          >
            Visit our Austin website to learn more
          </a>
          .
        </p>
      </div>
    ),
  },
] as const;

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
