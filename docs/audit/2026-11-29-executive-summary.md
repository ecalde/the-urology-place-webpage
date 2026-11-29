# The Urology Place website review

**For Dr. Naveen Kella**  
**29 November 2026**

This note summarizes an independent review of theurologyplace.com and the corrections made afterward. The full measurements are in the technical audit dated the same day.

## Why this review was done

In November 2026, SocialSaiya presented an SEO audit and proposed a new website. The audit gave the site a score of 78 out of 100 and listed hundreds of issues. The useful question was which of those issues were real problems on the live site, and whether fixing them required throwing the current site away.

We measured the live site on 26 November, before the corrections, and again on 29 November, after them. We used the same rules both times. We did not invent a new score, and we did not rerun SocialSaiya’s tool. This review does not say the practice is ranking higher, getting more calls, or booking more appointments. Those results are not visible without Google Search Console and a period of monitoring.

## What was actually wrong

Several of SocialSaiya’s points were real and worth fixing:

- The sitemap sent Google to the `www` address, which immediately redirected. Every sitemap address did this.
- Four homepage links pointed at the temporary developer address instead of the public site.
- Important section and treatment pages were not linked from the rest of the site, so a crawler could not find them by following links.
- Many page titles and descriptions were longer than the usual display length.
- The homepage’s main heading said “Experience Matters” and did not say urology or San Antonio.
- The same heading was reused on paired men’s and women’s pages.
- The site had no structured data, which is the machine-readable description of the practice, the physician, and the articles.
- Two articles linked to old addresses that no longer existed: the UroLift article and the testosterone article.
- The privacy policy showed two different “last updated” dates, and some forms reached it through an extra redirect.
- The blog’s newest public article is still from 14 November 2019.
- Directory listings (Birdeye, WebMD, MapQuest, and others) have not matched the website’s address and hours. That is outside the website itself.
- Mobile pages were carrying very large images. The homepage was transferring about 3.8 megabytes of images on a simulated phone connection, and the main announcement slides were about 2.6 megabytes of that.

Some claims did not match the live site. The two treatment pages named as broken were already working. The developer address was already permanently redirecting to the public site. JavaScript and CSS files were already compressed and were not redirecting. Two pages are deliberately kept out of Google (`/studio` and the circumcision photo gallery). That is intentional, not an error. A claim of 85 pages that “cannot be indexed” was not reproduced on the public pages we crawled.

We do not have a signed-in view of Google Search Console, so we cannot say which pages Google has actually indexed.

## What was corrected

The work was done on the existing site. Patients still see the same practice, the same design, and the same treatment pages.

- Sitemap addresses now point at the final public URLs. The old incorrect sitemap line was removed.
- Homepage links no longer point at the developer address. That address still permanently redirects to the public site.
- Category and treatment pages that had no incoming links are now linked from the navigation.
- The two broken article links now go directly to the UroLift page and the low-testosterone page. The old short addresses permanently redirect to those pages and keep any tracking parameters.
- Titles and descriptions were shortened. Three titles remain slightly long because they need both the treatment name and “San Antonio.” No title or description is missing or duplicated.
- Each page has one main heading, and shared headings were rewritten. The homepage heading is now “Urology Care in San Antonio.” “Experience Matters” is still the tagline patients see.
- Structured data was added for the clinic, the physician, breadcrumbs, and the six articles. FAQ markup was deliberately not added.
- Contact forms now link straight to the privacy policy. Both “last updated” dates on that page say 29 November 2026, from the same content-system timestamp. The old conflicting March date is gone.
- Large images were recompressed. On the lab test, the homepage’s image download fell from about 3.76 MB to about 386 KB. The announcement slides fell from about 2.62 MB to about 154 KB. The UroLift article’s images fell from about 696 KB to about 28 KB.
- Footer text, review quotations, carousel buttons, and the announcement “learn more” links were made easier to see and to use.

All 77 public pages that were indexable in November are still there.

## Before and after

| | 26 November | 29 November |
|---|---:|---:|
| Public pages search engines are allowed to index | 77 | 77 |
| Sitemap addresses that redirected | 77 | 0 |
| Homepage links to the developer site | 4 | 0 |
| Public pages with no link from the rest of the site | 21 | 9 |
| Titles that are longer than recommended | 22 | 3 |
| Descriptions that are longer than recommended | 14 | 0 |
| Pages sharing the same main heading | 4 | 0 |
| Public pages with structured data | 0 | 77 |
| Broken article links found after the first crawl | 2 | 0 |
| Homepage image download on a lab phone test | about 3.76 MB | about 386 KB |

The nine pages that are still unlinked are extra appointment addresses. The treatment page above each one already has the appointment form. They were not deleted and they were not hidden from Google.

## Mobile speed

These are laboratory tests, not measurements of real patients’ phones. They compare 28 November (evening) with the image-optimization release on 29 November. They were not repeated after the later privacy-policy text change, which does not affect these images.

| | Before | After |
|---|---:|---:|
| Homepage, phone, performance score | 76 | 96 |
| Homepage, phone, largest image paint | 7.6 seconds | 2.7 seconds |
| Homepage, desktop, performance score | 99 | 100 |
| UroLift article, phone, performance score | 77 | 96 |
| UroLift article, phone, largest image paint | 6.1 seconds | 2.7 seconds |
| Average phone score across eight pages | 86.4 | 94.6 |
| Average desktop score across eight pages | 98.9 | 99.9 |

The About Us page is the remaining slow spot on a phone. Its performance score moved from 79 to 84, and the physician portraits are still large. That is a worthwhile follow-up, not an emergency.

A secondary lab figure, Total Blocking Time, rose on several phone tests, including the homepage (about 13 milliseconds to about 87) and the enlarged-prostate page (about 17 to about 100). The pages still scored well. It is something to watch if more scripts are added. It is not the same thing as a real visitor’s tap delay.

## Accessibility

On the same lab tests, the homepage accessibility score moved from 91 to 100, and the average across the eight pages moved from 95.5 to 98.8. A perfect lab score is not a legal accessibility certification.

Separately, the readable footer text and the review quotations were darkened so they meet ordinary contrast guidance. Carousel controls were enlarged from a 10-pixel square to at least 24 pixels. All seven announcement links now have a real description instead of an empty “learn more.”

## Privacy policy

Staff can now manage the policy with the right fields:

- Both “last updated” lines use one timestamp. Today they both read 29 November 2026.
- The old hardcoded date was removed.
- The effective date has its own field and was left blank until the clinic confirms the legal date.
- The image caption has its own field. It still says the form is a sample, because the image has not been replaced.
- The existing consent image is unchanged.
- Forms go directly to the privacy page.

The date on the page is the day the content record was updated. It is not a lawyer’s certification, and this review did not determine HIPAA compliance.

## Was a new website required?

No. The confirmed technical problems were fixed on the current site.

The practice kept:

- All 77 public pages.
- The current design.
- The current medical content, aside from the specific wording and link corrections above.
- The current hosting, content system, menus, and appointment forms.

SocialSaiya correctly flagged the sitemap, the developer-address links, weak internal links, long titles, the homepage heading, missing structured data, the quiet blog, and inconsistent listings. A new website was one way to approach that list. It was not required to correct the website defects we verified. Marketing work is a separate decision and is still useful.

## What still needs a person

**The clinic, in the content system, no programming required**

1. Type the real legal effective date of the privacy policy.
2. Replace the outdated HIPAA consent image, and update the caption so it no longer says “sample.”
3. Confirm whether the site should still mention Austin.
4. Confirm Saturday hours before anyone updates Google or other directories.
5. Confirm the surgery and teaching numbers before they are used in new ads or articles.
6. Add the missing authors on the six blog posts.
7. Confirm where the TULSA out-of-town link should go.

**Marketing, or whoever holds the accounts**

- Access to Google Search Console, then a check of which pages Google has actually indexed.
- Google Business Profile.
- One consistent name, address, suite, phone, and hours on Birdeye, WebMD, MapQuest, and the other directories.
- Review responses and new reviews.
- A schedule for new patient articles. The public blog has not had a new post since 2019.
- Links from other reputable sites.
- Any future call or form tracking, only after a privacy review. Nothing was installed during this project.

**Optional technical follow-ups**

- Decide whether the nine extra appointment addresses should be linked from the site. They do not need to be removed.
- Compress the About Us portraits.
- Keep an eye on the small increase in phone “blocking time” if the site gains more scripts.
- Two maintenance items that do not affect patients: an unrelated archive test that was already failing, and a library warning that did not stop the site from building.

## Recommended next steps

1. Enter the privacy effective date and replace the consent image. Those are the only privacy items left, and they are content edits.
2. Give the practice’s webmaster or marketer access to Google Search Console and look at indexing over the next few weeks. Technical fixes can be checked immediately. Google’s own index updates on Google’s schedule.
3. Align the Google Business Profile and the major directories with the Huebner Road address, Suite 120, and the confirmed hours.
4. Decide whether new patient articles and review management are in this year’s marketing plan. That work is how search visibility grows after the technical repairs.
5. Leave the current website in place. A rebuild is not justified by the defects this review confirmed.
