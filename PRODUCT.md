# Product

<!-- impeccable:product-schema 1 -->

> Scope: this repo is a **mock rebuild of the Neorgana® Paediatric NeuroRegeneration Program site** (live today at https://pediatrics.neorgana.com). The adult regenerative-medicine site (https://neorgana.com) is out of scope; it is a sibling the paediatric site links to and shares a brand with.
>
> Source of the facts below: both live sites, crawled 2026-12-06, plus answers from the project owner. Claims marked _(site claim)_ are stated on the live site and have not been independently verified.

## Platform

web

## Stack

Angular SSR, built with Vite+ (`vp`) and `@push-based/vite-plugin-ngp`. Rendered in a Cloudflare Worker through `@cloudflare/vite-plugin` (`viteEnvironment: { name: 'ssr' }`) and deployed with `wrangler`. It follows the owner's reference project at `~/Projects/angular-ssr-cloudflare`, which uses Angular 22, `@rx-angular/*` and `@push-based/ngx-fast-svg`. The README's earlier "Cloudflare Pages or GitHub Pages (TBD)" note is out of date: the target is a Cloudflare Worker, matching the reference project.

## Users

**Primary: parents and legal guardians of a child with a complex neurological condition.** Conditions named on the site include hypoxic brain injury, cerebral palsy, genetic neurological conditions and autism spectrum disorder. The SHIELD trial the site cites covers neonatal hypoxic-ischaemic encephalopathy.

- **Situation:** often international and travelling for treatment. The live sites route families into three groups: United States & Mexico, Europe, and the Dubai / Middle East region. Families arrive after long research ("we had researched every option available for two years"). Many have already met unverified "Muse" products, and some are dealing with a sceptical neurologist at home.
- **Job:** decide whether this programme is safe, legitimate and right for their child, then start a candidacy review. That means booking a complimentary consultation, optionally uploading medical records, or registering interest for Dubai.
- **What they need to see:** exactly what will go into their child's body and why, where the cells came from, who oversees the treatment, and what happens at each stage. They also need permission to ask questions without feeling judged.

**Secondary audiences (confirmed by site content):**

- Families who have finished the programme and want to share their story through the story submission form.
- The child's home clinicians, who review the protocol documentation families bring back.
- Families in Dubai or Vienna who reach the programme through partner clinics.

## Product Purpose

The site presents a safety-first, oversight-driven paediatric regenerative protocol built around authentic Dezawa MuseCells®. It turns a frightened, sceptical parent into an informed family with a booked consultation.

The site succeeds when families:

1. understand the protocol and the safety oversight;
2. trust the authenticity and chain-of-custody story;
3. book a complimentary consultation (with optional document upload) or register for Dubai;
4. after treatment, come back to share their story.

## Positioning

What a neighbouring clinic cannot truthfully copy:

- **Official authorisation from MuseCell Innovations® (MCI).** MCI is the global IP owner for isolating and enriching authentic Muse cells, developed with Tohoku University, and it authorises distribution only through approved partners. Neorgana is one of them. The site's line: "The word 'Muse' on its own carries no guarantee."
- **Patient-specific chain of custody, documented from lab to clinic** in five steps: lab verification → transport monitoring → clinic receipt → patient confirmation → administration under oversight. The clinic must confirm before any administration.
- **A protocol designed for children, around this one cell type, from the ground up.** It was not adapted from an adult protocol. It is led by a medical director with more than a decade in paediatric neuroregeneration who treats children every week _(site claim)_.
- **Oversight beyond the cells:** emergency readiness at every clinic, anaesthesiology on the clinical team, and biologic handling that follows local rules.
- **Cellular integration therapies before, during and after administration.** "Regeneration is more than cell administration."
- **The challenge the site puts to families:** "Ask them to show you where the cells came from, and to prove it for your child."

## Operating Context

**Protocol (four stages):**

1. Neurological Assessment: paediatric intake and functional review.
2. Preparation & Cellular Integration Therapies.
3. Regenerative Readiness: preparation continues until the child is ready.
4. Dezawa MuseCells® Administration, intranasal, intravenous or both. The route is a clinical decision for each child.

**Integration therapies:** NeuroPhysiotherapy, Neurofeedback, Laser Therapy, Electric Stimulation, Neuroadaptive Strategies. Each child is re-evaluated on arrival to decide which ones they qualify for.

**Locations:**

- Mérida, México: active, main clinic centre.
- Cancún, México: active, hospital campus, for medically complex cases that need hospital-level oversight.
- United States: coming 2027.
- Partner availability: Hope AMC, Dubai, UAE (https://www.hope-amc.com) and DCI Clinic, Vienna, Austria (https://dci-clinic.com).

**Booking and consultation:** "Book a consultation" opens a shared Neorgana portal (`/book`). Families choose Adults (Regenerative Medicine) or Children (Pediatric NeuroRegeneration). Existing patients use a per-clinic patient portal for Dubai, Vienna or Mexico. The consultation is:

- complimentary and one hour long, by video or telephone, with a Neorgana programme consultant;
- a candidacy review with no obligation, plus direct programme coordination.

The site states enquiries get a response within 2 business days.

**Medical document upload:** happens during booking and is voluntary. Accepted records are neurological assessments, imaging (MRI, CT, EEG), therapy summaries, relevant genetic results and prior treatment records. Only the clinical team reviews them. Families must not upload financial or insurance documents.

**Other forms on the site:**

- **Share Your Story:** consent-heavy. Nothing is published automatically, written permission is required before publishing, and the child's name is never published.
- **Dubai Registration:** contact details only. The form explicitly asks for no medical information.
- **Contact topics:** candidacy, locations, preparation, Dubai.

**Legal entity:** data controller is Clínica Serum, trading as Neorgana®, Mérida, Yucatán, México. Legal contact is contacto@neorgana.com. The site has a Privacy Policy, Terms & Conditions and a Medical Document Upload & Appointment Booking Notice, all effective 25 June 2026.

## Capabilities and Constraints

- **Pages on the live site:** a single long home page with sections for hero, safety & oversight, team, family stories, protocol, chain of custody, integration therapies, science, authenticity, locations, the standard, publications, share your story, Dubai registration, consultation and contact topics. Separate pages: `/privacy-policy`, `/terms-and-conditions`, `/medical-document-notice`. Portal: `/book`, `/portal/{dubai,vienna,mexico}`.
- **Proof stats on the live site:** "Officially authorized by MuseCell Innovations®", "400+ patients treated" _(site claim)_, "Protocol available in 5 locations" _(site claim; the locations listed only add up to four active sites plus the USA)_.
- **No cookies.** The live site states "This site has no cookies". The rebuild must keep that true or change the notice.
- **Spelling and naming:** copy uses British English (paediatric, programme, anaesthesiology, sceptical). The product name is "Neorgana® Paediatric NeuroRegeneration Program". The sub-brand and domain use US spelling ("Neorgana Pediatrics", `pediatrics.neorgana.com`). Keep both as they are.
- **Trademark marks:** registered marks must stay as written: Dezawa MuseCells®, MuseCell Innovations®, Neorgana®.
- **Regulatory posture:** treatment decisions are made by qualified medical professionals, and a clinical review is required for candidacy. On the adult site, every cell batch is independently tested by a COFEPRIS-authorised external laboratory and no embryonic sources are used.
- **Open and contradictory facts:** do not resolve these by guessing. Use placeholders or ask.
  - **Dubai:** Hope AMC is listed as "where the programme is also available", yet the registration form says "Dubai · Opening December 2026".
  - **Location count:** the claim says 5 locations. The paediatric site lists 4 active ones, and the adult site also lists Mexico City (CDMX).
  - **Leadership names:** the paediatric site lists "Dr. J. Omar Novelo-Baeza, MD, Medical Director · Neorgana Regenerative". The adult site lists "Omar Novelo, Founder and CEO" and "Dr José Omar Novelo, National Medical Director". It is unconfirmed whether these are one person or two.
  - **Booking provider:** the live portal's booking backend is not documented here.

## Brand Commitments

- **Name and marks:** Neorgana®, Neorgana Pediatrics, Neorgana® Paediatric NeuroRegeneration Program.
- **Taglines currently in use:** "Paediatric NeuroRegeneration at a Higher Standard". "Designed for Families Seeking a Higher Standard of Oversight".
- **Voice (from the live copy):** calm, precise, parent-to-parent honest. It explains every step, admits uncertainty, and never sells. Typical lines: "Nothing is left to assumption." "It is public, and it is worth your time before you choose any clinic, including ours." "A real person will read it."
- **Outcome disclaimer:** the live disclaimer next to family stories is part of the brand's integrity: "Every child's course is different. These are individual family experiences and are not a promise of any particular outcome; candidacy and all treatment decisions are made by qualified medical professionals."
- **Scientific attribution:** always credit Dr. Mari Dezawa and Tohoku University, and MCI as the IP owner.

## Evidence on Hand

- **Clinical team (live site):**
  - Dr. J. Omar Novelo-Baeza, MD: Medical Director; paediatric neuroregeneration, regenerative medicine, family medicine.
  - Dr. Gabriel Jesús Salazar Estrella: emergency medicine, regenerative medicine, AHA Advanced CPR.
  - Dra. Carla Cecilia Abud Eljure: anaesthesiology. MD from Universidad Anáhuac Mayab; internship at the University Hospital of Santiago de Compostela; specialty training at Hospital General Dr. Agustín O'Horán, Mérida. Professional licence 12138042.
- **Research:**
  - SHIELD trial, _Stem Cells Translational Medicine_, November 2024: Muse cell-based product in neonatal HIE with therapeutic hypothermia. Nine patients, no significant adverse events, all survived, two-thirds had normal developmental scores at follow-up.
  - Platform first published in PNAS, 2010.
  - MCI public research hub: 120+ studies.
  - White paper: "Authentic Dezawa MuseCells®: Why Source, Protocol, and Science All Matter" by Joseph Purita, MD (MCI).
  - The adult site's `/publications` page lists further Muse-cell trials covering AMI, stroke, ALS and epidermolysis bullosa.
- **Planned content, marked "Coming soon" on the live site:** "What to Expect Before, During, and After Treatment"; "Chain of Custody: How We Track Every Cell from Lab to Clinic"; "Dezawa MuseCells® and Neuroplasticity: A Plain-Language Overview".
- **Family testimonials:** the live site has 4 short parent quotes and 4 attributed stories, e.g. "Mother of a child with hypoxic brain injury · Paris, 2025". The owner confirms some are real but has not said which. Because this is a mock rebuild, placeholder testimonials may be written where needed. Every placeholder must be clearly marked as one in source, and the outcome disclaimer always goes with them. Never present an invented quote as a verified family.
- **Assets on the live sites:** the MCI authorisation certificate (PDF, adult site `/wp-content/uploads/2025/10/Officially-Authorized-by-MUSE-Cell-Innovations-MCI-1.pdf`), the licence seals image, and a photo of founder Omar Novelo with Dr. Mari Dezawa (adult site). None are in this repo yet.
- **Contact and social:** contacto@neorgana.com, Instagram `@neorgana`, Facebook.
- **Absences:** there are no real patient photos, outcome data, pricing or US clinic details. Do not fabricate them. Use marked placeholders.

## Product Principles

1. **Show, don't assert.** Trust comes from documentation families can inspect: chain of custody, authorisation, named clinicians with credentials, published research. Adjectives don't build it.
2. **Never promise an outcome.** Every story and claim sits beside the reminder that each child's course differs and that clinicians decide candidacy.
3. **Explain before asking.** A parent should understand the protocol, the safety oversight and what goes into their child's body before being asked to book. Questions are welcome, never a burden.
4. **Authenticity is the argument.** The difference between authentic Dezawa MuseCells® and products that only use the "Muse" name is the core of the case. Make it clear and give families the tools to check it.
5. **Consent and privacy are visible.** Children's data, stories and photos are handled with explicit, written consent, and the interface says so where the family acts.

## Accessibility & Inclusion

- WCAG 2.2 AA as the floor (assumed; no standard is stated on the live site). Readers are parents under stress, often reading on a phone while travelling.
- International families, many reading English as a second language. The adult site offers a Google Translate menu and an Arabic PDF, and the Dubai launch implies Arabic readers. Whether the rebuild ships translations, including right-to-left Arabic, is **undecided**.
- Some families have children with visual or cognitive disabilities, and the parents themselves may have them too. Plain-language explanations of the science are an explicit content goal ("A Plain-Language Overview").
