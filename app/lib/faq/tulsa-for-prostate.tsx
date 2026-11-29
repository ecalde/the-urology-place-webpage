import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

export const FAQ_ITEMS = [
  {
    id: "inpatient-outpatient",
    question: "Is this an inpatient or outpatient procedure?",
    answer: (
      <p>
        Following the TULSA Procedure, you are discharged from the hospital the same day.
      </p>
    ),
  },
  {
    id: "duration",
    question: "How long does the procedure take?",
    answer: (
      <p>
        The procedure is performed in a single session that takes a few hours (2-4 hours). It is
        conducted under general anesthesia. After the procedure, Dr. Kella may decide to keep you in
        the hospital overnight for observation or you may go home the same day.
      </p>
    ),
  },
  {
    id: "hifu",
    question: "How does the TULSA Procedure compare to HIFU?",
    answer: (
      <p>
        The TULSA Procedure uses Directional Ultrasound delivered through the urethra.
        This means the energy is delivered directly through the urethra (which is being cooled
        throughout the procedure) to the edge of the prostate. The energy does not come through the
        rectum, leaving the rectum preserved. In addition, TULSA has rectal cooling throughout the
        procedure to further protect the rectum from any unintended heat.
      </p>
    ),
  },
  {
    id: "risks",
    question:
      "What are the risks, especially to sexual function? What are the chances of Erectile Dysfunction or retrograde ejaculation?",
    answer: (
      <p>
        As with many procedures, there are side effects associated with the TULSA Procedure. The most
        common side effects include pain/discomfort in the targeted area, blood in urine, urinary
        tract infection, urinary incontinence, and erectile dysfunction. Dr. Kella will review with
        you all the risks associated with the TULSA Procedure.
      </p>
    ),
  },
  {
    id: "insurance",
    question: "Will Medicare/private insurance cover the procedure costs?",
    answer: (
      <p>
        The procedure has a code covered by Medicare. Commercial insurances vary.
      </p>
    ),
  },
  {
    id: "painful",
    question: "Is the TULSA Procedure painful?",
    answer: (
      <p>
        The TULSA Procedure is done under general anesthesia to keep your body as still as possible
        within the MRI machine during the procedure. Patients may have minimal discomfort, which are manageable with 
        over the counter medications.
      </p>
    ),
  },
  {
    id: "catheter",
    question: "How long will I have to wear a catheter after my procedure?",
    answer: (
      <p>
        A catheter is typically in place for up to 14 days. Dr. Kella will assess your voiding
        function to confirm the appropriate removal date.
      </p>
    ),
  },
  {
    id: "recovery",
    question: "What is the recovery time?",
    answer: (
      <p>
        As observed during the pivotal study, patients typically returned to their daily activities
        (including work) within a couple of days following the procedure, and then back to baseline
        urinary/bowel quality of life within three months.
      </p>
    ),
  },
] as const;

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
