import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

export const FAQ_ITEMS = [
  {
    id: "prepare",
    question: "How do I prepare for a Vasectomy?",
    answer: (
      <p>
        Patients need to avoid blood thinners up to 7 days prior to their procedure, 
        trim the hair around the area with clippers only, razors increase risk for 
        contamination and infection. Also, patients need to purchase and bring compression 
        shorts to their appointment. Please review the aftercare section ahead of time to prepare. 
      </p>
    ),
  },
  {
    id: "sexual",
    question: "How will vasectomy affect my sexual function?",
    answer: (
      <p>
        99% of your ejaculate is preserved, with only the sperm removed. 
        Your erection and orgasm should be the same. 
        You can have sex as early as one week after a vasectomy. 
        You might see some blood in the ejaculate, but this is uncommon. 
        You MUST use another form of birth control until you confirm there is no more sperm.
      </p>
    ),
  },
  {
    id: "separate-appt",
    question:
      "Do I need a separate appointment for consultation and the vasectomy?",
    answer: (
      <p>
        Most insurances require separate consultation prior to your vasectomy. 
        Self pay patients who are confident in their decision to have a vasectomy 
        can schedule the consult and procedure in the same visit. We will make every 
        effort to respect your time and get as short of a wait as possible for your consultation.
      </p>
    ),
  },
  {
    id: "drive",
    question: "Can I drive myself home after vasectomy?",
    answer: (
      <p>
        Yes. If you choose our option to have nitrous gas, you can still drive yourself home safely.
      </p>
    ),
  },
  {
    id: "freeze",
    question: "Can I freeze sperm just in case?",
    answer: (
      <p>
        This is done by cryopreservation. Fertility centers can do this for around $300 per year. 
        Please contact a fertility center if you are interested. We generally do not encourage 
        your decision for vasectomy if you want to cryopreserve.
      </p>
    ),
  },
  {
    id: "no-needle",
    question: "Is the 'no needle' 'no scalpel' operation better?",
    answer: (
      <p>
        Dr Kella has extensively researched this commonly performed procedure. 
        Studies indicate this is the least invasive and most comfortable way to perform a vasectomy.
      </p>
    ),
  },
  {
    id: "unprotected",
    question: "When can I have unprotected sex after vasectomy?",
    answer: (
      <p>
        Normally, we have you wait a few months and ejaculate 25-30 times during that time period. 
        A test is done to confirm the absence of sperm.
      </p>
    ),
  },
  {
    id: "risks",
    question: "What are the risks of a vasectomy?",
    answer: (
      <p>
        1% of vasectomies can fail, without warning.
        1% complain of ongoing pain. This is known as post vasectomy pain syndrome.
        1% develop a hematoma. This can be drained surgically or will just slowly resolve on its own.
        You may see some blood in the ejaculate initially. This goes away quickly.
      </p>
    ),
  },
  {
    id: "laser",
    question: "Is there such a thing as laser vasectomy?",
    answer: (
      <p>
        No-there is no such thing as a laser vasectomy. However, The Urology Place offers a minimally 
        invasive approach with the no-scalpel technique. This modern technique provides a faster recovery 
        time compared to the traditional vasectomy procedure. 
      </p>
    ),
  },
] as const;

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
