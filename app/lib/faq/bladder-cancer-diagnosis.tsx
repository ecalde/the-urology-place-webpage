import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

/** Visible diagnosis questions. The accordion renders these nodes. */
export const FAQ_ITEMS = [
  {
    id: "cystoscopy",
    question: "What is a Cystoscopy?",
    answer: (
      <p>
        A simple procedure where a doctor uses a thin, flexible tube with a
        camera (called a cystoscope) to look inside your bladder and urethra.
        It helps find problems like tumors, bleeding, or infections
      </p>
    ),
  },
  {
    id: "tests",
    question: "What Tests Are Involved?",
    answer: (
      <ul className="list-none space-y-3 pl-0">
        <li>
          <span className="font-semibold text-slate-900">Urinalysis</span>
          {" – "}
          Checks your urine for blood or signs of infection.
        </li>
        <li>
          <span className="font-semibold text-slate-900">Urine Cytology</span>
          {" – "}
          A lab looks at your urine under a microscope to find cancer cells.
        </li>
        <li>
          <span className="font-semibold text-slate-900">Cystoscopy</span>
          {" – "}
          A thin tube with a camera is used to look inside your bladder.
        </li>
        <li>
          <span className="font-semibold text-slate-900">Biopsy</span>
          {" – "}
          During a cystoscopy, the doctor may take a small tissue sample to
          check for cancer.
        </li>
        <li>
          <span className="font-semibold text-slate-900">Imaging Tests</span>
          {" – "}
          CT scan, MRI, or ultrasound helps show the bladder and nearby organs
          to see if cancer has spread.
        </li>
      </ul>
    ),
  },
  {
    id: "after-diagnosis",
    question: "What Happens After Diagnosis?",
    answer: (
      <div className="space-y-5">
        <div>
          <p className="font-semibold text-slate-900">Staging and Grading</p>
          <p className="mt-1">
            Doctors find out how far the cancer has spread (stage) and how
            aggressive it is (grade). This helps decide the best treatment.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">
            Discussing Treatment Options
          </p>
          <p className="mt-1">
            You&apos;ll meet with your care team to talk about treatments.
            These may include surgery, chemotherapy, immunotherapy, or a mix.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">
            Creating a Treatment Plan
          </p>
          <p className="mt-1">
            A personalized plan is made based on your health, cancer stage, and
            preferences.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Second Opinions</p>
          <p className="mt-1">
            You can ask another specialist to review your diagnosis and plan if
            you want reassurance.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Support and Planning</p>
          <p className="mt-1">
            Our team may offer support for nutrition, quitting smoking, mental
            health, and practical help like scheduling and finances.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Regular Monitoring</p>
          <p className="mt-1">
            Even after treatment starts, you&apos;ll have regular check-ups and
            tests to watch your progress.
          </p>
        </div>
      </div>
    ),
  },
];

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
