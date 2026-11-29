import { faqEntriesFromItems } from "@/app/lib/faq/plain-text";

export const FAQ_ITEMS = [
  {
    id: "right-for-me",
    question: "Is laser treatment right for me?",
    answer: (
      <p>
        Laser treatment for BPH works to vaporize prostate cells rapidly and accurately. The surgeon
        directs laser energy, which causes cells to heat and vaporize. The treatment is known as
        Greenlight as well as Thulium laser. The laser is an alternative to transurethral resection of
        the prostate (TURP). Laser therapy gives patients quick symptom relief and minimal short-term
        side effects.
      </p>
    ),
  },
  {
    id: "thulium-vs-greenlight",
    question: "Is the Thulium or Greenlight laser better for enlarged prostate?",
    answer: (
      <p>
        Dr. Kella has used both systems. Both lasers are high powered and can eliminate prostate tissue
        quickly. Thulium has the advantage of being a contact laser. As a result, the laser beams cannot
        travel and damage other areas. As a result, Thulium laser can be performed without wearing
        goggles. This means the surgeon can see comfortably. Side-effect profiles are very similar.
      </p>
    ),
  },
  {
    id: "benefits",
    question: "What are the benefits of laser treatment?",
    answer: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Minimal bleeding</li>
        <li>Discharge on the same day</li>
        <li>Patients may wear a catheter for a day or two</li>
        <li>Resume activities in 3–4 days with caution</li>
        <li>Resume sexual activity and vigorous activity in 4–6 weeks</li>
        <li>Laser therapy is contact only and no erectile dysfunction has been associated with the laser</li>
        <li>Long-term success in helping urine flow</li>
      </ul>
    ),
  },
  {
    id: "thulium-safe",
    question: "Is the Thulium laser safe?",
    answer: (
      <div className="space-y-4">
        <p>
          Laser therapy with Thulium is safe and simple. The laser will coagulate blood vessels, so there
          is usually minimal bleeding.
        </p>
        <p>
          Patients can still have post-operative complications, which the doctor can discuss. However,
          these are less with laser than with TURP.
        </p>
      </div>
    ),
  },
  {
    id: "pvp-vs-turp",
    question: "Laser PVP vs. TURP",
    answer: (
      <p>
        Results indicate similar long-term outcomes. Transurethral resection of the prostate (TURP) is
        considered safe and effective. However, laser offers even quicker recovery time with fewer side
        effects. Patients will go home sooner after laser compared to TURP or even bipolar TURP.
        Ultimately, your doctor&apos;s experience will help guide you to the best choice for BPH.
      </p>
    ),
  },
  {
    id: "pvp-vs-pae",
    question: "Laser PVP vs. Prostate Artery Embolization",
    answer: (
      <p>
        Dr. Kella works with radiologists who offer prostate artery embolization (PAE). Dr. Kella and
        the radiologists believe PAE is an effective treatment for very large prostates. With PAE, the
        procedure is done similar to a coronary artery stenting procedure. An opening in your leg artery
        allows a catheter to be guided to your prostate arteries. The radiologist then sends tiny coils
        via the catheter, which cut off blood supply to the prostate. There are some risks involved, and
        not all patients respond. However, Dr. Kella thinks large prostates get a good response with
        PAE.
      </p>
    ),
  },
  {
    id: "sex-after",
    question: "Sex after Laser Prostate Surgery",
    answer: (
      <p>
        Erections should not be affected by laser therapy. The doctor will clear you to have sex a few 
        weeks after the procedure. If you have sex too early after laser surgery, your prostate may begin 
        to bleed. Patients may notice retrograde ejaculation with orgasm. However orgasm intensity after 
        laser surgery should remain the same.
      </p>
    ),
  },
] as const;

export const FAQ_ENTRIES = faqEntriesFromItems(FAQ_ITEMS);
