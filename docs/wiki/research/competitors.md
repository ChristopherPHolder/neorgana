# Competitor landscape

Research for issue #2. It answers who families compare the Neorgana® Paediatric NeuroRegeneration Program with, what those sites do, and which pages, features, flows and trust signals the rebuild should have. Product context is in [PRODUCT.md](../../../PRODUCT.md); the site map is in [site-plan.md](../site-plan.md).

**Read date.** Every source was read on **2026-12-06**. Each footnote gives the URL and that date.

**Method.**

- Competitor pages were read as text. Fonts and colours come from inspecting each homepage's HTML and inline CSS on the same day. Palettes list the most frequent hex values; WordPress default block colours are ignored.
- Imagery is described only where page text or alt text shows it. Otherwise it is "not assessed".
- "Not found" means the pages read did not show it. It does not mean the site lacks it.
- Facts marked † come from a search engine's excerpt of the cited page, not a full read.
- Medical claims are reported as the competitor makes them. None has been verified, and quoting one is not an endorsement.
- No personal or project data went into any search query.

---

## 1. Executive summary

1. **The category sells with numbers that have no source.** Four clinics marketing to parents publish improvement percentages with no cited study:
   - MexStemCells: "regenerate brain function by 85%"[^mex-autism]
   - EmCell Center: "85% of our patients reported symptom improvement"[^emcc]
   - STEM PLUS: "over 80% of autism patients"[^spl-autism]
   - Swiss Medica: "about 80% of cases", attributed to internal data[^swm-autism]

   Most then add a "not a cure" disclaimer on the same page. Neorgana's refusal to promise outcomes is rare in this market. It should read as a principle the site states, not as a gap in the evidence.

2. **"Muse" means almost nothing on its own, and outsiders now say so in public.**
   - EmCell Center sells umbilical-cord "Muse-enriched" cells[^emcc].
   - STEM PLUS "mainly use[s] Muse cells" for CP[^spl-cp].
   - Cellular Hope lists "MUSE" among its technologies[^chi-tech].
   - CellGenic sells "research use only" Muse cells to clinics and says it is "not affiliated with, licensed by, or endorsed by Dezawa's laboratory"[^cgn].

   MuseCell Innovations® (MCI) has a public verification page. It states that "a document is not verification": a clinic is authentic only if it appears on MCI's published list or MCI confirms the supply directly[^mci-verify].

3. **MCI authorisation is not exclusive to Neorgana.** MCI's directory lists 3 authorised centres in the UAE, among them **Dynasty Clinic Dubai**[^mci-patients]. Dynasty markets Muse cells for cerebral palsy and neonatal HIE[^dyn]. The same directory lists "Neorgana · Franklin, TN" (linking to neorgana.com) and "DCI · Vienna"[^mci-patients]. It does not list Mérida or Cancún by name; México points to a distributor network[^mci-patients]. Neorgana's case therefore has to rest on what is paediatric-specific: a protocol built for children, chain of custody documented for each child, clinical oversight and integration therapies. Authorisation alone does not set it apart. The directory entry also needs fixing (see §7).
4. **Price transparency is now normal among the clinics families compare.**
   - Swiss Medica publishes tiered euro prices: autism programmes from €7,700 to €25,000[^swm-price].
   - Stem Cell Institute (Panama) states "pricing starts at $15,000 USD"[^sci-apply].
   - Duke's expanded-access cord-blood infusion costs "$15,000 prior to scheduling the first visit"[^duke-faq].
   - NAPA publishes a fee schedule and cost estimators[^napa-bill].

   Neorgana publishes nothing on cost today[^neo].

5. **The best conversion flows are child-specific, short, and time-boxed.**
   - Hope AMC's form asks for the child's name, date of birth and diagnosis, takes an optional upload, offers WhatsApp as a reply channel and promises a reply "within 48 hours"[^hope-contact].
   - NAPA sets out numbered steps, each with a time frame, and offers a no-paperwork "discovery session"[^napa-reg][^napa-faq].
   - Boston Children's prices its online second opinion and states turnaround times[^bch-sop].
   - Cleveland Clinic Abu Dhabi gives each family one named coordinator[^ccad-intl].
6. **The reference institutions build trust by stating limits.**
   - Duke: "This is not a research study, but rather an infusion"[^duke-trials].
   - NAPA: "it's very difficult to judge exactly what gains your child may see"[^napa-faq].
   - DCI: "Regenerative treatments for neurological conditions in children are investigational"[^dci-ped].

   This register is the brand voice in PRODUCT.md, and no clinic competitor uses it consistently.

7. **Both partner clinics already send families towards Neorgana, but the hand-off is rough.**
   - Hope AMC's stem-cell page names Neorgana as a clinical collaborator and links to the _adult_ site. Its booking form has no Neorgana or paediatric-programme option[^hope-sc][^hope-contact].
   - DCI's paediatrics page is co-branded "in cooperation with Neorgana" and links to the paediatric site. Its Impressum is still a placeholder ("added here before the practice opens")[^dci-ped][^dci-imp].
8. **The regulatory backdrop is hostile to the category's usual claims.**
   - The FDA says regenerative products "have not been approved to treat autism", and that patients charged for them outside a trial are "likely being deceived"[^fda-consumer].
   - The FTC has acted against autism and CP claims (2018)[^ftc-2018]. It won a $5.16M judgment against Stem Cell Institute of America (announced January 2025)†[^ftc-scia].
   - Dubai's health authority (DHA) has a dedicated stem-cell services standard in force from February 2026†[^dha].

   A site that never claims efficacy and documents everything is better placed than its competitors in every market Neorgana serves.

9. **Languages are a real gap.**
   - Hope AMC runs English and Arabic[^hope-home].
   - Boston Children's international site offers English, Spanish, Arabic and Chinese[^bch-intl].
   - STEM PLUS offers 7 languages[^spl-cp]; Swiss Medica 9, plus more on a second domain[^swm-home].

   The paediatric site is English-only[^neo].

10. **Visually, the category splits into three looks.**
    - Template WordPress/Elementor sites with orange or blue accents and stock photos: Stem Cell Institute, CPI, MexStemCells, Dynasty.
    - A "premium clinical" look of deep teal and gold with Inter type: MCI.
    - Warm, editorial neutrals: DCI, and Neorgana's own live theme colour `#F2EFE9`.

    Calm and editorial is the space no paediatric clinic occupies.

---

## 2. Comparison table

Abbreviations: CP = cerebral palsy, HIE = hypoxic-ischaemic encephalopathy, ASD = autism spectrum disorder, UC = umbilical cord, MSC = mesenchymal stromal/stem cells.

| #   | Competitor                              | Country                         | Paediatric neuro conditions marketed                      | Primary CTA                             | Prices shown                               | Strongest trust signal                               | Biggest red flag                                                           | Languages                     |
| --- | --------------------------------------- | ------------------------------- | --------------------------------------------------------- | --------------------------------------- | ------------------------------------------ | ---------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------- |
| 1   | Stem Cell Institute                     | Panama                          | ASD, CP                                                   | Start Application / Book Consult (Zoom) | "Starts at $15,000" (form page only)       | 70+ papers; named founder and medical director       | Celebrity testimonial wall; "no serious adverse effects… 20,000+ patients" | EN (+ES form)                 |
| 2   | Swiss Medica                            | Serbia, Slovenia (office in CH) | ASD (CP in FAQ)                                           | Get Consultation / Apply Now            | Yes, tiered €                              | Full price table; 4-step plan                        | "about 80% of cases"; own uncontrolled studies                             | 9 + more on a second domain   |
| 3   | Bioxcellerator                          | Colombia                        | Not found (site blocked)                                  | Not found                               | Not found                                  | Not found                                            | Not found                                                                  | Not found                     |
| 4   | Cellular Performance Institute (CPI)    | Mexico (Tijuana)                | None found                                                | Book Your Appointment                   | No                                         | Named MDs; claims COFEPRIS approval                  | UFC/Joe Rogan marketing; "Is CPI selling unproven treatments? No."         | EN                            |
| 5   | Cellular Hope Institute                 | Mexico (Cancún)                 | None found                                                | Schedule your free consultation         | Generic "$5,000 to $15,000"                | Doctors' cédula numbers                              | 14-item service menu; duplicate licence numbers                            | EN                            |
| 6   | Okyanos                                 | Bahamas                         | None (adult only)                                         | Request Consultation (dead link)        | No                                         | Named staff                                          | Off-topic blog spam on the domain                                          | EN under `/vi/`               |
| 7   | Beike Biotech                           | China                           | None (now "not a clinic")                                 | Contact our team                        | No                                         | AABB scope statement; dated disclaimers              | Diagnosis dropdown on a non-clinical site                                  | EN, 中文 (form lists 12)      |
| 8   | EmCell                                  | Ukraine (Kyiv)                  | Not rendered                                              | Book an Appointment                     | No                                         | Publications and Patents pages                       | Thin, placeholder homepage                                                 | EN, BG, AR, SR, ZH            |
| 9   | MexStemCells                            | Mexico (CDMX)                   | ASD, CP                                                   | Book Appointment                        | No                                         | 2009 book; ISCT membership claim                     | "regenerate brain function by 85%"; "the only treatment"                   | EN (dead FR/DE/IT links)      |
| 10  | Global Stem Cells Group                 | USA (Miami) network             | None (B2B)                                                | Contact                                 | No                                         | Publicly traded; ISSCA                               | Network sprawl hides who treats                                            | EN                            |
| 11  | MuseCell Innovations (MCI)              | Singapore (IP licensor)         | HIE (SHIELD trial); CP/ASD only as "future research"      | Find a Healthcare Center                | n/a                                        | Verification page; directory; cited trials           | "40% … functional independence" headline numbers                           | EN                            |
| 12  | EmCell Center                           | Antigua and Barbuda             | ASD, CP                                                   | Apply now / Book an appointment         | "In writing upon approval"                 | National Stem Cell Oversight Committee licence claim | "85%… improvement"; "miracle cure" testimonial                             | EN                            |
| 13  | Dynasty Clinic                          | UAE (Dubai)                     | CP, neonatal HIE                                          | Book a Muse Cells Consultation          | No                                         | MCI-listed; strongest disclaimers                    | Condition list contradicts its own disclaimer                              | EN                            |
| 14  | STEM PLUS                               | Bulgaria (Sofia) + Kyiv         | CP, ASD                                                   | Book a consultation                     | No                                         | Licence page (not read)                              | "over 80%"; spinal-canal delivery; gene therapy for CP                     | EN, ZH, AR, DE, BG, FR, UK    |
| 15  | CellGenic                               | Not stated (B2B supplier)       | None (says no CP/ASD trials)                              | Apply for Provider Access               | Gated                                      | CoA per lot                                          | Research-use-only cells sold into clinics                                  | EN, ES                        |
| 16  | Japan (CL2020 / Life Science Institute) | Japan                           | None                                                      | n/a                                     | n/a                                        | University trials                                    | CL2020 development ended Feb 2023                                          | JA                            |
| 17  | Hope AMC (partner)                      | UAE (Dubai), KSA                | CP, ASD, genetic                                          | Book an Appointment / WhatsApp          | No                                         | Google 4.9 (300+); families from 77+ countries       | No investigational statement on its stem-cell page                         | EN, AR                        |
| 18  | DCI Clinic (partner)                    | Austria (Vienna)                | CP, HIE, ASD, genetic, acquired brain injury              | Request a consultation (email)          | Free first consult; costs in writing first | Named physician and licence; "investigational"       | Placeholder Impressum; aesthetics beside paediatrics                       | DE, EN                        |
| 19  | Duke Marcus Center                      | USA                             | CP, HIE, hydrocephalus, stroke, apraxia (expanded access) | Email intake                            | $15,000 expanded access                    | Randomised trials; plain trial-vs-access labels      | Stale page (results "expected summer 2024")                                | EN                            |
| 20  | NAPA Center                             | USA, UK, Australia              | CP, ASD, Down syndrome (via blog)                         | Get Started (interest form)             | Fee schedule and estimators                | Clear process; deposit and cancellation terms        | "6–12 months of typical development" aim                                   | EN                            |
| 21  | Boston Children's                       | USA                             | CP & spasticity, brain injury                             | Request an Appointment / Second Opinion | Second opinion $1,200 (neuro)              | Rankings; dated, footnoted stats                     | Superlatives ("than any … in the world")                                   | EN, ES, AR, ZH + interpreters |
| 22  | Cleveland Clinic Abu Dhabi              | UAE                             | Paediatric neuro not found                                | Request an Appointment / WhatsApp       | Cost-estimation service                    | One named coordinator; JCI logos                     | None material                                                              | EN, AR                        |
| 23  | Great Ormond Street Hospital            | UK                              | Not found on pages read                                   | (International on a separate site)      | No                                         | CQC "Good"; 212 active trials                        | None material                                                              | EN                            |

---

## 3. Profiles

Each profile covers URL and country, conditions, information architecture (IA), call to action (CTA) and flow, pricing, trust signals, claims and red flags, languages, visual style, portal, and UX to copy or avoid.

### Group 1: Clinics that sell stem-cell treatment to travelling families

#### 1. Stem Cell Institute: <https://www.cellmedicine.com/> (Panama City, Panama)

- **Conditions:**
  - Dedicated autism and CP pages, each describing a 6-night protocol with 4 IV infusions[^sci-autism][^sci-cp].
  - HIE and genetic conditions: not found.
  - Excludes ALS, Duchenne, and cancer within 5 years[^sci-apply].
- **IA:** Our Process, What We Treat, The Science, Scientific Publications, FAQs, Patient Testimonials, News, About Us & Panama, Start Application, Book Consult[^sci-home]. Condition pages follow one template: rationale, testimonial, free chapter, protocol, FAQ, CTA[^sci-autism].
- **CTA and flow:**
  - "Apply Today → Receive Treatment → Follow Up"; applications are reviewed in "no more than 5" working days[^sci-process].
  - A 15-minute Zoom consult[^sci-home].
  - A free book chapter, gated behind name and email[^sci-autism].
  - The application form is very long: full medical history, weight, PSA, mammogram. It sits beneath a banner saying "Our application is temporarily unavailable"[^sci-apply].
  - Record upload: not found. Phone: 1-800-980-STEM[^sci-process].
- **Pricing:** "Treatment pricing starts at $15,000 USD", including hotel and VIP customs. This appears on the application page only[^sci-apply].
- **Trust:**
  - Named founder (Neil Riordan, PA, PhD) and medical director (Jorge Paz-Rodriguez, MD)[^sci-about].
  - "70+ papers"[^sci-home] and a publications list[^sci-pubs].
  - ISO 9001 lab[^sci-home].
  - Celebrity testimonials: Tony Robbins, Joe Rogan, Mel Gibson[^sci-home].
- **Claims and disclaimers:**
  - Claims: "the world's leading stem cell therapy and research center"; "Golden Cells™ are not available at any other stem cell clinic worldwide"; "no serious adverse effects… reported by the 20,000+ patients"[^sci-home].
  - Disclaimers: "No stem cell product … is approved by the US FDA to treat autism"[^sci-autism]; "The science of treatment with adult stem cells is in its infancy"[^sci-apply].
- **Languages:** English, plus a Spanish application[^sci-apply].
- **Visual:** Orange `#E47241` with slate `#334D5F` and `#293645`; Adobe Typekit fonts; Elementor build[^sci-home]. Stock imagery (Unsplash file names) alongside real testimonial photos[^sci-cp].
- **Portal:** Not found. Follow-up runs at 1, 3, 6, 9 and 12 months[^sci-autism].
- **Copy:** The condition-page template, a stated review time, a stated follow-up schedule, and a plain FDA-status FAQ.
- **Avoid:** Celebrity walls, price hidden on the form page, an "unavailable" banner above a live form, and a 60-field form before any human contact.

#### 2. Swiss Medica: <https://www.startstemcells.com/> (Belgrade, Serbia; Rogaška Slatina, Slovenia)

- **Domain:** `swissmedica21.com` is only an entity switcher. Its footer points to startstemcells.com[^swm-21].
- **Conditions:**
  - Autism page: "we primarily treat children aged 3 to 10", minimum 15 kg; "more than 3,000 children with ASD" since 2011[^swm-autism].
  - CP appears only in the FAQ list[^swm-home]. HIE: not found.
- **IA:** Conditions, Research & Cases, Therapies (dozens of sub-pages), Testimonials, Our stem cells, Treatment Program, About Us, FAQ, plus "Call Me Back"[^swm-home].
- **CTA and flow:**
  - Free online consultation → records review → personalised plan → cost estimate[^swm-price].
  - The form asks for name, phone, diagnosis and email[^swm-home].
  - Reassurance beside it: "Submitting the form does not mean starting treatment"[^swm-home].
  - WhatsApp and upload: not found[^swm-contact].
- **Pricing:** A full table[^swm-price].
  - Autism: Basic €19,700; Extended €25,000; Short €15,400; Minimal €7,700.
  - 10% prepayment; 2.5% card surcharge.
  - Inclusions: a companion, an interpreter, and 3–6 months of remote follow-up.
  - Ranges disagree between pages (€7,000 vs €7,700 floor)[^swm-autism][^swm-price].
- **Trust:**
  - Doctors appear by first name only ("Dr. Lana", "Dr. Alexandra")[^swm-home]; the team page has video only[^swm-team].
  - Own studies, e.g. 30 children with ASD, "93.4% improved in at least one symptom", with no control group or registration found[^swm-research].
  - Press logos, including a URL that reads "sponsor-story"[^swm-home].
- **Claims and disclaimers:**
  - "positive outcomes in about 80% of cases" (internal data)[^swm-autism].
  - Beside it: "Stem cell therapy does not cure autism"; "not a magic button"[^swm-autism].
- **Languages:** EN, IT, FR, DE, CS, RO, ES, PL, NL, with Arabic, Hebrew, Turkish and others on a second domain[^swm-home].
- **Visual:** Red `#F21940` with navy `#112954` and `#003399`; white theme[^swm-home]. Alt text shows hospital interiors and family apartments.
- **Portal:** Not found.
- **Copy:** "Questions to Ask Any Clinic Before Treatment" and "Setting Realistic Expectations" sections[^swm-autism]; a price explainer; the reassurance line beside the form.
- **Avoid:** An unsourced 80%, a dosage comparison against unnamed "Typical Clinics"[^swm-price], and a language menu that jumps to another domain.

#### 3. Bioxcellerator: <https://www.bioxcellerator.com/> (Colombia)

- The site returned **HTTP 403** to automated reading on 2026-12-06[^biox].
- Third-party directories disagree on its city (Bogotá vs Medellín) and price. Their data is unreliable, so nothing first-party is recorded here.
- Everything else: **not found**. Re-check by hand before relying on this profile.

#### 4. Cellular Performance Institute (CPI): <https://cellularperformanceinstitute.com/> (Tijuana, Mexico)

- **Domains:** `cpistemcells.com` redirects to this site. `cellularperformance.com` is a parked domain[^cpi-home].
- **Conditions:** Anti-ageing, orthopaedic, autoimmune, neurological (Parkinson's, stroke, spinal cord injury), cardiac[^cpi-home][^cpi-neuro]. Children, CP, autism and HIE: not found.
- **IA:** Treatments (9), Staff (Medical, Laboratory, Scientific Advisory Board), FAQs, Stories, Blog, Contact[^cpi-home].
- **CTA and flow:** "Book Your Appointment" and two US phone numbers[^cpi-contact]. A "5-Day Protocol" bundles hotel, HBOT, NAD+ and ozone[^cpi-faq].
- **Pricing:** Not found.
- **Trust:**
  - Named doctors (Antonio Escobedo MD, Medical Director)[^cpi-team].
  - "CPI is regulated and approved by COFEPRIS", with no licence number shown[^cpi-faq].
  - UFC's "first-ever Official Global Stem Cell Therapy Partner" (UFC, 11 April 2024)[^ufc].
  - "Joe Rogan … has recommended CPI on his show 24 times"[^cpi-faq].
- **Claims:**
  - "Is CPI selling unproven treatments? No."; "CPI has never had a death directly related to stem cell treatments."[^cpi-faq]
  - Testimonial: "over 90% better"[^cpi-home].
  - Context: a 2023 report described a death after treatment at CPI, with cause not established[^ips-cpi].
- **Disclaimers:** "CPI does not guarantee specific results"[^cpi-faq].
- **Languages:** English.
- **Visual:** Poppins; orange `#FF6900`, blue `#0693E3`[^cpi-home].
- **Portal:** "Aftercare telemedicine" only[^cpi-faq].
- **Copy:** One FAQ that answers every objection.
- **Avoid:** Athlete endorsements as medical evidence, and a defensive FAQ tone.

#### 5. Cellular Hope Institute: <https://cellularhopeinstitute.com/> (Cancún, Mexico)

- **Who:** The treatment arm of Global Stem Cells Group, backed by ISSCA and CellGenic[^chi-home]. Relevant because it shares a city with Neorgana's Cancún campus.
- **Conditions:** "chronic conditions and degenerative diseases"; osteoarthritis; "neurodegenerative support"[^chi-home][^chi-tech]. Children: not found.
- **IA:** Technologies, AI Health, Services (14, including hair restoration and aesthetics), Science, Who We Are, Certified Stem Cells, Blogs, Contact[^chi-home].
- **CTA and flow:** "SEE IF YOU ARE A CANDIDATE", "SCHEDULE YOUR FREE CONSULTATION", and a five-step journey starting with a phone consult[^chi-home]. Chat widget. Upload: not found[^chi-contact].
- **Pricing:** "typically ranges from $5,000 to $15,000 USD", given as a Cancún market range[^chi-home].
- **Trust:**
  - Doctor bios with cédula numbers. Two doctors share the same number, "CP 12651081"[^chi-home].
  - Advertising permit number shown[^chi-contact].
  - Google reviews; a "Clients Served 0 +" counter[^chi-home].
- **Claims:** "Repeated HBOT sessions increase circulating stem cell populations eight-fold"; MUSE cells "without genetic manipulation"[^chi-tech].
- **Languages:** English.
- **Visual:** Earth tones: brown `#65371F`, cream `#F1ECE2`, sand `#E0D2B7`; Nexa type[^chi-home].
- **Portal:** "exclusive access to the ISSCA app" with "progress tracking"[^chi-home].
- **Copy:** Licence numbers printed on doctor bios.
- **Avoid:** Broken counters, a sprawling service list, and "Muse" with no source named.

#### 6. Okyanos: <https://www.okyanos.com/> (Grand Bahama, Bahamas)

- **Conditions:** Adult only: autoimmune, MS, Parkinson's, TBI, orthopaedic. "Okyanos does not treat cancer or ALS"[^oky-proc]. No paediatric content.
- **IA:** About, Therapy, Blog, Contact. The site is served under `/vi/`, and the blog mixes in unrelated Vietnamese skincare posts[^oky-home].
- **CTA:** "Request Consultation" links to `#`. Phone 1-855-659-2667[^oky-contact].
- **Pricing:** Not found.
- **Trust:** Named staff with titles; the staff page has a copy error[^oky-staff].
- **Claims:** "We only treat patients we truly feel can be helped"[^oky-home].
- **Visual:** Navy `#134A89` and teal `#31957D`; Roboto[^oky-home].
- **Copy:** Trip length and eligibility stated up front ("three days total")[^oky-proc].
- **Avoid:** A neglected domain. A dead primary CTA destroys trust.

#### 7. Beike Biotech: <https://www.beikebiotech.com/> (Shenzhen, China)

- **Repositioned:** It once marketed CP and autism treatment. The site now says it presents Beike "as a biotechnology and research organisation, not as a clinic"[^bei-about].
- **IA:** About, Science & R&D, Quality, Products (cell storage), Partnerships, News, Contact[^bei-home].
- **CTA and form:** The contact form routes by reason, including "I have a patient-related enquiry (not medical advice)". It still has a diagnosis dropdown listing autism and CP, and a preferred-language field with 12 options including Arabic[^bei-contact].
- **Trust:** AABB accreditation "for specified activities"; ISO certifications labelled company-reported; figures dated "reported in January 2024"[^bei-about].
- **Disclaimer:** "Historical reports of individual outcomes should not be interpreted as clinical evidence."[^bei-about]
- **Visual:** Green `#008A4B`; Astro build[^bei-home].
- **Copy:** Dated, scoped claims, and enquiry routing by reason.
- **Avoid:** Collecting a diagnosis where nothing clinical follows.

#### 8. EmCell: <https://www.emcell.com/> (Kyiv, Ukraine)

- **Content:** Body content did not render beyond a contact form, so conditions, claims and trust detail are **not found**[^emc-home].
- **IA:** Success stories, About, Treatments, Blog, Press center, Publications, Patents, Contact[^emc-home].
- **Form:** Patient's surname, first name, gender, age, country and diagnosis; **medical-report upload (JPG/PDF/TIF/Word, 30 MB)**; a call-back checkbox. WhatsApp, Viber and WeChat links[^emc-home].
- **Languages:** EN, BG, AR, SR, ZH[^emc-home].
- **Visual:** Pale grey-blue `#E2E7ED`; Roboto[^emc-home].
- **Copy:** Upload in the first form, and messengers listed beside the phone number.
- **Avoid:** A "Welcome!" placeholder homepage.

#### 9. MexStemCells: <https://mexstemcells.com/> (Mexico City)

- **Conditions:** "Stems Cell Regeneration treatment for Children with Autism"; claims results "in the regeneration of brain function of children with autism and cerebral palsy"[^mex-autism].
- **IA:** About, Our Facilities, Contact, Why Visiting Mexico City?, Stem Cells in Mexico, Treatments[^mex-home].
- **CTA:** "Book Appointment" with a department and doctor picker. The patient must already have a specialist's diagnosis[^mex-autism].
- **Pricing:** Not found.
- **Trust:** A 2009 book; "Members and founders of the International Society for Cellular Therapy"; "thousands of patients"[^mex-about].
- **Claims:** "Patients with autism regenerate brain function by 85%…"; "the only treatment for cell regeneration…"[^mex-autism]. No disclaimers found.
- **Languages:** EN; the FR, DE and IT links go to `#`[^mex-home].
- **Visual:** Light blue `#8BC0DF`; Open Sans; WordPress "medigroup" theme[^mex-home].
- **Avoid:** Every claim on this site is an anti-pattern for Neorgana.

#### 10. Global Stem Cells Group: <https://www.stemcellsgroup.com/> (Miami, USA)

- **What it is:** A physician-training and clinic network, "publicly traded … under the symbol MSSV"[^gscg-story]. Not patient-facing for children. Its patient arm is Cellular Hope (profile 5).
- **IA:** Our Story, Speakers, Investors, Companies, Press Releases, Blog[^gscg-home].
- **Visual:** Purple theme `#512A75`; Roboto and Oswald; Slider Revolution[^gscg-home].
- **Avoid:** A "divisions" grid that hides which entity treats the patient.

### Group 2: Who markets "Muse cells", and how MCI presents authentic ones

#### 11. MuseCell Innovations® (MCI): <https://musecellinnovations.com/> (Singapore)

- **Role:** "an intellectual-property licensing company… MCI does not sell or distribute products"[^mci-patients].
- **Authenticity story:**
  - "Dezawa MuseCells®… the only Muse cells the literature recognizes"; Dr Mari Dezawa named as Science Advisory Board chair and discoverer (Tohoku, 2010)[^mci-home].
  - "Lot-traced with verified chain-of-custody", with a Certificate of Analysis per vial from an "MCI-authorized laboratory"[^mci-home].
- **Verification:** A dedicated page[^mci-verify]:
  - A clinic is authentic only if it is on MCI's published list or MCI confirms its supply directly.
  - "A DOCUMENT IS NOT VERIFICATION".
  - "If a clinic offering 'Muse cells' is not on that list, ask us directly."
- **Directory** ("Find a Healthcare Center")[^mci-patients]:
  - 20 centres in Florida; 5 in Tennessee, including "Neorgana · Franklin, TN" (links to neorgana.com); 4 in Utah; 3 in Texas.
  - 3 in the UAE: Bioxir Technologies, "Dr. Saeed Shalmani — Dynasty Clinic Dubai", Lifespan Sports Medicine.
  - México: "Regene Global — Lista de distribuidores".
  - Also the Bahamas, Thailand, Türkiye, South Africa, and Austria ("DCI · Vienna").
- **Conditions and evidence:**
  - Six published human trials, including **SHIELD in neonatal HIE**. Autism and CP appear only under "Future Research Directions"[^mci-trials].
  - Every claim is tagged with an evidence stage (CLIN, PREP, PRE, EXP)[^mci-trials].
- **Claims and disclaimers:**
  - Headline figures: "40% of treated patients reached functional independence within 12 weeks"; "24% of treated patients had gray hair turn black"[^mci-trials].
  - FDA disclaimer. The site says MCI "does not promote or offer direct-to-consumer treatments"[^mci-home].
- **IA:** Find a Healthcare Center, Find a Qualified Source, Research Hub, Library, Safety, Muse Exosomes, Contact; sister brands Dezawa Aesthetics™ and Dezawa High Performance™[^mci-home].
- **Visual:** Deep teal `#003840` and `#0B2F37`, gold `#D7B172`, parchment `#EAE4D8`; Inter and Inter Display[^mci-home].
- **Copy:** Evidence-stage tags, a binary verification test, and a free white paper with no sign-up.
- **Avoid (for a paediatric audience):** Cross-sells to aesthetics and performance brands; "gray hair turned black" as a headline.

#### 12. EmCell Center: <https://emcellcenter.com/> (Antigua and Barbuda; lab in Ukraine)

- **Conditions:** "autism spectrum disorder, cerebral palsy, and other neurodevelopmental conditions", plus anti-ageing, MS, ALS and more[^emcc].
- **Product:** "Muse-Enriched Mesenchymal Stem Cells… derived from umbilical cord tissue". No mention of Dezawa or MCI[^emcc].
- **CTA:** Apply for treatment, Book an appointment, Call me back, WhatsApp, remote consultation, brochure download[^emcc].
- **Pricing:** "will be provided to you in writing upon approval"; includes VIP airport service and hotel[^emcc].
- **Claims:** "85% of our patients reported symptom improvement within the first 3 months"; testimonial: "You are working with a miracle cure!"[^emcc]
- **Disclaimer:** "the treatment is not presented as a cure"[^emcc].
- **Visual:** Navy `#1C3145`, cyan `#22CBFF`[^emcc].
- **Avoid:** The textbook case of a site that borrows the "Muse" name.

#### 13. Dynasty Clinic: <https://dynastyclinic.ae/service/muse-cells/> (Dubai, UAE)

- **Status:** **MCI-listed**[^mci-patients], so it is a direct competitor for Dubai families.
- **Conditions:** Cerebral palsy, "HIE in neonates", "Neonatal brain injury", stroke, ALS and others. The same page says "Our clinic does not offer Muse cell treatment for stroke, spinal injury, or ALS"[^dyn].
- **Disclaimers (the strongest in the clinic set):** "Regenerative care remains investigational"; "not as a cure or guaranteed treatment"; "No Muse cell product currently holds regulatory approval"; a contraindications box[^dyn].
- **CTA:** "Book a Muse Cells Consultation"; phone and email[^dyn].
- **Trust:** Running "since 2018". Google reviews are inconsistent: the copy says 250+, the widget shows 171[^dyn].
- **Visual:** Pink-red `#F2295B`, green `#4AA485`; WordPress[^dyn].
- **Copy:** A "When to Avoid" box and a quick-answers FAQ.
- **Avoid:** Condition lists that contradict the disclaimer; PRP and filler cross-sells on the same page.

#### 14. STEM PLUS: <https://stemplus.clinic/> (Sofia, Bulgaria; Kyiv address in footer)

- **Conditions and cells:** CP and autism. "In the treatment of CP we mainly use Muse cells", alongside fetal MSCs, exosomes and gene therapy. Severe CP may get injection "into the spinal canal through the sacral canal"[^spl-cp].
- **Claims:** "already proven their effectiveness"[^spl-cp]; "high treatment efficacy in over 80% of autism patients"; "Complications occur only in exceptional cases"[^spl-autism].
- **Disclaimers:** "Is stem cell therapy a cure for cerebral palsy? No."[^spl-cp]; "outcomes cannot be guaranteed"[^spl-autism].
- **CTA:** A consultation form (name, email, phone); WhatsApp, Telegram, Viber[^spl-cp].
- **Languages:** EN, ZH, AR, DE, BG, FR, UK[^spl-cp].
- **Visual:** Bronze `#A08260`; Montserrat[^spl-cp].

#### 15. CellGenic: <https://cellgenic.com/muse-stem-cells-for-doctors/> (B2B supplier)

- **What it sells:** "Doctors, clinics, and medical practices buy MUSE stem cells wholesale", from Wharton's jelly. Disclaimer: "intended for laboratory research use only… must not be used for any form of human or animal administration"[^cgn].
- **Authenticity:** "not affiliated with, licensed by, or endorsed by Dezawa's laboratory"[^cgn].
- **Evidence:** States "No published trial has evaluated MUSE cells in cerebral palsy, and no registered trial exists for autism"[^cgn].
- **Why it matters:** This is the supply chain behind many "Muse" claims. Neorgana's site should explain the research-use-only and "Muse-enriched" patterns in plain terms.

#### 16. Japan: Muse cells after CL2020

- **CL2020:** Mitsubishi Chemical Group announced in February 2023 that it had stopped developing CL2020, the Muse-cell product of its Life Science Institute. A January 2026 Japanese explainer concludes that, for now, patients cannot receive Muse-cell treatment ("Muse細胞は、当面受けられない")[^jp-rat].
- **Academic trials:** Dokkyo Medical University describes taking part in clinical trials of Muse cells for acute myocardial infarction, spinal cord injury and severe COVID-19 pneumonia since 2019. These are trials, not private treatment[^jp-dokkyo].
- **Private clinics:** No Japanese private clinic marketing Muse cells for children was found.

### Group 3: Neorgana's partner clinics

#### 17. Hope AMC: <https://www.hope-amc.com/> (Umm Suqeim, Dubai; branch in Riyadh)

- **What it is:** A paediatric medical and rehabilitation centre, founded in 2017[^hope-about]. Services include PT, OT, speech, ABA, early intervention, intensive and day programmes, and "Advanced Care: Stem Cells"[^hope-home].
- **Stem-cell page:**
  - Lists CP, ASD and genetic conditions[^hope-sc].
  - "a diagnosis alone does not establish eligibility"[^hope-sc].
  - **Names Neorgana as clinical collaborator and links to neorgana.com (adult site)**[^hope-sc].
  - Image alt text uses "Neorgana Paediatric NeuroRegeneration and Human Optimization" and "Dezawa EquiBio", names that do not match PRODUCT.md[^hope-sc].
  - No investigational statement, cell source or price[^hope-sc].
- **Form:**
  - Fields: purpose (book, second opinion, question), service (≈40 options, **no Neorgana option**), child's name, child's date of birth, diagnosis, optional report upload (PDF/JPG/PNG, 10 MB), parent contact, preferred channel (WhatsApp, phone or email)[^hope-contact].
  - "within 48 hours"; "A request does not confirm an appointment"[^hope-contact][^hope-home].
- **Pricing:** None. The payment-options page lists cash, insurance and plans[^hope-pay].
- **Trust:** Google 4.9 with "300+ five-star reviews"; "families from over 77 countries"[^hope-home]. A clinic DHA licence was not found on the pages read[^hope-about].
- **Languages:** English and Arabic (`/ar/`)[^hope-home].
- **Visual:** Quicksand type; yellow `#FFC107` and `#F7C30C`, navy `#1B2D82` and `#2B3146`; warm playroom photos of children with therapists[^hope-home][^hope-about].
- **Copy:** Child-first form fields, a stated reply time, WhatsApp as a chosen channel, a symptom checker, and a "While You Wait" resource.

#### 18. DCI Clinic: <https://dci-clinic.com/> (Kärntner Straße 51, Vienna, Austria)

- **Paediatrics page:**
  - "Neurological care for children, in Vienna": CP and movement disorders, neonatal HIE, ASD, developmental delay, genetic and metabolic syndromes, acquired brain injury, "Organ failure"[^dci-ped].
  - Branded "in cooperation with Neorgana" and links to the paediatric site; names Dr Omar Novelo Baeza[^dci-ped].
- **Disclaimers:** "Regenerative treatments for neurological conditions in children are investigational and are offered only where the applicable legal framework allows." "No treatment outcome can be guaranteed."[^dci-ped]
- **CTA and flow:**
  - "Request a consultation" opens an email (`mailto:`), with WhatsApp as an alternative[^dci-home].
  - Families send a short summary, the child's age and the diagnosis[^dci-ped].
  - Records go "through a secure upload link. Records are not accepted by e-mail."[^dci-ped]
  - First consultation "free of charge"; "the full written plan, with costs, before anything is agreed"[^dci-ped].
- **Trust:** Dr Fruzsina Konder, board-certified surgeon, "German medical licence since 2012"[^dci-imp]. The Impressum says registration details "are added here before the practice opens", while the homepage says "Now seeing patients"[^dci-imp][^dci-home].
- **Languages:** German and English[^dci-get].
- **Visual:** Warm off-white `#F4F2EE`, near-black `#0A0A0A`, muted gold `#C9B57A`; Tongari serif with Red Hat Text; numbered editorial sections ("01 / 06")[^dci-home].
- **Copy:** The "records not by e-mail" rule, costs in writing before commitment, and "What we can promise".
- **Avoid:** Longevity and aesthetics marketing beside the paediatric programme, and the placeholder Impressum.

### Group 4: Trusted reference points

#### 19. Duke Marcus Center for Cellular Cures: <https://marcuscenter.duke.edu/> (Durham, USA)

- **Mission:** "cellular and biological therapies for autism, cerebral palsy, stroke, multiple sclerosis and related brain disorders"[^duke-home].
- **Expanded access:**
  - Cord-blood infusion for patients up to age 26 with CP, hydrocephalus, hypoxic brain injury, stroke or apraxia.
  - "This is not a research study, but rather an infusion."
  - Autism trials are listed as completed[^duke-trials].
- **Flow:** Email; the FAQ lists exactly what to send (name, date of birth, diagnosis, history, cord-blood report). "We currently have a long wait list"; "We treat patients from all over the world."[^duke-faq]
- **Price:** "$15,000 prior to scheduling the first visit"; trials are otherwise covered[^duke-faq].
- **Evidence:** Publications only, including randomised placebo-controlled CP work. No marketing summaries[^duke-past].
- **Weakness:** A stale line saying results are "expected… summer of 2024"[^duke-trials].
- **Copy:** Trial vs. treatment labelled plainly; a "what to send" list; an honest waitlist note.

#### 20. NAPA Center: <https://napacenter.org/> (US, London, Australia)

- **Programme:** 3-week intensive blocks, weekly therapy, telehealth, and early intervention; parent lounge[^napa-faq].
- **Flow:**
  - Interest form → intake (reply "within two weeks") → therapist review → Ocean Friends app shows availability → lottery-based selection → 48-hour acceptance → $1,000 non-refundable deposit.
  - "in no way guarantees you a session"[^napa-reg].
  - Optional discovery session and a weekly "NAPA Discovery Hour" Q&A[^napa-faq].
- **Pricing:** A 2026 fee schedule PDF and cost estimators ("an estimate, not a final invoice"), plus a published cancellation schedule[^napa-bill][^napa-faq].
- **Evidence language:** "supported by research" with case studies[^napa-research]; "Typically we strive for 6-12 months of typical development"; "very difficult to judge exactly what gains your child may see"[^napa-faq].
- **Portal:** The Ocean Friends app (iOS and Android), logging in with the phone number from the interest form[^napa-reg].
- **Visual:** Libre Baskerville with Montserrat; blue `#155F8C`, green `#1F8A41`, pale blue `#EAF4FB`[^napa-home]. A built-in accessibility toolbar.
- **Copy:** Numbered steps with time frames, published deposit and cancellation terms, and a live Q&A for new families.

#### 21. Boston Children's Hospital: <https://www.childrenshospital.org/> (Boston, USA)

- **International offer:**
  - Global Medical Services coordinates with home doctors and helps with finances, visas and housing; interpreters for all languages[^bch-intl].
  - Cerebral Palsy and Spasticity Center and Brain Injury Center[^bch-neuro].
- **Online second opinion:**
  - Neurology $1,200; records collection "can take up to two weeks"; report in "seven to 10 business days".
  - Footnoted, dated stat: "25% … result in a change of diagnosis*"[^bch-sop].
- **Trust:** Rankings badges and "#1 in the nation" for neurology[^bch-home].
- **Languages:** EN, ES, AR, ZH[^bch-intl].
- **Portal:** MyChildren's (MyChart)[^bch-home].
- **Visual:** Open Sans and museo-sans; warm family photography[^bch-home].

#### 22. Cleveland Clinic Abu Dhabi: <https://www.clevelandclinicabudhabi.ae/> (Abu Dhabi, UAE)

- **International flow:**
  - Intake form, records and passport required, 24/7 mobile line, and desk hours in GST.
  - "a dedicated global patient services coordinator, who will remain the single point of contact", covering visas, cost estimates and financial counselling[^ccad-intl].
  - A "Refer a Patient" route for clinicians[^ccad-home].
- **Neurology:** The Neurological Institute covers stroke, epilepsy, movement disorders and MS[^ccad-neuro]. Paediatric neuro, CP and autism: not found.
- **Portal:** App and web, with proxy access for family[^ccad-portal].
- **Visual:** Blue `#0078BF`, green `#00843D`; Arabic toggle; WhatsApp CTA[^ccad-home].

#### 23. Great Ormond Street Hospital: <https://www.gosh.nhs.uk/> (London, UK)

- **Trust:** "one of the world's leading children's hospitals"; CQC "Good" (July 2025); "212 active clinical trials"[^gosh-home].
- **International:** Handled on a separate private-care site, not read. The NHS site's international page returned 404[^gosh-home].
- **Portal:** MyGOSH, with access by age (proxy under 12, own account at 16), secure messaging and uploads[^gosh-app].
- **Visual:** NHS blue `#0072CE`[^gosh-home].

### Group 5: Regulatory context

**United States (FDA)**

- FDA consumer guidance: regenerative products "require FDA licensure/approval"; they "have not been approved to treat autism"; patients charged for them outside a clinical trial are "likely being deceived". Listing on ClinicalTrials.gov "does not mean the product is legally marketed"[^fda-consumer].
- FDA warning letter to Innate Healthcare Institute (15 August 2025). It quotes the firm's claims of "treating Autism at its root" and the testimonial "Stem cell therapy has really helped our son with his autism"[^fda-innate].

**United States (FTC)**

- 2018: the FTC acted against Regenerative Medical Group, Telehealth Medical Group and Dr Bryn Henderson over claims to treat autism, CP and more ("reverse autism symptoms"). Judgment of $3.31M, partly suspended. The FTC stressed evidence for claims "particularly those affecting children"[^ftc-2018]. The ISSCR welcomed it[^isscr-ftc].
- 2025: the FTC and Georgia's Attorney General won a ban on marketing and $5,155,146 against the Stem Cell Institute of America founders. Orders were issued 26 December 2024 and announced 8 January 2025†[^ftc-scia].

**United States (courts)**

- US Stem Cell Clinic (Florida): permanent injunction, June 2019†[^usstem].
- _United States v. California Stem Cell Treatment Center_, Ninth Circuit, 27 September 2024: the court held that stromal vascular fraction (SVF) is a drug and needs approval†[^ninth].

**ISSCR patient guidance**

"Nine things to know"[^isscr-nine]:

1. Very few treatments are proven.
2. Unproven treatments have costs, including losing eligibility for trials.
3. Different cell types do different things.
4. One treatment rarely fits many diseases.
5. The science of the disease should match the science of the treatment.
6. A patient's own cells are not automatically safe.
7. Testimonials mislead.
8. A paid experimental treatment is not a trial.
9. Avoid clinics that skip the normal path from science to medicine.

**UAE**

- DHA "Standards for Stem Cells Services": issued 31 December 2025, effective 28 February 2026†[^dha].
- Abu Dhabi and Dubai Healthcare City have separate regulators, DOH and DHCR†[^dha].

**Mexico**

- A peer-reviewed web-surveillance study of Tijuana (2019 data) found 110 websites for 76 clinics. 99.1% showed no academic affiliation. Of 13 clinics claiming a licence, **only 1 matched** the licensing records available[^border].
- 2026 press reports describe state-level closures in Jalisco of clinics using animal-origin "stem cells"†[^jalisco].

**What this means for the site**

- Every regulator and professional body keys on the same few things: efficacy claims, testimonials, "cure" language, autism and CP, and paid treatment outside a trial.
- Neorgana's live copy already avoids the first three.
- The site should also say plainly what the regulatory status is in each country where it treats. This is for counsel to confirm (§9).

---

## 4. Feature matrix

Legend: ✓ present · ~ partial or weak · ✗ not found · — not applicable · ? site blocked.

Column key:

- **Paed page:** a page for CP, HIE or ASD.
- **Named clin.:** named clinicians with credentials.
- **Price:** published prices.
- **Free consult:** a free consultation.
- **Form:** an online intake form.
- **Upload:** medical-record upload.
- **Msgr:** WhatsApp or another messenger.
- **SLA:** a stated reply time.
- **Langs:** the number of languages.
- **AR:** Arabic.
- **Testim.:** testimonials (V = video).
- **Celeb:** celebrity or athlete endorsement.
- **Unsourced %:** unsourced outcome percentages or cure-like claims.
- **Invest. discl.:** an investigational or "not a cure" disclaimer.
- **Cell docs:** cell-source or authenticity documentation (CoA, lot, chain of custody).
- **Pubs:** publications or trials listed.
- **Portal:** a patient portal or app.

| Competitor                     | Paed page | Named clin. | Price | Free consult | Form | Upload | Msgr | SLA | Langs | AR  | Testim. | Celeb | Unsourced % | Invest. discl. | Cell docs | Pubs | Portal |
| ------------------------------ | --------- | ----------- | ----- | ------------ | ---- | ------ | ---- | --- | ----- | --- | ------- | ----- | ----------- | -------------- | --------- | ---- | ------ |
| Stem Cell Institute            | ✓         | ✓           | ~     | ~            | ~    | ✗      | ✗    | ✓   | 2     | ✗   | ✓V      | ✓     | ~           | ✓              | ~         | ✓    | ✗      |
| Swiss Medica                   | ✓         | ~           | ✓     | ✓            | ✓    | ✗      | ✗    | ✗   | 9+    | ~   | ✓V      | ✗     | ✓           | ✓              | ~         | ~    | ✗      |
| Bioxcellerator                 | ?         | ?           | ?     | ?            | ?    | ?      | ?    | ?   | ?     | ?   | ?       | ?     | ?           | ?              | ?         | ?    | ?      |
| CPI                            | ✗         | ✓           | ✗     | ✗            | ~    | ✗      | ✗    | ✗   | 1     | ✗   | ✓       | ✓     | ✓           | ~              | ~         | ✗    | ✗      |
| Cellular Hope                  | ✗         | ✓           | ~     | ✓            | ~    | ✗      | ✗    | ✗   | 1     | ✗   | ✓       | ✗     | ~           | ~              | ~         | ✗    | ✓      |
| Okyanos                        | ✗         | ✓           | ✗     | ~            | ✗    | ✗      | ✗    | ✗   | 1     | ✗   | ✗       | ✗     | ~           | ✗              | ~         | ✗    | ✗      |
| Beike                          | ✗         | ✗           | ✗     | ✗            | ✓    | ✗      | ✗    | ✗   | 2     | ~   | ✗       | ✗     | ✗           | ✓              | ~         | ✓    | ✗      |
| EmCell (Kyiv)                  | ✗         | ✗           | ✗     | ✗            | ✓    | ✓      | ✓    | ✗   | 5     | ✓   | ~       | ✗     | ✗           | ✗              | ✗         | ~    | ✗      |
| MexStemCells                   | ✓         | ✗           | ✗     | ✗            | ~    | ✗      | ✗    | ✗   | 1     | ✗   | ~       | ✗     | ✓           | ✗              | ✗         | ~    | ✗      |
| Global Stem Cells Group        | ✗         | ✓           | ✗     | ✗            | ✓    | ✗      | ~    | ✗   | 1     | ✗   | ✓       | ✗     | ✗           | ✗              | ~         | ✗    | ~      |
| MCI                            | ~         | ✓           | —     | —            | ✓    | —      | ✗    | ✗   | 1     | ✗   | ✗       | ✗     | ~           | ✓              | ✓         | ✓    | ✗      |
| EmCell Center                  | ✓         | ✗           | ~     | ~            | ✓    | ~      | ✓    | ✗   | 1     | ✗   | ✓       | ✗     | ✓           | ✓              | ✗         | ✗    | ✗      |
| Dynasty Clinic                 | ✓         | ~           | ✗     | ✗            | ✓    | ✗      | ~    | ✗   | 1     | ✗   | ✓       | ✗     | ~           | ✓              | ✗         | ✗    | ✗      |
| STEM PLUS                      | ✓         | ✗           | ✗     | ~            | ✓    | ✗      | ✓    | ✗   | 7     | ✓   | ~       | ✗     | ✓           | ✓              | ✗         | ✗    | ✗      |
| CellGenic (B2B)                | ✗         | ~           | ~     | —            | ✓    | —      | ✓    | ✗   | 2     | ✗   | ✗       | ✗     | ✗           | ✓              | ~         | ~    | ✓      |
| Hope AMC                       | ✓         | ~           | ✗     | ✗            | ✓    | ✓      | ✓    | ✓   | 2     | ✓   | ✓       | ✗     | ✗           | ~              | ✗         | ✗    | ✗      |
| DCI Clinic                     | ✓         | ✓           | ~     | ✓            | ✗    | ✓      | ✓    | ✗   | 2     | ✗   | ✗       | ✗     | ✗           | ✓              | ✗         | ✗    | ✗      |
| Duke Marcus                    | ✓         | ~           | ✓     | —            | ✗    | ✗      | ✗    | ✗   | 1     | ✗   | ✗       | ✗     | ✗           | ✓              | ✓         | ✓    | ✗      |
| NAPA Center                    | ~         | ~           | ✓     | ✓            | ✓    | ~      | ✗    | ✓   | 1     | ✗   | ✓       | ✗     | ~           | ✓              | —         | ~    | ✓      |
| Boston Children's              | ✓         | ✓           | ✓     | ✗            | ✓    | ✓      | ✗    | ✓   | 4     | ✓   | ✗       | ✗     | ~           | —              | —         | ✓    | ✓      |
| Cleveland Clinic AD            | ✗         | ✓           | ~     | ✗            | ✓    | ✓      | ✓    | ✗   | 2     | ✓   | ✗       | ✗     | ✗           | —              | —         | ~    | ✓      |
| GOSH                           | ✗         | ✗           | ✗     | ✗            | ✗    | ✗      | ✗    | ✗   | 1     | ✗   | ✗       | ✗     | ✗           | —              | —         | ✓    | ✓      |
| **Neorgana Pediatrics (live)** | ✓         | ✓           | ✗     | ✓            | ✓    | ✓      | ✗    | ✓   | 1     | ✗   | ✓       | ✗     | ✗           | ✓              | ✓         | ✓    | ✓      |

The Neorgana row comes from PRODUCT.md and the live homepage[^neo].

**What the matrix shows.** Neorgana already matches the best references on clinicians, consultation, upload, reply time, disclaimers, cell documentation and portal. Its gaps against the field are three: **price or cost transparency, messenger contact, and languages (Arabic above all)**.

---

## 5. Patterns to adopt

| Pattern                                                 | Seen at                                                   | How Neorgana should use it                                                                                                        |
| ------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Verification you can run yourself                       | MCI "How to verify"[^mci-verify]                          | An `/authenticity` checklist ending with "check us on MCI's list", linked to the directory, beside the authorisation certificate. |
| Evidence-stage labels on every claim                    | MCI trials page[^mci-trials]                              | Tag each study in `/science` as clinical, preclinical, etc. Say SHIELD is a 9-patient safety study in neonates[^neo].             |
| Trial vs. treatment said plainly                        | Duke[^duke-trials]                                        | One sentence on every protocol page: what this is, and what it is not.                                                            |
| "What to send us" list                                  | Duke FAQ[^duke-faq], DCI[^dci-ped]                        | Use the accepted-records list from PRODUCT.md on `/consultation`, plus "don't send financial or insurance documents".             |
| Records never by email; secure upload only              | DCI[^dci-ped]                                             | Say so in the consultation flow and on `/contact`.                                                                                |
| Child-first intake fields and a choice of reply channel | Hope AMC[^hope-contact]                                   | Child's first name or initials, date of birth, diagnosis, and preferred channel (email, phone, WhatsApp).                         |
| Numbered steps, each with a time frame                  | NAPA[^napa-reg], Swiss Medica[^swm-price]                 | "Enquiry → reply within 2 business days → 1-hour consultation → clinical review → written plan → travel."                         |
| Reassurance beside the form                             | Swiss Medica[^swm-home], Hope AMC[^hope-home]             | "Booking a consultation does not commit you to anything."                                                                         |
| Costs in writing before commitment                      | DCI[^dci-ped], Swiss Medica[^swm-price]                   | Even with no prices published, state how cost is set, what it includes, and that a written plan with costs comes first.           |
| Published deposit, cancellation and refund terms        | NAPA[^napa-faq], Swiss Medica[^swm-price]                 | Owner decision; a placeholder until then.                                                                                         |
| Fixed-price second opinion with stated turnaround       | Boston Children's[^bch-sop]                               | Mirror it in the consultation copy: complimentary, 1 hour, response SLA.                                                          |
| One named coordinator                                   | CCAD[^ccad-intl]                                          | "Your programme coordinator" named after the first call.                                                                          |
| Separate clinician route                                | CCAD "Refer a Patient"[^ccad-home]                        | A `/for-clinicians` page with a protocol summary for the home neurologist (secondary audience).                                   |
| Live Q&A for new families                               | NAPA Discovery Hour[^napa-faq]                            | A monthly group video Q&A; low commitment, high trust.                                                                            |
| "When this is not for your child" box                   | Dynasty[^dyn], Stem Cell Institute exclusions[^sci-apply] | Candidacy and contraindications on `/protocol` and `/faq`, to be written by clinicians.                                           |
| Native-script language switcher                         | Boston Children's[^bch-intl], Hope AMC[^hope-home]        | If translations ship, label them "العربية" and "Español".                                                                         |
| Age-stepped portal access explained                     | MyGOSH[^gosh-app]                                         | Explain who holds the child's portal account (guardian proxy).                                                                    |
| Dated, scoped figures                                   | Beike[^bei-about], Boston Children's[^bch-sop]            | "400+ patients treated (as of …)" with a definition, or drop it.                                                                  |
| Licence numbers on doctor bios                          | Cellular Hope[^chi-home], DCI[^dci-imp]                   | Show the cédula number for every Mexican clinician, as the live site already does for Dra. Abud Eljure[^neo].                     |

## 6. Anti-patterns to avoid

1. **Unsourced improvement percentages.** MexStemCells "85%"[^mex-autism], EmCell Center "85%"[^emcc], STEM PLUS "over 80%"[^spl-autism], Swiss Medica "about 80%"[^swm-autism]. This is exactly what the FTC and FDA cite[^ftc-2018][^fda-innate].
2. **"Not a cure" sitting beside a cure-like claim.** STEM PLUS and Swiss Medica both do this[^spl-cp][^swm-autism]. Families see through it.
3. **Celebrity and athlete endorsement as evidence.** Stem Cell Institute's celebrity wall[^sci-home]; CPI's UFC and Joe Rogan marketing[^cpi-faq][^ufc].
4. **Testimonials with cure language.** EmCell Center's "miracle cure"[^emcc]. Neorgana's disclaimer must sit beside every story[^neo].
5. **"The only…" superlatives with no source.** MexStemCells[^mex-autism], Stem Cell Institute[^sci-home], CPI[^cpi-home].
6. **"Muse" with no source named.** EmCell Center, STEM PLUS, Cellular Hope[^emcc][^spl-cp][^chi-tech].
7. **Condition lists that contradict the disclaimer.** Dynasty[^dyn].
8. **Very long medical forms before any human contact.** Stem Cell Institute[^sci-apply]. EmCell asks for gender and country first[^emc-home]. Ask the minimum, and let the clinician gather the rest.
9. **Dead or broken CTAs and placeholder content.** Okyanos's `#` button[^oky-home], EmCell's "Welcome!"[^emc-home], Cellular Hope's "0 +" counter[^chi-home], DCI's Impressum[^dci-imp].
10. **Prices that disagree between pages.** Swiss Medica[^swm-autism][^swm-price].
11. **Cross-selling aesthetics, longevity or performance beside paediatrics.** MCI's sister brands[^mci-home], Dynasty's PRP[^dyn], DCI's longevity copy[^dci-home], Cellular Hope's hair restoration[^chi-home].
12. **A language menu that jumps to another domain, or links that go nowhere.** Swiss Medica[^swm-home], MexStemCells[^mex-home].
13. **Third-party chat widgets.** DCI and Dynasty embed chat or WhatsApp widgets[^dci-home][^dyn]. On a site that promises "no cookies"[^neo], use a plain `wa.me` link instead of a widget that may set cookies.

---

## 7. Opportunities for Neorgana, mapped to PRODUCT.md positioning

| Positioning pillar (PRODUCT.md)                                       | What the market shows                                                                                                                                                                                                                    | Opportunity                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Official MCI authorisation**                                        | Authorisation is shared by about 38 named centres plus distributor networks, including Dynasty Clinic in Dubai, which markets CP and neonatal HIE[^mci-patients][^dyn]. MCI says a certificate alone "is not verification"[^mci-verify]. | (a) Present authorisation as necessary but not enough: "Authorisation proves the cells. It doesn't prove the protocol." (b) Link to MCI's directory and verification page rather than relying only on the PDF. (c) **Get MCI's directory entry corrected**: it lists Neorgana at Franklin, TN, and not Mérida or Cancún[^mci-patients]. A family checking it today would be confused. |
| **Chain of custody for each patient**                                 | MCI promises lot tracing and a CoA per vial[^mci-home]. CellGenic offers a CoA per lot[^cgn]. No clinic shows the _patient-level_ step where the clinic confirms receipt before administration.                                          | Make the five steps concrete: show a redacted, placeholder-marked sample of what the family receives at each step. This is the one thing a "Muse-enriched" clinic cannot fake.                                                                                                                                                                                                        |
| **A protocol designed for children**                                  | Paediatric pages elsewhere are condition pages bolted onto adult menus (Swiss Medica, STEM PLUS, Stem Cell Institute)[^swm-home][^spl-cp][^sci-home]. Hope AMC and DCI are paediatric but have no protocol detail[^hope-sc][^dci-ped].   | A dedicated `/protocol` with the four stages, timings, and who is in the room at each stage. Explain why the route (intranasal or IV) is decided for each child.                                                                                                                                                                                                                      |
| **Oversight beyond the cells** (emergency readiness, anaesthesiology) | No clinic competitor shows its emergency or anaesthesia set-up. The reference hospitals assume it.                                                                                                                                       | A `/safety` page naming the anaesthesiologist, emergency protocol, hospital back-up (Cancún campus) and adverse-event reporting.                                                                                                                                                                                                                                                      |
| **Integration therapies**                                             | NAPA-style intensive rehab is the family's benchmark for "therapy that does something"[^napa-faq]. Hope AMC is itself a rehab centre[^hope-home].                                                                                        | Present the integration therapies in NAPA's register: what each session is, how long, and who delivers it. Also say how they connect to the child's home therapy plan.                                                                                                                                                                                                                |
| **"Ask them to prove it"**                                            | ISSCR, FDA and MCI all publish "questions to ask" material[^isscr-nine][^fda-consumer][^mci-verify]. Swiss Medica has its own checklist[^swm-autism].                                                                                    | A printable "Questions to ask any clinic, including ours" sheet that answers each question for Neorgana. It turns the brand line into a tool.                                                                                                                                                                                                                                         |
| **Calm, honest voice**                                                | Duke, NAPA and DCI are the only sources here that state their limits plainly[^duke-trials][^napa-faq][^dci-ped].                                                                                                                         | Keep the voice, and add an evidence page that says what is _not_ known: no published CP or autism Muse trials[^mci-trials][^cgn].                                                                                                                                                                                                                                                     |
| **International families**                                            | Arabic is offered by Hope AMC, CCAD, Boston Children's, STEM PLUS and EmCell[^hope-home][^ccad-home][^bch-intl][^spl-cp][^emc-home]. WhatsApp is the default channel in UAE and Latin American clinics.                                  | Arabic and Spanish versions of the core pages (decision pending), and WhatsApp as a reply channel the family chooses, never a widget.                                                                                                                                                                                                                                                 |
| **Partner network**                                                   | Hope AMC links to the adult site and offers no paediatric booking route; DCI links correctly[^hope-sc][^hope-contact][^dci-ped].                                                                                                         | Give partners a canonical paediatric landing link, approved naming, and a pre-filled consultation link (`/consultation?partner=hope-amc`). Ask Hope AMC to stop using the "Human Optimization" and "Dezawa EquiBio" names on the paediatric page.                                                                                                                                     |

---

## 8. Recommended pages and features, ranked

Routes follow [site-plan.md](../site-plan.md). P0 means launch-critical, P1 means soon after, P2 means later.

| Rank | Priority | Page or feature                                                                                                                                                                                                                 | Route                                      | Why (evidence)                                                                                               |
| ---- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 1    | P0       | **Authenticity & how to verify any "Muse" claim**: MCI certificate, link to MCI directory and verification page, plain explanation of "Muse-enriched" and research-use-only products                                            | `/authenticity`                            | §1.2–1.3; MCI says a document is not verification[^mci-verify]; loose "Muse" marketing[^emcc][^spl-cp][^cgn] |
| 2    | P0       | **Chain of custody with a sample family record** (five steps, placeholder-marked documents)                                                                                                                                     | `/chain-of-custody`                        | The one difference competitors cannot copy (§7)                                                              |
| 3    | P0       | **Consultation flow**: numbered steps with time frames; child-first minimal fields; optional secure upload with the do/don't list; preferred reply channel including WhatsApp; reassurance line; consent at the point of upload | `/consultation`                            | Hope AMC, NAPA, DCI, Swiss Medica patterns[^hope-contact][^napa-reg][^dci-ped][^swm-home]                    |
| 4    | P0       | **Protocol & what to expect**: four stages, timings, who is present, route decision, follow-up schedule                                                                                                                         | `/protocol`, `/plan-your-visit`            | Stem Cell Institute's day-by-day and follow-up schedule[^sci-autism]; fills the live site's "coming soon"    |
| 5    | P0       | **Safety & oversight**: emergency readiness, anaesthesiology, hospital back-up, adverse-event reporting, "when this is not for your child"                                                                                      | `/safety`                                  | No clinic competitor shows it; Dynasty's contraindications box[^dyn]                                         |
| 6    | P0       | **Evidence page with stage labels and honest gaps** (SHIELD = 9-neonate safety study; no CP or autism trials yet)                                                                                                               | `/science`                                 | MCI tagging[^mci-trials]; regulators' focus[^fda-consumer][^ftc-2018]                                        |
| 7    | P0       | **Team with full credentials and licence numbers**, languages spoken, and roles in the protocol                                                                                                                                 | `/team`                                    | CCAD, Cellular Hope and DCI bios[^ccad-neuro][^chi-home][^dci-imp]                                           |
| 8    | P0       | **Outcome-disclaimer component and "no percentages" content rule**, used on every story, quote and stat                                                                                                                         | shared                                     | §6 items 1–4                                                                                                 |
| 9    | P1       | **Cost & what's included**: how cost is set, inclusions, written plan before commitment, deposit and refund terms (figures only if the owner approves)                                                                          | `/plan-your-visit#cost` or `/cost`         | Swiss Medica, Stem Cell Institute, Duke and NAPA all publish[^swm-price][^sci-apply][^duke-faq][^napa-bill]  |
| 10   | P1       | **"Questions to ask any clinic, including ours"**, printable, with Neorgana's answers                                                                                                                                           | `/authenticity#questions` or its own route | ISSCR, FDA and Swiss Medica checklists[^isscr-nine][^fda-consumer][^swm-autism]                              |
| 11   | P1       | **For your child's doctor**: protocol summary and contact route for home neurologists                                                                                                                                           | `/for-clinicians` (new)                    | CCAD "Refer a Patient"[^ccad-home]; secondary audience in PRODUCT.md                                         |
| 12   | P1       | **Locations with status labels** (active, partner, opening), regulator, and how partner hand-off works                                                                                                                          | `/locations/:slug`                         | Hope AMC and DCI hand-off gaps[^hope-contact][^dci-imp]; the Dubai date conflict in PRODUCT.md               |
| 13   | P1       | **Family stories with consent and disclaimer**; no before/after, no celebrities                                                                                                                                                 | `/stories`                                 | §6                                                                                                           |
| 14   | P1       | **FAQ** including realistic expectations, eligibility, cost, travel and regulatory status                                                                                                                                       | `/faq`                                     | Swiss Medica, Duke and CPI FAQ depth[^swm-autism][^duke-faq][^cpi-faq]                                       |
| 15   | P1       | **Arabic and Spanish** for the P0 pages, with a native-script switcher and right-to-left layout                                                                                                                                 | site-wide                                  | §1.9                                                                                                         |
| 16   | P1       | **Partner landing links** with pre-filled partner context                                                                                                                                                                       | `/consultation?partner=`                   | §7 partner row                                                                                               |
| 17   | P2       | **Monthly live Q&A for new families**                                                                                                                                                                                           | `/plan-your-visit#qa`                      | NAPA Discovery Hour[^napa-faq]                                                                               |
| 18   | P2       | **Portal document vault**: chain-of-custody records, plan and follow-up schedule; proxy-access explanation                                                                                                                      | `/portal/*`                                | MyGOSH, NAPA app, CCAD proxy[^gosh-app][^napa-reg][^ccad-portal]                                             |
| 19   | P2       | **Research library with plain-language summaries** and a dated "last reviewed" stamp                                                                                                                                            | `/science/library`                         | Duke's stale page[^duke-trials] shows why dates matter                                                       |
| 20   | P2       | **Glossary** (Muse, MSC, exosome, intranasal, HIE)                                                                                                                                                                              | `/glossary`                                | Terms competitors use loosely                                                                                |

### Top 10 features, in short

1. Authenticity page with live links to MCI verification.
2. Patient-level chain of custody with a sample record.
3. A time-boxed consultation flow, child-first and with optional upload.
4. Protocol and "what to expect" timeline.
5. Safety and oversight page, including contraindications.
6. Evidence page with stage labels and honest gaps.
7. Clinician bios with licence numbers.
8. A shared outcome disclaimer and a "no percentages" rule.
9. Cost and inclusions explainer, with costs in writing before commitment.
10. "Questions to ask any clinic, including ours" checklist.

---

## 9. Open points for the owner or counsel

These are new contradictions or decisions for the brand manual's Open decisions. This PR does not edit that list.

- **MCI directory entry.** It shows "Neorgana · Franklin, TN" and does not list Mérida or Cancún[^mci-patients]. This needs confirming with MCI, and it bears on the "United States: coming 2027" line in PRODUCT.md.
- **"What a neighbouring clinic cannot truthfully copy."** Dynasty Clinic Dubai is also MCI-listed and markets CP and neonatal HIE[^mci-patients][^dyn]. Copy that implies exclusivity in Dubai would be inaccurate.
- **Hope AMC's naming.** "Neorgana Paediatric NeuroRegeneration and Human Optimization" and "Dezawa EquiBio" appear on its stem-cell page[^hope-sc]. Neither is in PRODUCT.md.
- **DCI's Impressum.** It says registration is added "before the practice opens", while the homepage says "Now seeing patients"[^dci-imp][^dci-home]. This matters if the Neorgana site lists Vienna as available.
- **Prices.** Should the site publish ranges, inclusions only, or nothing? Competitors and reference institutions mostly publish (§1.4).
- **WhatsApp.** Is it an approved channel for clinical contact? Medical details must stay out of chat, as DCI's widget note warns[^dci-home].
- **Regulatory status by country** (Mexico, UAE, Austria, US 2027). Counsel should confirm the wording. Note that DHA's stem-cell standard took effect on 28 February 2026†[^dha].

---

## 10. Sources

All accessed **2026-12-06**. † = confirmed from a search engine's excerpt of the page, not a full read.

[^neo]: Neorgana live paediatric site, <https://pediatrics.neorgana.com/>, and this repo's [PRODUCT.md](../../../PRODUCT.md) (facts crawled 2026-12-06). Accessed 2026-12-06.

[^sci-home]: Stem Cell Institute, home, <https://www.cellmedicine.com/>. Accessed 2026-12-06.

[^sci-autism]: Stem Cell Institute, autism, <https://www.cellmedicine.com/stem-cells-and-autism/>. Accessed 2026-12-06.

[^sci-cp]: Stem Cell Institute, cerebral palsy, <https://www.cellmedicine.com/stem-cells-and-cerebral-palsy/>. Accessed 2026-12-06.

[^sci-process]: Stem Cell Institute, process, <https://www.cellmedicine.com/process/>. Accessed 2026-12-06.

[^sci-apply]: Stem Cell Institute, patient application, <https://www.cellmedicine.com/stem-cell-treatment-patient-application/>. Accessed 2026-12-06.

[^sci-about]: Stem Cell Institute, about, <https://www.cellmedicine.com/about-stem-cell-institute-panama/>. Accessed 2026-12-06.

[^sci-pubs]: Stem Cell Institute, publications, <https://www.cellmedicine.com/scientific-publications/>. Accessed 2026-12-06.

[^swm-21]: Swiss Medica entity page, <https://www.swissmedica21.com/>. Accessed 2026-12-06.

[^swm-home]: Swiss Medica, home, <https://www.startstemcells.com/>. Accessed 2026-12-06.

[^swm-autism]: Swiss Medica, autism, <https://www.startstemcells.com/autism-treatment-therapy.html>. Accessed 2026-12-06.

[^swm-price]: Swiss Medica, pricing, <https://www.startstemcells.com/treatment-pricing.html>. Accessed 2026-12-06.

[^swm-contact]: Swiss Medica, contact, <https://www.startstemcells.com/contact.html>. Accessed 2026-12-06.

[^swm-team]: Swiss Medica, team, <https://www.startstemcells.com/our-team.html>. Accessed 2026-12-06.

[^swm-research]: Swiss Medica, studies, <https://www.startstemcells.com/stem-cell-therapy-studies-and-clinical-research.html>. Accessed 2026-12-06.

[^biox]: Bioxcellerator, <https://www.bioxcellerator.com/> (returned HTTP 403). Accessed 2026-12-06.

[^cpi-home]: Cellular Performance Institute, home, <https://cellularperformanceinstitute.com/> (via the `cpistemcells.com` redirect). Accessed 2026-12-06.

[^cpi-neuro]: CPI, neurological, <https://cellularperformanceinstitute.com/treatments/neurological-degeneration/>. Accessed 2026-12-06.

[^cpi-team]: CPI, team, <https://cellularperformanceinstitute.com/team/>. Accessed 2026-12-06.

[^cpi-contact]: CPI, contact, <https://cellularperformanceinstitute.com/contact/>. Accessed 2026-12-06.

[^cpi-faq]: CPI, FAQs, <https://cellularperformanceinstitute.com/faqs/>. Accessed 2026-12-06.

[^ufc]: UFC, "UFC announces global marketing partnership with stem cell therapy leader Cellular Performance Institute" (11 Apr 2024), <https://www.ufc.com/news/ufc-announces-global-marketing-partnership-stem-cell-therapy-leader-cellular-performance>. Accessed 2026-12-06.

[^ips-cpi]: P. Knoepfler, The Niche (17 Oct 2023), <https://ipscell.com/2023/10/man-dies-after-getting-unproven-stem-cell-therapy-in-mexico/>. Accessed 2026-12-06.

[^chi-home]: Cellular Hope Institute, home, <https://cellularhopeinstitute.com/>. Accessed 2026-12-06.

[^chi-tech]: Cellular Hope Institute, technologies, <https://www.cellularhopeinstitute.com/technologies/>. Accessed 2026-12-06.

[^chi-contact]: Cellular Hope Institute, contact, <https://www.cellularhopeinstitute.com/contact-us/>. Accessed 2026-12-06.

[^oky-home]: Okyanos, home, <https://www.okyanos.com/> (served under `okyanos.com/vi/`). Accessed 2026-12-06.

[^oky-proc]: Okyanos, procedures, <https://okyanos.com/vi/therapy/our-procedures/>. Accessed 2026-12-06.

[^oky-staff]: Okyanos, staff, <https://okyanos.com/vi/about-us/our-staff/>. Accessed 2026-12-06.

[^oky-contact]: Okyanos, contact, <https://okyanos.com/vi/contact-okyanos/>. Accessed 2026-12-06.

[^bei-home]: Beike Biotech, home, <https://www.beikebiotech.com/>. Accessed 2026-12-06.

[^bei-about]: Beike Biotech, about, <https://www.beikebiotech.com/about>. Accessed 2026-12-06.

[^bei-contact]: Beike Biotech, contact, <https://www.beikebiotech.com/contact>. Accessed 2026-12-06.

[^emc-home]: EmCell, home, <https://www.emcell.com/>. Accessed 2026-12-06.

[^mex-home]: MexStemCells, home, <https://mexstemcells.com/>. Accessed 2026-12-06.

[^mex-about]: MexStemCells, about, <https://mexstemcells.com/about/>. Accessed 2026-12-06.

[^mex-autism]: MexStemCells, autism, <https://mexstemcells.com/autism-treatments/>. Accessed 2026-12-06.

[^gscg-home]: Global Stem Cells Group, home, <https://www.stemcellsgroup.com/>. Accessed 2026-12-06.

[^gscg-story]: Global Stem Cells Group, our story, <https://www.stemcellsgroup.com/our-story/>. Accessed 2026-12-06.

[^mci-home]: MuseCell Innovations, home, <https://musecellinnovations.com/>. Accessed 2026-12-06.

[^mci-trials]: MuseCell Innovations, clinical trials, <https://musecellinnovations.com/muse-cell-clinical-trials>. Accessed 2026-12-06.

[^mci-verify]: MuseCell Innovations, how to verify Muse cells, <https://musecellinnovations.com/how-to-verify-muse-cells>. Accessed 2026-12-06.

[^mci-patients]: MuseCell Innovations, authorised healthcare centres, <https://musecellinnovations.com/patients>. Accessed 2026-12-06.

[^emcc]: EmCell Center, home, <https://emcellcenter.com/>. Accessed 2026-12-06.

[^dyn]: Dynasty Clinic, Muse cells, <https://dynastyclinic.ae/service/muse-cells/>. Accessed 2026-12-06.

[^cgn]: CellGenic, Muse stem cells for doctors, <https://cellgenic.com/muse-stem-cells-for-doctors/>. Accessed 2026-12-06.

[^spl-cp]: STEM PLUS, cerebral palsy, <https://stemplus.clinic/disease-treatment/cerebral-palsy/>. Accessed 2026-12-06.

[^spl-autism]: STEM PLUS, autism, <https://stemplus.clinic/disease-treatment/autism/>. Accessed 2026-12-06.

[^jp-rat]: ReverseAging.Tech, 「Muse細胞はいまどうなっている？」 (21 Jan 2026), <https://reverseaging.tech/news/muse-cell-and-msc/>. Accessed 2026-12-06.

[^jp-dokkyo]: Dokkyo Medical University Hospital, Regenerative Medicine Center, <https://www.dokkyomed.ac.jp/hosp-m/department/consultation_organization/181>. Accessed 2026-12-06.

[^hope-home]: Hope AMC, home, <https://www.hope-amc.com/>. Accessed 2026-12-06.

[^hope-sc]: Hope AMC, stem cell therapy, <https://www.hope-amc.com/stem-cell-therapy/>. Accessed 2026-12-06.

[^hope-about]: Hope AMC, about, <https://www.hope-amc.com/about-us/>. Accessed 2026-12-06.

[^hope-contact]: Hope AMC, contact, <https://www.hope-amc.com/contact-us/>. Accessed 2026-12-06.

[^hope-pay]: Hope AMC, payment options, <https://www.hope-amc.com/payment-options/>. Accessed 2026-12-06.

[^dci-home]: DCI Clinic, home, <https://dci-clinic.com/>. Accessed 2026-12-06.

[^dci-ped]: DCI Clinic, pediatrics, <https://dci-clinic.com/pediatrics/>. Accessed 2026-12-06.

[^dci-imp]: DCI Clinic, Impressum, <https://dci-clinic.com/impressum/>. Accessed 2026-12-06.

[^dci-get]: DCI Clinic, getting here, <https://dci-clinic.com/getting-here/>. Accessed 2026-12-06.

[^duke-home]: Duke Marcus Center for Cellular Cures, home, <https://marcuscenter.duke.edu/>. Accessed 2026-12-06.

[^duke-trials]: Duke Marcus Center, current trials, <https://marcuscenter.duke.edu/clinical-trials/current-trials>. Accessed 2026-12-06.

[^duke-faq]: Duke Marcus Center, FAQ, <https://marcuscenter.duke.edu/clinical-trials/frequently-asked-questions>. Accessed 2026-12-06.

[^duke-past]: Duke Marcus Center, past trial results, <https://marcuscenter.duke.edu/clinical-trials/past-trials-results>. Accessed 2026-12-06.

[^napa-home]: NAPA Center, home, <https://napacenter.org/>. Accessed 2026-12-06.

[^napa-faq]: NAPA Center, FAQ, <https://napacenter.org/faq/>. Accessed 2026-12-06.

[^napa-reg]: NAPA Center, intensive registration process, <https://napacenter.org/intensive-registration-process/>. Accessed 2026-12-06.

[^napa-research]: NAPA Center, supported by research, <https://napacenter.org/supported-by-research/>. Accessed 2026-12-06.

[^napa-bill]: NAPA Center, billing and insurance, <https://napacenter.org/billing-and-insurance/>. Accessed 2026-12-06.

[^bch-home]: Boston Children's Hospital, home, <https://www.childrenshospital.org/>. Accessed 2026-12-06.

[^bch-intl]: Boston Children's, international, <https://international.childrenshospital.org/>. Accessed 2026-12-06.

[^bch-neuro]: Boston Children's, international neurosurgery & neurology, <https://international.childrenshospital.org/clinical-services/neurosurgery-and-neurology>. Accessed 2026-12-06.

[^bch-sop]: Boston Children's, online second opinions, <https://www.childrenshospital.org/services/online-second-opinions>. Accessed 2026-12-06.

[^ccad-home]: Cleveland Clinic Abu Dhabi, home, <https://www.clevelandclinicabudhabi.ae/>. Accessed 2026-12-06.

[^ccad-intl]: Cleveland Clinic Abu Dhabi, international patients (and the International Patient Services page linked from it), <https://www.clevelandclinicabudhabi.ae/en/patients-and-visitors/international-patients>. Accessed 2026-12-06.

[^ccad-neuro]: Cleveland Clinic Abu Dhabi, Neurological Institute, <https://www.clevelandclinicabudhabi.ae/en/institutes/neurological-institute>. Accessed 2026-12-06.

[^ccad-portal]: Cleveland Clinic Abu Dhabi, patient portal, <https://www.clevelandclinicabudhabi.ae/en/appointments/patient-portal>. Accessed 2026-12-06.

[^gosh-home]: Great Ormond Street Hospital, home, <https://www.gosh.nhs.uk/>. Accessed 2026-12-06.

[^gosh-app]: GOSH, MyGOSH, <https://www.gosh.nhs.uk/patients-and-families/patient-app-mygosh/>. Accessed 2026-12-06.

[^fda-consumer]: FDA, "Important Patient and Consumer Information About Regenerative Medicine Therapies" (content current as of 8 Apr 2024), <https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/important-patient-and-consumer-information-about-regenerative-medicine-therapies>. Accessed 2026-12-06.

[^fda-innate]: FDA warning letter, Innate Healthcare Institute (15 Aug 2025), <https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/innate-healthcare-institute-695592-08152025>. Accessed 2026-12-06.

[^ftc-2018]: FTC, "FTC Stops Deceptive Health Claims by a Stem Cell Therapy Clinic" (18 Oct 2018), <https://www.ftc.gov/news-events/press-releases/2018/10/ftc-stops-deceptive-health-claims-stem-cell-therapy-clinic>. Accessed 2026-12-06.

[^ftc-scia]: † FTC, "Stem Cell Institute Co-Founders and Companies Banned from Marketing Stem Cell Treatments and Ordered to Pay More Than $5.1 Million" (Jan 2025), <https://www.ftc.gov/news-events/news/press-releases/2025/01/stem-cell-institute-co-founders-companies-banned-marketing-stem-cell-treatments-ordered-pay-more-51>. Accessed 2026-12-06.

[^isscr-nine]: ISSCR (A Closer Look at Stem Cells / About Stem Cells), "Nine things to know about stem cell treatments", <http://www.aboutstemcells.org/info/nine-things-to-know-about-stem-cell-treatments>. Accessed 2026-12-06.

[^isscr-ftc]: ISSCR, "ISSCR Applauds FDA, FTC for Holding Deceptive Stem Cell Clinics Accountable", <https://www.isscr.org/isscr-news/isscr-applauds-fda-ftc-for-holding-deceptive-stem-cell-clinics-accountable>. Accessed 2026-12-06.

[^usstem]: † US Department of Justice, "Florida Company Barred from Using Experimental Stem Cell Drugs on Patients" (June 2019), <https://www.justice.gov/opa/pr/florida-company-barred-using-experimental-stem-cell-drugs-patients>. Accessed 2026-12-06.

[^ninth]: † US Court of Appeals for the Ninth Circuit, _United States v. California Stem Cell Treatment Center_, No. 22-56014 (27 Sep 2024), <https://cdn.ca9.uscourts.gov/datastore/opinions/2024/09/27/22-56014.pdf>. Accessed 2026-12-06.

[^dha]: † Dubai Health Authority, "Standards for Stem Cells Services" (issued 31 Dec 2025, effective 28 Feb 2026), <https://dha.gov.ae/uploads/012026/Standards%20for%20Stem%20Cells%20services2026141379.pdf>. Accessed 2026-12-06.

[^border]: Chavez J, Shah NA, Ruoss S, Cuomo RE, Ward SR, Mackey TK. "Online marketing practices of regenerative medicine clinics in US-Mexico border region: a web surveillance study." _Stem Cell Research & Therapy_ (2021). <https://doi.org/10.1186/s13287-021-02254-4>; abstract read via Europe PMC (PMC7977255). Accessed 2026-12-06.

[^jalisco]: † El Imparcial, "Clausuran pseudoclínicas por aplicar sueros vitaminados y células madre de origen animal" (13 May 2026), <https://www.elimparcial.com/mexico/2026/05/13/clausuran-pseudoclinicas-por-aplicar-sueros-vitaminados-y-celulas-madre-de-origen-animal/>. Accessed 2026-12-06.
