# Journey, features and compliance

Research for issue #4. It maps the journey of an international family seeking neuro-regenerative treatment for a child, then derives the pages, portal features and compliance rules the rebuild needs.

- **Researched:** 2026-12-06. Every source in [Sources](#sources) was read on that date.
- **Inputs:** [PRODUCT.md](../../../PRODUCT.md), which records both live sites as crawled on 2026-12-06, and the [site plan](../site-plan.md).
- **Markers used in this page:**
  - **⚖️ Lawyer:** a legal reading that counsel must confirm before launch. This page is desk research, not legal advice.
  - **❓ Team:** a fact only Neorgana can supply.
  - **🔎 Assumption:** a pattern I expect but could not source. Validate it with real families or staff.
- **Never invented:** prices, outcomes, patient content and clinic facts. Where they are missing, this page says so.

---

## 1. Executive summary

1. **The journey is long, sceptical and runs on social proof.** Parents considering stem-cell treatment abroad use the internet most but trust it least. They trust researchers and journals, other parents, and clinicians most ([Sharpe et al. 2016](#s-sharpe)). The site has to be the most trustworthy thing a parent finds. That means documentation they can check, not persuasion.
2. **The home neurologist is part of the journey.** In a US survey, 89% of academic neurologists had been asked about stem-cell treatment, often for their blessing. Only 28% felt fully ready to counsel, and 66% of those asked cautioned their patients ([Julian et al. 2020](#s-julian); [MDedge](#s-mdedge)). Continuity of care breaks down before departure and again on return, when records are incomplete or untranslated ([Crooks & Snyder 2011](#s-crooks2011); [Snyder et al. 2013](#s-snyder2013)). **The rebuild needs a page and a document pack for the child's own doctor.**
3. **The ISSCR has published the questions families should ask any clinic** ([ISSCR Guide 2024](#s-isscr)). Answering every one of them in public is the strongest trust feature we can build. It also matches the brand line "Ask them to show you where the cells came from."
4. **The same guide lists "claims based on patient testimonials" as a warning sign.** In September 2026 the UK ASA upheld three complaints against stem-cell ads for autism in children. In one, the ad combined parent testimonials with a "not a guaranteed cure" disclaimer, and the ASA ruled the disclaimer "did not override the overall impression" ([ASA, Swiss Medica](#s-asa-swiss)). FTC guidance says a disclaimer cannot cure atypical testimonials ([FTC HPCG](#s-ftc-hpcg)). **The disclaimer is necessary but not sufficient.** Stories must describe the family's experience of care, never a clinical change.
5. **The site's proof points need substantiation or must change.** At risk: "400+ patients treated", "5 locations", "Higher Standard", and any comparison with other clinics. Mexican rules require the advertiser to substantiate claims on request ([RLGSMP Art. 11](#s-rlgsmp)). DHA bans absolute words such as "unique", "the only", "safest" and "pioneer" ([DHA ST-21 §6.11](#s-dha)). CAP needs evidence that holds up ([CAP 3.7, 12.1](#s-cap12)).
6. **SHIELD is a safety study, and it must be described as one.** It was single-centre, open-label and non-randomised, with nine neonates with HIE. Each received one intravenous dose of the product CL2020 at 5–14 days old. The authors call the findings "preliminary" and say a randomised trial is "warranted" ([Sato et al. 2024](#s-shield)). It says nothing about older children, cerebral palsy, autism or intranasal delivery, and the copy must not imply that it does.
7. **Health data needs explicit, signed consent in Mexico and explicit consent in the EU.** Mexico's 2025 law requires express, written consent for sensitive data, given by autograph signature, electronic signature or an authentication mechanism ([LFPDPPP Art. 8](#s-lfpdppp)). The GDPR reaches a Mexican clinic that offers services to EU families ([GDPR Art. 3(2)](#s-gdpr)) and requires explicit consent or a health-care condition ([Art. 9](#s-gdpr)). **A ticked box is probably not enough for the records upload under Mexican law. ⚖️ Lawyer.**
8. **The "no cookies" promise is a compliance asset.** US regulators have acted against health sites that leaked data through ad pixels ([FTC/HHS letter](#s-ftc-ocr); [FTC GoodRx](#s-ftc-goodrx)). The rule for the rebuild is no third-party trackers anywhere, and especially none on booking, upload or story pages.
9. **Mexican health advertising has two hard edges.** First, an establishment advertising health services needs a COFEPRIS permiso ([RLGSMP Art. 79 fr. I](#s-rlgsmp)). Second, authorisation is refused for services whose efficacy "no haya sido comprobada científicamente" ([Art. 18 fr. II](#s-rlgsmp)). The regulation also expects advertising in Spanish ([Art. 7](#s-rlgsmp)). **⚖️ Lawyer:** whether the site needs a permiso and a Spanish version is the biggest open legal question.
10. **P0 build (17 items):**
    - home;
    - protocol;
    - safety & oversight;
    - chain of custody;
    - authenticity and how to verify;
    - questions to ask any clinic (new);
    - team;
    - locations (Mérida, Cancún);
    - FAQ;
    - consultation booking with consented upload;
    - contact;
    - privacy policy;
    - terms;
    - medical-document notice;
    - accessibility statement;
    - a consent and testimonial policy;
    - the site-wide disclaimer and claims system.
    - Everything else is P1 or P2 (§4).

---

## 2. The family's journey

### 2.1 Evidence base

| Finding                                                                                                                                                                                                     | Source                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Parents considering stem-cell treatment abroad for a child with CP or ASD use the internet most often but trust it least. They trust researchers and journals, other parents and healthcare providers most. | [Sharpe et al. 2016](#s-sharpe)                                                      |
| Despite limited evidence, "parents remain optimistic" and "feel compelled to exhaust all therapeutic options, including stem cell tourism".                                                                 | [Novak et al. 2016 (SCTM review)](#s-novak)                                          |
| A father of a child with CP: "no one gave them any real direction", so the family did all the research themselves.                                                                                          | [Pursuit, Univ. of Melbourne](#s-pursuit)                                            |
| Parents of autistic children trade clinic information in Facebook groups; one had about 3,600 members in 2019. The groups play down how few stem-cell treatments are proven.                                | [The Transmitter 2019](#s-transmitter)                                               |
| Families crowdfund treatment and travel. Campaigns for an international clinic made stronger efficacy claims and leaned more on testimonials than campaigns for an academic centre.                         | [Snyder, Turner & Crooks 2018](#s-snyder2018); [Snyder & Turner 2021](#s-snyder2021) |
| Of 204 US academic neurologists, 89% had been asked about stem-cell treatment and 28% felt fully ready to counsel. About one in four had seen a complication.                                               | [Julian et al. 2020](#s-julian); [MDedge](#s-mdedge)                                 |
| Medical tourism strains the family doctor's role in informed decisions and in the patient relationship.                                                                                                     | [Snyder et al. 2013](#s-snyder2013)                                                  |
| There is no adequate system for moving records between home and destination; follow-up happens at home.                                                                                                     | [Crooks & Snyder 2011](#s-crooks2011)                                                |
| CDC: talk to your home clinician well ahead, plan for complications, take copies of all records home (translated if needed), and arrange follow-up before you travel.                                       | [CDC Medical Tourism](#s-cdc)                                                        |
| The patient-experience literature centres on decision-making, motivations, risks and first-hand accounts. Little of it is primary research.                                                                 | [Crooks et al. 2010](#s-crooks2010)                                                  |
| A stage model for medical-travel journeys: information search, planning, travel and treatment, follow-up, feedback.                                                                                         | [AI-MTPJM framework, 2025](#s-ejhta)                                                 |
| What families should ask a clinic: evidence, oversight, cell source, risks, emergencies, follow-up and costs. Second opinions are encouraged; families "should not be rushed or financially enticed".       | [ISSCR Guide 2024](#s-isscr)                                                         |

🔎 **Assumption:** families coordinate by WhatsApp, both with clinics and in parent groups. That is plausible for families from Mexico, Latin America, the Gulf and Europe, but I found no published source. Ask the coordinators which channels families actually use (❓ Team).

### 2.2 Journey map

| #   | Stage                       | The family's questions                                                                                                                                        | Emotions                                                       | Channels                                                                                                                                               | What answers it (page or feature)                                                                                                                                                                                                                           |
| --- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Awareness**               | "Is there anything else we can try?" "What is a Muse cell?" "Is this the same as the stem cells we saw advertised?"                                           | Hope, fatigue after years of therapy, fear of missing a window | Search, parent Facebook groups, YouTube family videos, crowdfunding pages, word of mouth ([Transmitter](#s-transmitter); [Snyder 2018](#s-snyder2018)) | Home page that is honest about evidence; plain-language science; authenticity page ("the word 'Muse' carries no guarantee"); glossary                                                                                                                       |
| 2   | **Research and scepticism** | "Is this a scam?" "What does the research actually show?" "Who regulates it?" "Why won't our neurologist support it?"                                         | Suspicion, guilt, feeling judged                               | Search, PubMed, parent groups, the home neurologist ([Julian 2020](#s-julian))                                                                         | **Questions to ask any clinic** (ISSCR list, answered); research library with an honest evidence summary; safety & oversight; team credentials; **For your child's doctor** page                                                                            |
| 3   | **Candidacy**               | "Is my child a candidate?" "Which conditions?" "Does age or severity matter?"                                                                                 | Anxiety about being turned away, or being accepted too easily  | Site, email, phone, 🔎 WhatsApp                                                                                                                        | Candidacy explainer ("a clinician decides; here is what they look at"); FAQ; booking CTA                                                                                                                                                                    |
| 4   | **Consultation**            | "Who will we speak to?" "Is it really free with no obligation?" "Can we talk in our language?"                                                                | Nervous, wants to be taken seriously                           | Booking portal, video or phone                                                                                                                         | Booking flow showing duration, format, who the consultant is, the 2-business-day response promise, and what to prepare                                                                                                                                      |
| 5   | **Records review**          | "What should we send?" "Who sees it?" "Is it safe?" "What if our records are in Spanish, Arabic or German?"                                                   | Exposure, privacy worry                                        | Upload during booking; email (risky)                                                                                                                   | Consented upload limited to the accepted records; plain privacy summary at the point of upload; a "don't send by email" note; status shown in the portal                                                                                                    |
| 6   | **Decision and costs**      | "What does it cost and what is included?" "What isn't included (emergency care, extra nights)?" "Can we pay in instalments?" "Will insurance cover anything?" | Financial strain, fear of hidden costs, pressure               | Coordinator calls, quote documents, crowdfunding                                                                                                       | **Costs & what's included** page with no invented prices, listing the inclusions and exclusions the ISSCR says to ask about ([ISSCR](#s-isscr)); a written personal quote; "no pressure" commitment; cooling-off terms (⚖️)                                 |
| 7   | **Travel and visas**        | "Do we need a visa?" "Which airport?" "How long do we stay?" "Can we bring our child's medicines?" "Is it safe?" "Is the clinic accessible for a wheelchair?" | Logistics overload                                             | Airline and government sites, coordinator, parent groups                                                                                               | **Plan your visit**: entry rules by passport with official links, medicines, airports, accommodation, accessibility, safety advisories; the portal's pre-arrival checklist                                                                                  |
| 8   | **Arrival and assessment**  | "Who meets us?" "What happens on day one?" "What if the assessment says not yet?"                                                                             | Exhaustion, hope, fear                                         | In person, phone, messaging                                                                                                                            | "What to expect" article; stage-1 page; a named coordinator in the portal; an emergency contact card                                                                                                                                                        |
| 9   | **Treatment stages**        | "What is going into my child's body?" "Which route, and why?" "Who is in the room?" "What if something goes wrong?"                                           | Peak anxiety, vigilance                                        | In person, portal messages                                                                                                                             | Stage pages 2–4; chain of custody (with the family's own confirmation step); safety & oversight (emergency readiness, anaesthesiology)                                                                                                                      |
| 10  | **Going home and handover** | "What do we tell our doctors?" "What do we watch for?" "Who do we call?"                                                                                      | Relief mixed with uncertainty, isolation                       | Portal, email, home clinicians                                                                                                                         | **Handover pack** in the portal (protocol documentation, what was administered and by which route, chain-of-custody record, contacts), translated where possible, plus the "For your child's doctor" page ([CDC](#s-cdc); [Crooks & Snyder](#s-crooks2011)) |
| 11  | **Follow-up**               | "When are follow-ups?" "Can our therapist talk to yours?" "How do we report a concern?"                                                                       | Watchful, wanting reassurance                                  | Portal, video calls                                                                                                                                    | Follow-up schedule and messages in the portal; a route for reporting concerns and adverse events                                                                                                                                                            |
| 12  | **Sharing a story**         | "Can we help other parents?" "Will my child's name or face be public?" "Can we take it back later?"                                                           | Gratitude, protectiveness                                      | Story form, social media                                                                                                                               | Share your story with layered consent; consent management and withdrawal in the portal; stories that describe experience, not outcome                                                                                                                       |

### 2.3 Travel facts for the "Plan your visit" content

Every fact on the public page must link to the official source and show a "last checked" date. Entry rules change.

| Topic                                                              | What the sources say                                                                                                                                                                                                                                                                                               | Source                                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| US citizens                                                        | No visa for tourist stays up to 180 days. Air arrivals get a digital FMM (FMMD) at all international airports.                                                                                                                                                                                                     | [US State Dept, Mexico](#s-state)                           |
| EU/Schengen and UK citizens                                        | Visa-exempt for up to 180 days. Secondary source only; **check against INM's official list** before publishing.                                                                                                                                                                                                    | [entry.com 2026 (secondary)](#s-entry)                      |
| UAE citizens                                                       | No visa for non-lucrative visits up to 180 days (2018 treaty). The passport must be valid for 6 months at entry. The immigration officer decides admission.                                                                                                                                                        | [Mexican Embassy in the UAE](#s-embamex-uae)                |
| Other Gulf nationalities (e.g. UAE residents with other passports) | Not researched. Link to the INM visa list per nationality. ❓ Team                                                                                                                                                                                                                                                 | —                                                           |
| Length of stay                                                     | The officer sets the number of days at entry, up to 180.                                                                                                                                                                                                                                                           | [State Dept](#s-state)                                      |
| Children travelling with one parent                                | Official consular guidance says foreign tourist minors with a parent need no special permit. The SAM form is for Mexican or resident minors leaving without parents. One news report conflicts. **Recommend a notarised consent letter from the absent parent and a check with the consulate.**                    | [Consulmex](#s-consulmex); [Embamex Austria](#s-embamex-at) |
| Medicines                                                          | Carry a prescription in Spanish or English naming the patient, medicine and dose, in quantities that match the stay. Ask COFEPRIS or the consulate about psychotropic and controlled medicines; some anti-seizure drugs may fall in these groups. Returning US travellers should check the DEA personal-use rules. | [Embamex Romania](#s-embamex-ro); [DEA](#s-dea)             |
| Cancún (Quintana Roo)                                              | The state tourist tax VISITAX applies to foreign visitors; pay online at visitax.gob.mx. Amounts differ between sources, so link to the official site rather than quoting a figure.                                                                                                                                | [TravelPulse](#s-visitax)                                   |
| Mérida (Yucatán)                                                   | No VISITAX equivalent found. State hotel tax only (rate unverified).                                                                                                                                                                                                                                               | [Search, unverified](#s-visitax)                            |
| Safety advisory                                                    | US advisory: Yucatán Level 1 ("exercise normal precautions"); Quintana Roo Level 2. Secondary reports; **link to the live advisory**.                                                                                                                                                                              | [Fox/TravelPulse reports](#s-advisory)                      |
| Before travel                                                      | Talk to the home clinician, plan for complications and costs, consider travel health insurance, and bring all records.                                                                                                                                                                                             | [CDC](#s-cdc)                                               |
| Accessibility of clinics, airports, hotels and transfers           | No public data. Neorgana must audit and publish it. ❓ Team                                                                                                                                                                                                                                                        | —                                                           |

---

## 3. Site map

This refines the [site plan](../site-plan.md). Routes marked **new** are not in the plan yet.

```
/                                   Home                                         P0
├── /protocol                       The four stages (overview)                   P0
│   ├── /protocol/assessment        Stage 1 · Neurological Assessment             P1  new
│   ├── /protocol/preparation       Stage 2 · Preparation & Cellular Integration  P1  new
│   ├── /protocol/readiness         Stage 3 · Regenerative Readiness              P1  new
│   ├── /protocol/administration    Stage 4 · Dezawa MuseCells® Administration    P1  new
│   └── /protocol/therapies         Integration therapies                         P1  new
├── /safety                         Safety & oversight                           P0
├── /chain-of-custody               Five documented steps                        P0
├── /authenticity                   Authentic cells and how to verify            P0
├── /questions-to-ask               ISSCR questions, answered for us             P0  new
├── /science                        Plain-language overview                      P1
│   └── /science/research           Research library + evidence summary          P1
├── /team                           Clinical team, credentials, cédulas          P0
├── /locations                      Index                                        P0
│   ├── /locations/merida           Mérida                                       P0
│   ├── /locations/cancun           Cancún hospital campus                       P0
│   ├── /locations/united-states    "Coming 2027", no detail                     P2
│   └── /locations/partners         Hope AMC Dubai, DCI Vienna                   P1
├── /costs                          Costs & what is included (no prices)         P1  new
├── /plan-your-visit                Overview                                     P1
│   ├── /plan-your-visit/travel     Entry rules, airports, medicines             P1
│   ├── /plan-your-visit/stay       Accommodation, accessibility                 P1
│   └── /plan-your-visit/going-home Handover, follow-up                          P1
├── /for-clinicians                 For your child's doctor                      P1  new
├── /articles                       Articles index                               P1  new
│   ├── /articles/what-to-expect
│   ├── /articles/chain-of-custody-explained
│   └── /articles/neuroplasticity-plain-language
├── /stories                        Family stories (consented, disclaimed)       P1
├── /share-your-story               Consent-first form                           P1
├── /faq                            Questions & answers                          P0
├── /glossary                       Plain-language terms                         P2
├── /consultation                   Book + optional consented upload             P0
├── /contact                        Topics                                       P0
├── /dubai                          Registration, contact details only           P1
├── /privacy-policy                 Integral privacy notice (LFPDPPP Art. 15)    P0
├── /terms-and-conditions                                                        P0
├── /medical-document-notice                                                     P0
├── /accessibility                  Accessibility statement                      P0  new
├── /consent-and-stories-policy     How we use stories, photos, consent          P0  new
└── /portal                         Patient portal (authenticated)               P1
    ├── /portal/appointments
    ├── /portal/documents
    ├── /portal/messages
    ├── /portal/checklist           Pre-arrival checklist
    ├── /portal/consents            View, download, withdraw
    └── /portal/handover            Going-home pack
```

The live per-clinic portals (`/portal/{dubai,vienna,mexico}`) and the shared `/book` portal are external today. The provider is undocumented (PRODUCT.md, open fact), so the routes above describe what is needed, not how it is hosted.

---

## 4. Feature backlog (public site)

Priority key:

- **P0:** needed for a credible, lawful launch.
- **P1:** needed for the full journey.
- **P2:** nice to have.

### 4.1 Cross-cutting systems

| Feature                          | Purpose                                                              | Priority | Content and data                                                                                                                                   | Acceptance criteria                                                                                                                                                                                                       |
| -------------------------------- | -------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Claims register**              | Keep every factual or proof claim substantiated and in one place     | P0       | `src/app/content/site.ts` gets a `claims` entry per claim: text, source, owner, evidence file, review date, and jurisdictions where it may be used | No page hard-codes a claim. Each claim has an evidence reference or renders as a marked placeholder. "400+ patients" and "5 locations" stay flagged until ❓ Team supplies evidence.                                      |
| **Outcome disclaimer component** | Brand integrity and the rules in §6                                  | P0       | The live disclaimer text, verbatim                                                                                                                 | It renders beside every story, quote, photo of a patient and research summary, in the same type size as the body copy ([DHA §9.6](#s-dha) asks for the same font size). It is never collapsed or hidden behind a tooltip. |
| **No-tracker policy**            | Keep "This site has no cookies" true and avoid pixel leaks           | P0       | A CSP that blocks third-party scripts; cookieless, first-party analytics or none                                                                   | A build check fails if a third-party script or pixel is added. The booking, upload and story pages carry no analytics at all. The footer notice matches reality.                                                          |
| **Accessible by default**        | WCAG 2.2 AA (PRODUCT.md) and EAA/ADA exposure                        | P0       | Design-system tokens and an axe CI check                                                                                                           | axe shows zero serious or critical issues. Keyboard and screen-reader pass on every form. Text reflows at 320 px. Focus is visible. Error messages are tied to fields.                                                    |
| **Language readiness**           | ESL readers, Arabic for Dubai, Spanish for Mexico (⚖️ RLGSMP Art. 7) | P1       | i18n keys and `lang` attributes; RTL-safe layout                                                                                                   | Copy is externalised and the layout survives `dir="rtl"`. A decision on Spanish and Arabic is recorded (❓ Team, ⚖️).                                                                                                     |
| **Licence display**              | RLGSMP Art. 19                                                       | P0       | Each clinician's issuing institution and cédula profesional number; the establishment's licence or permiso number once known                       | Every clinician card shows the issuing institution and cédula. The footer shows the permiso or aviso number once COFEPRIS issues it (⚖️).                                                                                 |
| **Last-checked dates**           | Travel and legal facts go stale                                      | P1       | `checkedAt` per fact                                                                                                                               | Travel facts show "Last checked <date>" and an official link. Facts older than 6 months are flagged in CI.                                                                                                                |

### 4.2 Pages

| Feature                                        | Purpose                                                                  | Priority                                    | Content needed                                                                                                                                                                                      | Data and forms                                                                                                                                                                                                                                      | Acceptance criteria                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Home**                                       | Orient a sceptical parent, then route them to explanation before booking | P0                                          | Value proposition without superlatives; the four stages; the custody summary; authorisation; team preview; "questions to ask any clinic" link; consultation CTA                                     | None                                                                                                                                                                                                                                                | Explanation comes before the booking CTA (Principle 3). No absolute claims (§6). The disclaimer sits beside any quote. LCP under 2.5 s on 4G.                                                                                                                                                                                                                                                    |
| **Protocol overview**                          | Show what happens at each stage                                          | P0                                          | The four stages from PRODUCT.md; who decides the route; that readiness can mean waiting                                                                                                             | `site.ts` stages                                                                                                                                                                                                                                    | Each stage says what happens and who decides. No outcome language. Links to the stage pages once they exist.                                                                                                                                                                                                                                                                                     |
| **Stage pages ×4 + therapies**                 | Answer "what happens to my child" in depth                               | P1                                          | Per stage: purpose, what the child experiences, who is present, how long (❓ Team), what can pause or stop progress. Per therapy: what it is and who qualifies.                                     | None                                                                                                                                                                                                                                                | Each page names the decision-maker. Durations are confirmed or marked placeholders. No efficacy claims for the integration therapies.                                                                                                                                                                                                                                                            |
| **Safety & oversight**                         | Answer the ISSCR safety and emergency questions                          | P0                                          | Emergency readiness, anaesthesiology, biologic handling, the escalation path to Cancún hospital, adverse-event reporting, who to call                                                               | None                                                                                                                                                                                                                                                | It answers every ISSCR safety question in §6.6. The emergency contact path is explicit.                                                                                                                                                                                                                                                                                                          |
| **Chain of custody**                           | Make the custody story inspectable                                       | P0                                          | The five steps; what document the family sees at each; a sample record (redacted, marked as a sample)                                                                                               | None                                                                                                                                                                                                                                                | Each step names its evidence document. The patient-confirmation step says what the parent checks.                                                                                                                                                                                                                                                                                                |
| **Authenticity: how to verify**                | The core argument (Principle 4)                                          | P0                                          | MCI authorisation and certificate (PDF link); how to check a provider's authorisation with MCI (❓ Team: does MCI offer public verification?); credit to Dr. Mari Dezawa, Tohoku University and MCI | None                                                                                                                                                                                                                                                | The certificate is downloadable and dated. The verification steps are actionable. It makes no claims about competitors by name. Comparative statements follow §6.                                                                                                                                                                                                                                |
| **Questions to ask any clinic** (new)          | Turn the ISSCR question list into a trust feature                        | P0                                          | Each ISSCR question ([§6.6](#66-isscr-patient-guidance)) with Neorgana's answer, or "we are confirming this"                                                                                        | None                                                                                                                                                                                                                                                | Every ISSCR question in the 2024 guide is listed with an answer or an honest gap. It links to the ISSCR guide. It says plainly that regulatory status differs by country and names the product's actual status (⚖️ / ❓ Team).                                                                                                                                                                   |
| **Science: plain language**                    | The "plain-language overview" content goal                               | P1                                          | What Muse cells are, what is known and unknown, the difference between safety studies and efficacy studies                                                                                          | None                                                                                                                                                                                                                                                | Reading level about grade 8 (check with a readability tool). Every scientific statement cites a paper. A "what we don't know yet" section is present.                                                                                                                                                                                                                                            |
| **Research library**                           | Let families and doctors read the primary sources                        | P1                                          | Papers with: population, design, size, endpoint, route, and what each does and does not show (see the SHIELD example in §7.3)                                                                       | Static list                                                                                                                                                                                                                                         | Each entry states design and population. No entry implies efficacy in a population it didn't study. External links to DOI or PubMed.                                                                                                                                                                                                                                                             |
| **Team**                                       | Named clinicians are evidence                                            | P0                                          | Names, roles, training, cédula numbers, photos with consent                                                                                                                                         | `site.ts` team                                                                                                                                                                                                                                      | The leadership-name contradiction is resolved or shown as one placeholder (❓ Team). Credentials are verifiable (cédula lookup link).                                                                                                                                                                                                                                                            |
| **Locations + detail pages**                   | Help a family choose a site                                              | P0 (Mérida, Cancún), P1 (partners), P2 (US) | Address, what each site handles (Cancún = medically complex), access, nearest airport, accessibility facts (❓ Team), photos                                                                        | Map link (no embedded third-party map that sets cookies)                                                                                                                                                                                            | Each detail page states which cases it suits. Accessibility facts are audited or marked unknown. The US page says "coming 2027" with no other claims. Partner pages state the partner's own regulator and that the partner runs its own clinic (⚖️).                                                                                                                                             |
| **Costs & what is included** (new)             | Answer the ISSCR cost questions without inventing prices                 | P1                                          | What a quote includes and excludes: assessment, therapies, administration, accommodation, transfers, emergency care, extra days; payment and refund terms; insurance reality                        | None                                                                                                                                                                                                                                                | No price figures unless Neorgana supplies them. It lists the ISSCR cost questions with answers. It states who pays if emergency care is needed. Refund and cancellation terms link to the T&Cs (⚖️).                                                                                                                                                                                             |
| **Plan your visit** (travel, stay, going home) | Cut logistics overload                                                   | P1                                          | §2.3 facts with official links; accommodation types; accessibility; the going-home process                                                                                                          | None                                                                                                                                                                                                                                                | Every rule links an official source with a last-checked date. Nothing is phrased as legal advice ("check with…").                                                                                                                                                                                                                                                                                |
| **For your child's doctor** (new)              | Bridge to the home neurologist                                           | P1                                          | Protocol summary for clinicians; the evidence summary; what the handover pack contains; how a doctor can contact the medical director; adverse-event contact                                        | None                                                                                                                                                                                                                                                | Written in clinical register. Honest about the evidence level. It offers a direct clinician-to-clinician contact route.                                                                                                                                                                                                                                                                          |
| **Articles ×3**                                | The live "Coming soon" items                                             | P1                                          | Outlines in §7                                                                                                                                                                                      | None                                                                                                                                                                                                                                                | Each passes the copy rules in §6.7 and is reviewed by a clinician before publishing.                                                                                                                                                                                                                                                                                                             |
| **Family stories**                             | Parent-to-parent trust, used carefully                                   | P1                                          | Consented stories focused on experience. Placeholders are clearly marked in source.                                                                                                                 | Consent records (portal)                                                                                                                                                                                                                            | Each story has a consent record ID in source, the disclaimer beside it, and no child names. It makes no claims of clinical change (§6.7). The ISSCR testimonial warning is acknowledged on the page.                                                                                                                                                                                             |
| **Share your story**                           | After-care engagement                                                    | P1                                          | Layered consent (§6.7)                                                                                                                                                                              | Form: name, relationship, country, story text, optional photo; separate consent ticks per use (site, social, Arabic/Spanish translation); a signature mechanism (⚖️)                                                                                | Nothing is published automatically. Each use has its own unticked consent. The photo upload is separate and optional. The form says how to withdraw. The child's name is never requested.                                                                                                                                                                                                        |
| **FAQ**                                        | Answer the recurring questions                                           | P0                                          | Grouped by journey stage (§2.2)                                                                                                                                                                     | None                                                                                                                                                                                                                                                | Each answer links its source page. Medical answers are signed off by a clinician.                                                                                                                                                                                                                                                                                                                |
| **Glossary**                                   | Plain language                                                           | P2                                          | Terms such as HIE, intranasal, chain of custody, cédula                                                                                                                                             | None                                                                                                                                                                                                                                                | Each term is linked from first use.                                                                                                                                                                                                                                                                                                                                                              |
| **Consultation booking + upload**              | The main conversion                                                      | P0                                          | What the consultation is, who leads it, how long, the response time, what to prepare                                                                                                                | Form: parent name, email, phone, country, child's age band (not date of birth), condition category (optional), preferred language and channel; optional upload restricted to the accepted record types; a separate explicit consent for health data | Health data sits behind its own unticked explicit consent with a short privacy notice and a link to the full notice ([LFPDPPP Art. 16 II](#s-lfpdppp)). Financial and insurance documents are blocked by file-type hints and copy. Uploads go only to the clinical store (§5.2). A confirmation screen states the 2-business-day promise. The form works without JavaScript or degrades clearly. |
| **Contact**                                    | Non-booking questions                                                    | P0                                          | Topics: candidacy, locations, preparation, Dubai                                                                                                                                                    | Form: name, email, topic, message; "don't include medical details" hint                                                                                                                                                                             | No health data requested. Topic routing works.                                                                                                                                                                                                                                                                                                                                                   |
| **Dubai registration**                         | Register interest                                                        | P1                                          | The open status contradiction (Hope AMC "available" versus "Opening December 2026") must be resolved                                                                                                | Form: name, email, phone, preferred language only; an explicit "no medical information" note                                                                                                                                                        | No free-text field that invites medical detail. The status copy is confirmed by ❓ Team. Promotion within the UAE follows DHA/MOHAP rules (§6.3).                                                                                                                                                                                                                                                |
| **Legal pages**                                | Lawful notices                                                           | P0                                          | Privacy (integral notice, ARCO, transfers), T&Cs, medical-document notice, accessibility statement, consent and stories policy                                                                      | None                                                                                                                                                                                                                                                | The privacy notice contains every item in LFPDPPP Art. 15 and the GDPR Art. 13 items for EU users. The ARCO process states 20 business days to respond and 15 more to act ([Art. 31](#s-lfpdppp)). The effective date is shown.                                                                                                                                                                  |

---

## 5. Portal features

The portal holds health data about children, so it sits under the strictest rules in §6. Its priority is P1 overall, because it depends on choosing the booking and records provider (open fact in PRODUCT.md).

### 5.1 Features

| Feature                   | Purpose                                                                                                | Priority | Data                                                                                                                                                                                                                                           | Acceptance criteria                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Account and identity**  | Secure access for the parent or guardian, and the authentication that can carry LFPDPPP Art. 8 consent | P1       | Parent identity, relationship to the child, MFA                                                                                                                                                                                                | MFA available. Guardian relationship recorded. Session timeout. No child account.                                                                              |
| **Appointments**          | Consultation and on-site schedule                                                                      | P1       | Date, time, time zone, format, consultant                                                                                                                                                                                                      | Times shown in the family's time zone and clinic time. Calendar file download without third-party embeds.                                                      |
| **Documents**             | Records in, documents out                                                                              | P1       | Typed uploads (assessment, imaging, EEG, therapy summary, genetics, prior treatment); outbound quote, consent forms, chain-of-custody record                                                                                                   | Allow-listed types. Virus scan. Per-document audit log. Visible to the clinical team only. The family can delete their uploads (subject to retention, ⚖️).     |
| **Messages**              | Replace email and WhatsApp for anything clinical                                                       | P1       | Threaded secure messages with the coordinator and clinicians                                                                                                                                                                                   | Notifications contain no health content ("You have a new message"). Response-time expectation shown. Urgent-care advice shown ("this is not for emergencies"). |
| **Pre-arrival checklist** | Turn §2.3 into tasks                                                                                   | P1       | Passport validity of 6 months (UAE guidance; general good practice), FMMD on arrival, VISITAX if flying into Cancún, medicines letter, records copied, travel insurance, absent-parent consent letter, accessibility needs, emergency contacts | Every item links its official source. Progress is saved. The coordinator can see completion.                                                                   |
| **Consents**              | Show, download and withdraw                                                                            | P1       | Each consent: purpose, date, signatory, version, channel                                                                                                                                                                                       | The family can withdraw story, photo or marketing consent in one step. Withdrawal is logged and acted on (LFPDPPP Art. 7 revocation).                          |
| **Handover pack**         | Continuity of care at home                                                                             | P1       | Protocol summary, what was administered (route, date), chain-of-custody record, clinician contacts, what to watch for, follow-up plan; translation status                                                                                      | Downloadable PDF. A shareable link with expiry for the home doctor, created only by the parent. Clinically reviewed before release.                            |
| **Follow-up**             | Long-term relationship                                                                                 | P2       | Follow-up dates, questionnaires (❓ Team)                                                                                                                                                                                                      | Reminders by email with no health content.                                                                                                                     |
| **Report a concern**      | Adverse-event and complaint route                                                                      | P1       | Free text and contact                                                                                                                                                                                                                          | Routed to the medical director. Acknowledgement time stated. Also reachable without logging in.                                                                |

### 5.2 Where health data may live

| Rule                                                                                                                                                                                                                                                                                                                                                                    | Basis                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Health records live only in a dedicated clinical store, encrypted at rest and in transit, with role-based access for the clinical team. They never go to the marketing CRM, email inboxes or chat apps.                                                                                                                                                                 | [LFPDPPP Art. 8, 18, 20](#s-lfpdppp); [GDPR Art. 9, 25](#s-gdpr)              |
| The Cloudflare Worker that renders the site must not persist uploads. It should stream them to the clinical store or pass a signed upload URL. No upload bytes in logs.                                                                                                                                                                                                 | Data minimisation ([GDPR Art. 25(2)](#s-gdpr); [LFPDPPP Art. 12](#s-lfpdppp)) |
| Hosting region: decide with counsel. The LFPDPPP allows transfers for medical care without consent ([Art. 36 II](#s-lfpdppp)), and the privacy notice must state the transfers ([Art. 15](#s-lfpdppp)). For EU families, Mexico has no adequacy decision ([EDPB](#s-edpb)). Whether direct collection from EU parents counts as a "transfer" needing SCCs is ⚖️ Lawyer. | —                                                                             |
| Retention: Mexican clinical records are kept for at least 5 years ([NOM-004 via IMSS, secondary](#s-nom004)). Booking uploads from families who never become patients should be deleted on a short, published schedule ([LFPDPPP Art. 10, 12](#s-lfpdppp)). ⚖️ Lawyer to set both periods.                                                                              | —                                                                             |
| An EU representative may be required ([GDPR Art. 27](#s-gdpr)); its exemption does not cover large-scale processing of health data. ⚖️ Lawyer                                                                                                                                                                                                                           | —                                                                             |
| Partner clinics (Dubai, Vienna) are separate controllers under their own laws. Data passed to them must be listed in the privacy notice as a transfer. ⚖️ Lawyer                                                                                                                                                                                                        | [LFPDPPP Art. 36](#s-lfpdppp)                                                 |
| A security breach that significantly affects the family is reported to them "de forma inmediata".                                                                                                                                                                                                                                                                       | [LFPDPPP Art. 19](#s-lfpdppp)                                                 |

---

## 6. Compliance

None of this is legal advice. Items marked ⚖️ need counsel in the relevant country.

### 6.1 Mexico: health advertising (COFEPRIS, RLGSMP)

Source: the [Reglamento de la Ley General de Salud en Materia de Publicidad](#s-rlgsmp). The text on salud.gob.mx is the 2000 decree with no amendments shown; ⚖️ confirm the current consolidated text.

| Rule                                                                                                                      | Article       | What it means for the site                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Must not attribute preventive, therapeutic or rehabilitative qualities a product or service does not have                 | 6 fr. I       | No "repairs", "regenerates the brain", "restores function" or similar claims                                                             |
| Must be educational and truthful, and in clear Spanish                                                                    | 7             | ⚖️ Does an English site aimed at foreigners, run by a Mexican establishment, need Spanish? Plan a Spanish version.                       |
| Exaggeration, omitted risks and misleading content make advertising "non-verifiable"                                      | 9             | Every benefit statement sits next to its risks and limits                                                                                |
| The advertiser must prove claims on request with technical and scientific information                                     | 11            | Claims register (§4.1); evidence files for "400+ patients" etc.                                                                          |
| Service ads inform about the type, characteristics, purpose and access terms                                              | 16            | Fits our explanatory pages                                                                                                               |
| Authorisation refused for treatments whose efficacy is not scientifically proven, or without adequate staff and resources | 18 fr. II–III | ⚖️ **High risk.** Copy must not present the protocol as a proven treatment. Counsel to advise how the services can be advertised at all. |
| Professionals must state their issuing institution and cédula profesional in advertising                                  | 19            | Licence display on the team page and in bylines                                                                                          |
| Advertising of health services by an establishment needs a **permiso** (individual practitioners are excepted)            | 79 fr. I      | ⚖️ Does the website count as advertising needing a permiso? Display the number once granted.                                             |
| Permit applications must include documentation supporting the claims                                                      | 80 fr. VI     | Same evidence files as the claims register                                                                                               |
| Testimonials that may confuse or are unsupported are barred for medicines                                                 | 44 fr. VI     | Not directly about services, but follow it by analogy (§6.7)                                                                             |
| Fines of 1,000–4,000× the daily minimum wage for breaches of Arts. 7, 8, 18 and others                                    | 111           | —                                                                                                                                        |

**Cell therapy regulation.** The 2013 reform of the Ley General de Salud (Arts. 314 ff.) brought regenerative-medicine establishments using stem cells into COFEPRIS licensing. The Academia Nacional de Medicina says the law is vague on clinical use, and that a COFEPRIS licence does not guarantee safety or efficacy ([ANM](#s-anm); [Diputados 2013](#s-lgs2013)). A consultancy reports a newer reform that voids earlier authorisations; I could not verify it in the DOF ([secondary](#s-samano)). ⚖️ Lawyer, ❓ Team: what exactly does Neorgana's COFEPRIS authorisation cover? The site may state only what the licence says.

### 6.2 Mexico: data protection (LFPDPPP 2025)

The current law was published in the DOF on 20 March 2025, last amended 14 November 2025. The regulator is now the Secretaría Anticorrupción y Buen Gobierno ([LFPDPPP Art. 2 XV](#s-lfpdppp)).

| Rule                                                                                                                                                                                               | Article |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| Health and genetic data are **sensitive**                                                                                                                                                          | 2 VI    |
| Consent may be express or tacit. Tacit consent is the default unless a law requires express consent. Financial data needs express consent. Consent can be revoked at any time.                     | 7       |
| **Sensitive data needs express, written consent by autograph signature, electronic signature, or an authentication mechanism.** No sensitive-data database without a legitimate, specific purpose. | 8       |
| Consent exceptions include medical care when the person _cannot_ consent, by someone bound to professional secrecy                                                                                 | 9 VI    |
| Delete data once no longer needed, after blocking and the retention period                                                                                                                         | 10      |
| Re-consent for any new purpose                                                                                                                                                                     | 11      |
| Process only what is necessary. Keep sensitive data for the minimum period.                                                                                                                        | 12      |
| Privacy notice contents: identity, data (marking the sensitive ones), purposes, limits, ARCO, changes                                                                                              | 15      |
| Online collection: show a **simplified** notice (items I–IV) at the point of collection, with a link to the integral notice                                                                        | 16 II   |
| Security measures proportionate to sensitivity                                                                                                                                                     | 18      |
| Tell the family "de forma inmediata" about breaches that significantly affect them                                                                                                                 | 19      |
| Staff confidentiality                                                                                                                                                                              | 20      |
| ARCO by the person or their legal representative                                                                                                                                                   | 21, 27  |
| Respond to an ARCO request within 20 business days, then act within 15                                                                                                                             | 31      |
| Transfers without consent include those needed for diagnosis, health care or treatment                                                                                                             | 36 II   |

⚖️ **Lawyer.** Minors: the law lets a legal representative exercise rights (Art. 21), but I found no specific rule on children's data in it. Parents act as legal representatives under civil law; confirm how this works for foreign parents.

### 6.3 United Arab Emirates

Source: the DHA _Standards for Medical Advertisement Content on Social Media_ v1.1, effective 3 October 2022, next revision August 2027 ([DHA ST-21](#s-dha)). The standard applies to DHA-licensed facilities and professionals (§3–4) and defines social media to include websites. Neorgana is not DHA-licensed. Hope AMC is the DHA-regulated party, so any joint or Dubai-targeted promotion should meet these rules. ⚖️ Lawyer: do MOHAP rules apply to a foreign provider advertising to UAE residents?

| Rule                                                                                                                                                                                                                                            | Section   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| The facility's official account shows its **MOHAP medical advertisement licence number**                                                                                                                                                        | 5.2       |
| The medical director approves any content naming the facility or its location                                                                                                                                                                   | 5.3–5.4   |
| Documented consent from anyone featured, limited to the subject and the period consented                                                                                                                                                        | 6.10      |
| **Banned absolute words:** "unique, one of a kind, the best, exclusive, safest, the only, incomparable, unprecedented, best product, magic, miraculous, assured success… has no side effects… 100%… pioneer and immediate results"              | 6.11      |
| **Verifiable parental consent for any personal or health information of a child under 18**                                                                                                                                                      | 8.1.12(a) |
| Written consent for any pictures, images, videos or statements                                                                                                                                                                                  | 9.1       |
| Before-and-after images must show the same person, be unedited, and carry "there is no guarantee that the result will be the same…" plus the risks, in the same font size                                                                       | 9.6       |
| Prohibited: treatments that guarantee full recovery; patient-identifiable details; unrealistic or absolute effectiveness claims; testimonials without written consent; comparisons unless backed by peer-reviewed evidence; fear-inducing words | App. 2    |

The UAE federal data-protection law (PDPL) was not researched for this page. ⚖️ Lawyer, if the Dubai form collects data in the UAE.

### 6.4 EU and UK

**Advertising (UK ASA and CAP).** CAP rule 12.1: "Objective claims must be backed by evidence, if relevant consisting of trials conducted on people." Rule 12.2 bars discouraging essential treatment. Rule 12.3 says marketing should encourage independent medical advice before significant treatment ([CAP §12](#s-cap12)). On 23 September 2026 the ASA upheld three complaints about stem-cell treatment for autism in children ([Swiss Medica](#s-asa-swiss), [You Clinic Turkey](#s-asa-esthe), [Rumi Pulse](#s-asa-rumi)):

- "up to 80%" and "94% success rate" claims were unsubstantiated;
- an internal report "would not be designed to the same quality as a clinical trial";
- a "transformation" graphic implied efficacy;
- a "not a guaranteed cure" disclaimer next to parent testimonials did not change the overall impression.

**What the rulings mean for us:** no percentages, no before-and-after framing, no change-in-symptoms stories. Recommend seeing your own doctor (CAP 12.3) on the booking page.

**EU advertising.** National rules on medical advertising differ by member state (e.g. Austria, relevant to DCI Vienna). Not researched. ⚖️ Lawyer, if the site targets EU countries in their language.

**GDPR and UK GDPR** ([GDPR](#s-gdpr); [ICO](#s-ico)):

| Rule                                                                                                                                                                         | Article                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Applies to a non-EU controller offering services to people in the EU                                                                                                         | 3(2)(a)                      |
| "Data concerning health" includes data from health-care provision                                                                                                            | 4(15)                        |
| Health data is prohibited unless e.g. **explicit consent** for specified purposes, or health care by a professional under secrecy                                            | 9(1), 9(2)(a), 9(2)(h), 9(3) |
| Child's own consent for information-society services: age 16 (states may lower it to 13). Not our case: parents are the users, acting for the child.                         | 8(1)                         |
| Data protection by design and by default: only data necessary for each purpose                                                                                               | 25                           |
| EU representative required, except for occasional processing that does not include large-scale special-category data                                                         | 27                           |
| UK: special-category data about children needs both an Art. 6 basis and an Art. 9 condition, plus reasonable checks that the person consenting holds parental responsibility | [ICO](#s-ico)                |
| Transfers: Mexico has no adequacy decision; SCCs are the usual route                                                                                                         | [EDPB](#s-edpb)              |

**Accessibility: European Accessibility Act** ([Directive 2019/882](#s-eaa)). It applies from 28 June 2025 to "e-commerce services" provided to consumers. Those are services at a distance through websites "with a view to concluding a consumer contract" (Art. 2(2)(f), 3(30)). Microenterprises (fewer than 10 staff, turnover or balance sheet up to €2 million) are exempt for services (Art. 3(23), 4(5)). ⚖️ Does a free consultation booking or a paid treatment quote count as an e-commerce service? Either way, WCAG 2.2 AA is our floor.

### 6.5 United States

| Topic                         | Finding                                                                                                                                                                                                                                                                                              | Implication                                                                                                                                                                                                |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **FTC health claims**         | Health claims need competent and reliable scientific evidence, generally randomised controlled human trials. Testimonials cannot make claims the advertiser couldn't substantiate. Atypical results "cannot be cured by disclaimers". Words like "promising" or "preliminary" are read as positives. | [FTC HPCG](#s-ftc-hpcg). Do not call the evidence "promising". Say what was studied and what wasn't.                                                                                                       |
| **FDA position**              | The FDA warns that unapproved stem-cell products have caused blindness, tumours and infections. The only FDA-approved stem-cell products are cord-blood-derived blood-forming cells. Clinics cannot avoid oversight by claiming exemption.                                                           | [FDA consumer info](#s-fda-info); [FDA alert](#s-fda-alert). Never imply FDA approval. ⚖️ The 2027 US clinic will fall under FDA rules for cell products; counsel must review before any US-location copy. |
| **HIPAA**                     | A provider is a covered entity only if it sends HIPAA standard transactions (e.g. claims) electronically. A Mexican clinic taking private payment is probably not covered.                                                                                                                           | [HHS covered entities](#s-hhs); [CMS chart](#s-cms). ⚖️ Confirm, and revisit for the US clinic. Don't write "HIPAA-compliant" unless it is true.                                                           |
| **Trackers and health data**  | The FTC and HHS have warned that tracking pixels disclosing health information may break the FTC Act, the Health Breach Notification Rule and HIPAA. GoodRx was the first HBNR enforcement case.                                                                                                     | [FTC/OCR letter](#s-ftc-ocr); [FTC GoodRx](#s-ftc-goodrx). The no-tracker policy (§4.1).                                                                                                                   |
| **State health-privacy laws** | Washington's My Health My Data Act covers Washington residents' consumer health data, has no size threshold, and requires a consumer-health-data privacy policy linked from the homepage. Its reach to out-of-state entities is debated.                                                             | [WA AG](#s-wa); [IAPP](#s-iapp). ⚖️ Add a consumer-health-data policy link if counsel says it applies.                                                                                                     |
| **ADA**                       | DOJ's 2024 Title II rule sets WCAG 2.1 AA for public entities. Title III, which covers private businesses, has no web rule; courts may treat Title II as persuasive.                                                                                                                                 | [ADA.gov](#s-ada). WCAG 2.2 AA covers this.                                                                                                                                                                |

### 6.6 ISSCR patient guidance

The _ISSCR Guide to Stem Cell Treatments_ (February 2024) is the standard a sceptical parent or neurologist will use ([ISSCR](#s-isscr)). We should answer it openly.

**Warning signs the guide lists (§4.b), with how the rebuild must respond:**

| ISSCR warning sign                                                           | Rebuild response                                                                                            |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Claims based on patient testimonials                                         | Stories are about experience, never outcome. Acknowledge the ISSCR point on the stories page.               |
| Multiple diseases treated with the same cells                                | Be precise about which conditions are considered. Clinicians decide candidacy. ❓ Team: the condition list. |
| Source or method not documented; the protocol should be available on request | Chain-of-custody page; offer the protocol to the family and their doctor                                    |
| Claims of no risk                                                            | A risks section on the safety and stage pages                                                               |
| High or hidden costs                                                         | The costs page (§4.2)                                                                                       |
| Claims that regulatory approval isn't needed                                 | State the actual regulatory status (⚖️ / ❓ Team)                                                           |

**Questions the guide tells families to ask (§4.c).** Each needs a public answer on `/questions-to-ask`:

- **The treatment:**
  - Is it routine for this condition?
  - What are the alternatives?
  - Could it affect eligibility for clinical trials?
  - What benefits might we see, how are they measured, and over what time?
  - What other care is needed, and how does it fit the long-term plan?
  - How is it done?
  - Where do the cells come from, and how are they identified, isolated and grown?
  - Are they differentiated?
  - How are they delivered?
  - If they are not the child's own, how is rejection prevented?
- **Evidence and oversight:**
  - What is the current evidence?
  - Has the clinic run its own studies?
  - Is there independent oversight, and can you name independent experts?
  - Is the clinic and the cell-processing facility accredited?
  - Is there approval from EMA, FDA, PMDA or TGA for this condition?
- **Safety and emergencies:**
  - What are the immediate and long-term risks?
  - What happens if there is an adverse reaction, and who is the emergency contact?
  - Can the clinic handle a serious allergic reaction?
  - What follow-up is needed, and for how long?
  - Who is the doctor in charge, and what is their training?
- **Cost:**
  - What is included, and what are the other costs?
  - What does emergency care cost, and who pays?
  - Who pays for long-term disability from a complication?
  - Who pays legal fees?
  - What will insurance cover, and can we get pre-approval?

The guide also says families should get a written consent form that stresses the treatment is unproven and lists its specific risks. The form is signed by the patient or legal representative and a copy is given to them. Families should be encouraged to get a second opinion.

### 6.7 Consolidated rules for copy and forms

These are the build rules. Each cites where it comes from.

**Copy**

1. **No outcome claims.** No promises, percentages, success rates, "improvement in X% of children", recovery, cure, "stop progression", or before-and-after framing. ([RLGSMP 6, 9](#s-rlgsmp); [CAP 12.1, 3.7](#s-cap12); [ASA rulings](#s-asa-swiss); [DHA App. 2](#s-dha); [FTC](#s-ftc-hpcg))
2. **No absolute or superlative words:** unique, the only, best, safest, exclusive, pioneer, unprecedented, miraculous, guaranteed, 100%, no side effects. Review the taglines "at a Higher Standard" and "Higher Standard of Oversight" with counsel. They are comparative, so state what the oversight consists of rather than ranking it. ([DHA §6.11](#s-dha); [RLGSMP 9](#s-rlgsmp)) ⚖️
3. **No comparison with other clinics, named or implied,** unless it is factual and backed by evidence. The authenticity argument is framed as "how to check any provider, including us". ([DHA App. 2 #9](#s-dha))
4. **Describe research by design and population every time.** For example: "a safety study in nine newborns with HIE; it was not designed to show benefit". Never use "promising" as a positive. ([FTC](#s-ftc-hpcg); [Sato 2024](#s-shield))
5. **Every proof claim is in the claims register with evidence.** Unsubstantiated claims render as placeholders. ([RLGSMP 11, 80](#s-rlgsmp); [CAP 3.7](#s-cap12))
6. **State regulatory status accurately.** Never imply FDA or EMA approval. Say what COFEPRIS has authorised and nothing more. ([FDA](#s-fda-info); [ISSCR](#s-isscr)) ⚖️ ❓
7. **Encourage independent medical advice.** The booking page invites families to discuss the programme with their own doctor and links "For your child's doctor". Never discourage existing therapies. ([CAP 12.2, 12.3](#s-cap12); [CDC](#s-cdc))
8. **Show clinicians' issuing institution and cédula.** ([RLGSMP 19](#s-rlgsmp))
9. **The outcome disclaimer sits beside every story, quote, patient image and research summary,** at body size, and is never the only safeguard. ([DHA §9.6](#s-dha); [ASA Swiss Medica](#s-asa-swiss))
10. **Stories describe the family's experience** (communication, care, logistics, feeling heard), not clinical change. Placeholder stories are marked in source and never presented as real. (PRODUCT.md; [ISSCR](#s-isscr); [FTC](#s-ftc-hpcg))
11. **No children's names or identifying details, and no photos of children** without separate written consent per use, from a verified parent or guardian, revocable at any time. ([DHA §8.1.12, §9.1](#s-dha); [ICO](#s-ico); [LFPDPPP 7, 8](#s-lfpdppp))
12. **No fear-based copy** about the condition or the cost of waiting. ([DHA App. 2 #10](#s-dha); [ISSCR "not rushed"](#s-isscr))
13. **Travel and legal facts** link to an official source and show a last-checked date. Never phrase them as legal advice.

**Forms and data**

14. **Separate, unticked consents per purpose:** booking contact; health-record review; story publication; photo use; marketing (if any). ([LFPDPPP 8, 11](#s-lfpdppp); [GDPR 9(2)(a)](#s-gdpr))
15. **Health-data consent is explicit and authenticated.** For Mexico, consent to sensitive data must be "por escrito" through a signature or an authentication mechanism. Candidate implementation: the logged-in or verified-email parent types their full name and confirms, and the system stores a timestamped, versioned record. ⚖️ Lawyer to approve the mechanism. ([LFPDPPP 8](#s-lfpdppp))
16. **Simplified privacy notice at each form** (who we are, what data, which is sensitive, purposes, how to limit), linked to the full notice. ([LFPDPPP 16 II](#s-lfpdppp))
17. **Minimise.** Booking asks for the child's age band, not date of birth, and an optional condition category. Contact and Dubai forms ask for no health data and say so. Free-text fields include a "please don't include medical details" hint. ([LFPDPPP 12](#s-lfpdppp); [GDPR 25](#s-gdpr))
18. **Upload is optional, typed and allow-listed.** It refuses financial and insurance documents and states who will see the files. (PRODUCT.md; [LFPDPPP 7](#s-lfpdppp) on financial data)
19. **Health data never leaves the clinical store:** no email copies, no CRM, no chat apps, no analytics. (§5.2)
20. **No third-party trackers.** Keep "no cookies" true. ([FTC/OCR](#s-ftc-ocr))
21. **Withdrawal and ARCO in one step:** a portal button plus an email route, answered within 20 business days. ([LFPDPPP 7, 31](#s-lfpdppp))
22. **Record who consented and their authority.** A guardian confirms parental responsibility; the record keeps the version, timestamp and channel. ([ICO](#s-ico); [DHA §8.1.12](#s-dha))
23. **Accessible forms:** labels, error association, no CAPTCHA without an accessible alternative, and a time-out warning. (WCAG 2.2 AA; [EAA](#s-eaa); [ADA](#s-ada))

---

## 7. Content gaps and article outlines

### 7.1 Gaps in the live site

From PRODUCT.md (live crawl 2026-12-06) compared with the journey above:

| Gap                                                                          | Journey stage | Fix                                                  |
| ---------------------------------------------------------------------------- | ------------- | ---------------------------------------------------- |
| No answers to the ISSCR questions                                            | 2             | `/questions-to-ask`                                  |
| Nothing for the home neurologist                                             | 2, 10         | `/for-clinicians` and the handover pack              |
| No costs or inclusions information                                           | 6             | `/costs`, with no invented prices                    |
| No travel, visa, medicines or accessibility guidance                         | 7             | `/plan-your-visit`                                   |
| Nothing on what happens after going home                                     | 10–11         | Going-home page and portal handover                  |
| No candidacy explainer (which conditions, who decides, what "not yet" means) | 3             | FAQ section and a candidacy block on `/consultation` |
| No evidence summary saying what studies do and don't show                    | 2             | Research library entries (§7.3 example)              |
| No risks section                                                             | 2, 9          | Safety and stage pages                               |
| Proof stats without visible evidence; "5 locations" contradicts the list     | 1–2           | Claims register; ❓ Team                             |
| Dubai status contradiction                                                   | 1, 7          | ❓ Team                                              |
| No accessibility statement; translation undecided                            | All           | `/accessibility`; language decision                  |
| Three articles marked "Coming soon"                                          | 2, 8–10       | Outlines below                                       |

### 7.2 Article outlines

Placeholders in `[brackets]` are facts only the clinical team can supply. Nothing here is a medical claim; each article needs clinical sign-off before publishing.

#### A. What to Expect Before, During, and After Treatment

_Purpose:_ journey stages 4–11 in one read. _Reader:_ a parent who has booked or is about to.

1. **Who this is for, and the one promise we make.** Every child's course is different, and clinicians decide each step. The outcome disclaimer goes here.
2. **Before you travel.**
   - The consultation: 1 hour, video or phone, complimentary, no obligation (PRODUCT.md).
   - Records we may ask for (the accepted list), and what not to send.
   - Talking to your child's own doctor: link to `/for-clinicians` ([CDC](#s-cdc)).
   - Your written quote and what it covers: link to `/costs`.
   - The pre-arrival checklist: entry rules by passport, medicines letter, travel insurance, consent letter if one parent travels (§2.3).
3. **Arriving.** Who meets you `[team]`; where you stay `[team]`; your coordinator and emergency number.
4. **Stage 1: Neurological Assessment.** What the paediatric intake involves `[team: tests, duration]`. Re-evaluation decides which integration therapies apply.
5. **Stages 2–3: Preparation and Readiness.**
   - What a typical day looks like `[team]`.
   - The therapies, each described plainly with no efficacy claims.
   - Why readiness can mean waiting, and what happens if your child isn't ready.
6. **Stage 4: Administration.**
   - Intranasal, intravenous or both, decided per child.
   - Who is present (including anaesthesiology).
   - The chain-of-custody confirmation you take part in.
   - Monitoring afterwards `[team]`.
7. **Risks and what we do if something goes wrong.** Known risks `[clinical team to list]`; emergency readiness; when a child is moved to the Cancún hospital campus.
8. **Going home.** Your handover pack; what to watch for `[team]`; who to call; follow-up schedule `[team]`.
9. **After treatment.** Continuing therapy at home, staying in touch, and sharing your story if you wish (consent-first).
10. **Questions to ask us.** Link to `/questions-to-ask`.

#### B. Chain of Custody: How We Track Every Cell from Lab to Clinic

_Purpose:_ make the custody claim inspectable. _Reader:_ a sceptical parent and their doctor.

1. **Why custody matters.** "The word 'Muse' on its own carries no guarantee." Explain the difference between a name and a documented product. Credit Dr. Mari Dezawa, Tohoku University and MCI as IP owner.
2. **Who is involved:** MCI as the authorising IP owner; the laboratory `[team: name, accreditation, and whether this is the COFEPRIS-authorised external lab the adult site mentions]`; the courier `[team]`; the clinic.
3. **The five steps, each with the record it produces:**
   1. **Lab verification:** what is verified `[team: identity, count, viability, sterility?]` and the document issued.
   2. **Transport monitoring:** what is monitored `[team: temperature, time]` and what happens if it goes out of range.
   3. **Clinic receipt:** who checks it, against what, and how it is recorded.
   4. **Patient confirmation:** what the parent sees and confirms before anything is administered. Show a mock record, labelled as a sample.
   5. **Administration under oversight:** who administers it, by which route, and how it is documented.
4. **What you can ask to see,** and what goes into your handover pack.
5. **How to check any provider:** questions drawn from the ISSCR list on cell source and processing ([ISSCR](#s-isscr)).
6. **What chain of custody does not tell you.** It shows identity and handling; it does not show that a treatment works. That honesty is part of the brand voice.

#### C. Dezawa MuseCells® and Neuroplasticity: A Plain-Language Overview

_Purpose:_ the "plain-language overview" content goal. _Reader:_ a parent with no science background, possibly reading in a second language. Target reading level about grade 8.

1. **Two ideas in one sentence each:** what a Muse cell is, and what neuroplasticity means. Credit Dezawa, Tohoku University and the 2010 PNAS paper `[team: confirm exact citation]`.
2. **Where Muse cells come from and how they differ from other "stem cells".** Describe only what the cited literature says `[clinical/science reviewer]`. Explain why authenticity matters.
3. **What neuroplasticity is.** The brain's capacity to change with experience. Why therapy matters, and why the integration therapies are part of the protocol (stating why the team includes them, not claiming they work) `[team]`.
4. **What research has shown so far, honestly:**
   - Animal studies versus human studies.
   - Safety studies versus efficacy studies.
   - The SHIELD study as the worked example: 9 newborns with HIE, one IV dose, single centre, no control group, a safety endpoint, authors say a randomised trial is needed ([Sato 2024](#s-shield)).
   - Adult trials listed on the adult site (AMI, stroke, ALS, epidermolysis bullosa), each described by design and population `[science reviewer]`.
5. **What we don't know yet,** including for older children, cerebral palsy, autism and intranasal delivery `[clinical team to confirm the wording]`.
6. **How to read a study yourself.** A short checklist: who was studied, how many, was there a comparison group, what was measured.
7. **Further reading:** the research library; the ISSCR guide; MCI's research hub.

### 7.3 Example research-library entry (the format to use)

> **SHIELD trial (2024).** Sato Y, et al. _Stem Cells Translational Medicine_, 13(11):1053–1066. doi:10.1093/stcltm/szae071.
>
> - **Who:** 9 newborns with moderate-to-severe hypoxic-ischaemic encephalopathy, all receiving therapeutic hypothermia.
> - **Design:** single-centre, open-label, dose-escalation, no control group.
> - **What was given:** one intravenous dose of CL2020 (a clinical-grade Muse cell product) at 5–14 days old, at 1.5×10⁶ or 1.5×10⁷ cells.
> - **What was measured:** any adverse event within 12 weeks.
> - **What it found:** no significant changes in vital signs. One mild, self-resolving liver-enzyme rise possibly related to the cells. All 9 survived, and 6 of 9 (67%) had normal developmental quotients at follow-up.
> - **What it does not show:** that the cells caused the developmental results (there was no comparison group), or anything about older children, cerebral palsy, autism or intranasal delivery. The authors say a randomised controlled study "is warranted to verify these preliminary findings".
>
> _Source:_ [Sato et al. 2024, abstract via Europe PMC](#s-shield).

---

## 8. Open questions for the team

1. **Proof claims.** What is the evidence for "400+ patients treated" (paediatric only, or both sites)? Which five locations make up "available in 5 locations"?
2. **Regulatory status.** What do Neorgana's COFEPRIS licence and any advertising permiso cover, and what are their numbers? Is the cell product authorised in Mexico, and under which category? ⚖️
3. **Spanish and Arabic.** Will the site ship in Spanish (RLGSMP Art. 7) and Arabic (Dubai)? ⚖️
4. **Dubai status.** Is Hope AMC offering the paediatric programme now, or from December 2026?
5. **Leadership names.** Are Dr. J. Omar Novelo-Baeza and Dr José Omar Novelo the same person? What is the medical director's cédula number?
6. **Conditions.** Which conditions does the programme accept for candidacy review, and with what age limits?
7. **Durations and logistics.** How long is each stage? What is the typical total stay? Is accommodation arranged, and are transfers provided?
8. **Costs.** What does a quote include and exclude? What are the payment, refund and cancellation terms? Who pays for emergency care?
9. **Chain of custody.** Which laboratory and courier are used? What is checked at each step? Can families see a sample record?
10. **MCI verification.** Can a family verify a provider's authorisation directly with MCI?
11. **Risks.** What risks does the clinical team list for each route of administration?
12. **Follow-up.** What follow-up is offered, for how long, and how are adverse events reported and recorded?
13. **Stories.** Which live testimonials are real, and do written consents exist for each? Can they be reframed around experience rather than outcome?
14. **Channels.** Do families use WhatsApp with coordinators? If so, what is the policy for clinical content in it?
15. **Accessibility.** Are the Mérida and Cancún sites wheelchair accessible? Are there accessible rooms, transfers and toilets?
16. **Booking and records provider.** Where does uploaded data live today, in which country, and who processes it?
17. **Partners.** What data passes to Hope AMC and DCI Clinic, and under what agreement?
18. **US 2027.** Will US-location copy wait for FDA-related legal review? ⚖️

**For counsel (⚖️):**

- RLGSMP permiso, Spanish-language duty and Art. 18 exposure.
- The LFPDPPP Art. 8 consent mechanism.
- Whether the GDPR applies, the need for an Art. 27 representative, and transfer mechanics.
- MOHAP and DHA applicability, and the UAE PDPL.
- EAA scope.
- HIPAA status and Washington MHMDA.
- Retention periods.
- Minors' consent for foreign parents.
- Comparative taglines.

---

## 9. Sources

All sources were accessed on **2026-12-06**. "Secondary" marks a non-official summary, used only where no primary source was found.

**Journey and evidence**

- <a id="s-sharpe"></a>Sharpe K, Di Pietro N, Jacob KJ, Illes J. "A Dichotomy of Information-Seeking and Information-Trusting: Stem Cell Interventions and Children with Neurodevelopmental Disorders." _Stem Cell Rev Rep_ 2016. https://doi.org/10.1007/s12015-016-9667-3 (abstract via https://europepmc.org/article/MED/27286955)
- <a id="s-novak"></a>Novak I, Walker K, Hunt RW, Wallace EM, Fahey M, Badawi N. "Concise Review: Stem Cell Interventions for People With Cerebral Palsy: Systematic Review With Meta-Analysis." _Stem Cells Transl Med_ 2016. https://doi.org/10.5966/sctm.2015-0372 (also https://academic.oup.com/stcltm/article/5/8/1014/6397601)
- <a id="s-pursuit"></a>University of Melbourne, Pursuit. "A trade in desperation: The rise of stem cell tourism." https://pursuit.unimelb.edu.au/articles/a-trade-in-desperation-the-rise-of-stem-cell-tourism
- <a id="s-transmitter"></a>The Transmitter (Spectrum). "False hope: the autism stem cell underground" (2019). https://www.thetransmitter.org/spectrum/false-hope-autism-stem-cell-underground/
- <a id="s-snyder2018"></a>Snyder J, Turner L, Crooks VA. "Crowdfunding for Unproven Stem Cell-Based Interventions." _JAMA_ 2018. https://doi.org/10.1001/jama.2018.3057
- <a id="s-snyder2021"></a>Snyder J, Turner L. "Crowdfunding, stem cell interventions and autism spectrum disorder." _Cytotherapy_ 2021. https://doi.org/10.1016/j.jcyt.2020.09.002
- <a id="s-julian"></a>Julian K, et al. "Complications from 'Stem Cell Tourism' in Neurology." _Ann Neurol_ 2020. https://pubmed.ncbi.nlm.nih.gov/32632977/
- <a id="s-mdedge"></a>MDedge. "Neurologists grappling with patients who embrace stem cell tourism." https://mdedge.com/content/neurologists-grappling-patients-who-embrace-stem-cell-tourism
- <a id="s-snyder2013"></a>Snyder J, Crooks VA, Johnston R, Dharamsi S. "'Do your homework…and then hope for the best'." _BMC Med Ethics_ 2013. https://doi.org/10.1186/1472-6939-14-37
- <a id="s-crooks2011"></a>Crooks VA, Snyder J. "Medical tourism: what Canadian family physicians need to know." _Can Fam Physician_ 2011. https://pmc.ncbi.nlm.nih.gov/articles/PMC3093576
- <a id="s-crooks2010"></a>Crooks VA, Kingsbury P, Snyder J, Johnston R. "What is known about the patient's experience of medical tourism? A scoping review." _BMC Health Serv Res_ 2010. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2944273/
- <a id="s-ejhta"></a>"The impact of artificial intelligence on the patient journey in medical tourism: a management framework" (2025; five-stage AI-MTPJM model; small evidence base). https://www.istinye.edu.tr/sites/default/files/docs/2025-11/the-impact-of-artificial-intelligence-on-the-patient-journey-in-medical-tourism-a-management-framework_1.pdf
- <a id="s-cdc"></a>CDC. "Medical Tourism: Travel to Another Country for Medical Care." https://wwwnc.cdc.gov/travel/page/medical-tourism ; CDC Yellow Book, "Medical Tourism." https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html
- <a id="s-shield"></a>Sato Y, et al. "Safety and tolerability of a Muse cell-based product in neonatal hypoxic-ischemic encephalopathy with therapeutic hypothermia (SHIELD trial)." _Stem Cells Transl Med_ 2024;13(11):1053–1066. https://academic.oup.com/stcltm/article/13/11/1053/7821272 ; abstract via https://europepmc.org/article/PMC/PMC11555474 ; registry https://clinicaltrials.gov/study/NCT04261335

**Travel**

- <a id="s-state"></a>US Department of State. Mexico International Travel Information. https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Mexico.html
- <a id="s-entry"></a>entry.com, "Mexico Entry Requirements 2026" (secondary). https://entry.com/insights/mexico-entry-requirements-2026-comprehensive-visa-and-fmmd-guide-for-international-travelers
- <a id="s-embamex-uae"></a>Embassy of Mexico in the UAE, visas. https://embamex.sre.gob.mx/emiratosarabesunidos/index.php/visa ; https://embamex.sre.gob.mx/emiratosarabesunidos/index.php/visa/visa-no-lucrative
- <a id="s-consulmex"></a>Consulado de México, Formato de Salida de Menores. https://consulmex.sre.gob.mx/houston/index.php/regcivilpoderes/formato-de-salida-de-menores
- <a id="s-embamex-at"></a>Embajada de México en Austria, salida de menores. https://embamex.sre.gob.mx/austria/es/2016-09-23-17-34-00/salida-menores-de-edad
- <a id="s-embamex-ro"></a>Embassy of Mexico in Romania, "Bringing medicines into Mexico for personal use." https://embamex.sre.gob.mx/rumania/en/medicines
- <a id="s-dea"></a>DEA, "Traveling With Medication." https://www.dea.gov/sites/default/files/2026-05/Traveling%20With%20Medication_5.pdf
- <a id="s-visitax"></a>TravelPulse, "What Travelers Need to Know About Mexico's VISITAX in 2025" (secondary). https://www.travelpulse.com/news/destinations/mexico-tourist-tax-quintana-roo-cancun-riviera-maya-visitax-playa-del-carmen-tulum ; Travel Market Report. https://www.travelmarketreport.com/air/articles/cancuns-controversial-visitax-faces-calls-for-elimination-as-airport-fee-complaints-mount
- <a id="s-advisory"></a>Fox 9, "Mexico travel advisory raised to Level 2" (secondary). https://www.fox9.com/news/mexico-travel-advisory-august-13-2025 ; TravelPulse. https://www.travelpulse.com/news/destinations/mexico-travel-advisory-us-state-department-update

**Mexico**

- <a id="s-rlgsmp"></a>Reglamento de la Ley General de Salud en Materia de Publicidad. https://salud.gob.mx/unidades/cdi/nom/compi/rlgsmp.html
- <a id="s-lfpdppp"></a>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (DOF 20-03-2025, last amended DOF 14-11-2025), Cámara de Diputados text hosted by SEP/DGESUI. https://dgesui.ses.sep.gob.mx/sites/default/files/2026-01/LFPDPPP.pdf
- <a id="s-nom004"></a>NOM-004-SSA3-2012, Del expediente clínico. https://www.gob.mx/cms/uploads/attachment/file/512094/NOM-004-SSA3-2012.pdf ; 5-year retention per IMSS summary (secondary). https://elssa.imss.gob.mx/files/3.2.17_Expediente.pdf
- <a id="s-anm"></a>Academia Nacional de Medicina de México, position on stem cells. https://www.anmm.org.mx/descargas/Posicionamiento-ANM-Celulas-Troncales.pdf
- <a id="s-lgs2013"></a>DOF 24-01-2013 reform of LGS Arts. 314 ff. https://www.diputados.gob.mx/sedia/biblio/prog_leg/028_DOF_24ene13.pdf
- <a id="s-samano"></a>Sámano, "Reformas a la Ley General de Salud" (secondary, unverified). https://www.samanosc.com.mx/post/reformas-a-la-ley-general-de-salud

**UAE**

- <a id="s-dha"></a>Dubai Health Authority, Standards for Medical Advertisement Content on Social Media, v1.1 (DHA/HRS/HPSD/ST-21). https://www.dha.gov.ae/uploads/042022/Standards%20for%20Medical%20Advertisement%20Content%20in%20Social%20Media2022433965.pdf

**EU and UK**

- <a id="s-gdpr"></a>Regulation (EU) 2016/679 (GDPR). https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng
- <a id="s-eaa"></a>Directive (EU) 2019/882 (European Accessibility Act). https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng
- <a id="s-edpb"></a>EDPB, International data transfers (SME guide). https://www.edpb.europa.eu/sme/be-compliant/international-data-transfers_en
- <a id="s-ico"></a>ICO, "How do the lawful bases apply to children's personal information?" https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/children-and-the-uk-gdpr/how-do-the-lawful-bases-apply-to-children-s-personal-information/
- <a id="s-cap12"></a>CAP Code, Section 12. https://www.asa.org.uk/type/non_broadcast/code_section/12.html
- <a id="s-asa-swiss"></a>ASA Ruling on International Medical Center LLC t/a Swiss Medica (23 Sept 2026). https://www.asa.org.uk/rulings/international-medical-center-llc.html
- <a id="s-asa-esthe"></a>ASA Ruling on ESTHETURK Danismanlik A.S. t/a You Clinic Turkey (23 Sept 2026). https://www.asa.org.uk/rulings/estheturk-danismanlik-a-s.html
- <a id="s-asa-rumi"></a>ASA Ruling on Rumi Pulse (23 Sept 2026). https://www.asa.org.uk/rulings/rumi-pulse.html

**United States**

- <a id="s-ftc-hpcg"></a>FTC, Health Products Compliance Guidance (Dec 2022). https://ftc.gov/system/files/ftc_gov/pdf/Health-Products-Compliance-Guidance.pdf ; summary, Covington. https://www.cov.com/en/news-and-insights/insights/2023/01/ftc-issues-new-guidance-on-health-related-claims-to-replace-the-dietary-supplements-advertising-guide
- <a id="s-fda-info"></a>FDA, "Important Patient and Consumer Information About Regenerative Medicine Therapies." https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/important-patient-and-consumer-information-about-regenerative-medicine-therapies
- <a id="s-fda-alert"></a>FDA, "Consumer Alert on Regenerative Medicine Products Including Stem Cells and Exosomes." https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/consumer-alert-regenerative-medicine-products-including-stem-cells-and-exosomes
- <a id="s-hhs"></a>HHS, HIPAA Covered Entities. https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html
- <a id="s-cms"></a>CMS, Covered Entity decision charts. https://cms.gov/files/document/coveredentitychartspdf
- <a id="s-ftc-ocr"></a>FTC & HHS OCR joint letter on third-party trackers (20 July 2023). https://www.ftc.gov/system/files/ftc_gov/pdf/FTC-OCR-Letter-Third-Party-Trackers-07-20-2023.pdf
- <a id="s-ftc-goodrx"></a>FTC, technical deep dive on GoodRx and BetterHelp. https://www.ftc.gov/node/80672
- <a id="s-wa"></a>Washington State Attorney General, My Health My Data Act. https://atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy
- <a id="s-iapp"></a>IAPP, Washington's My Health My Data Act overview. https://iapp.org/resources/article/washington-my-health-my-data-act-overview
- <a id="s-ada"></a>ADA.gov, Fact Sheet: New Rule on the Accessibility of Web Content and Mobile Apps (2024). https://www.ada.gov/resources/2024-03-08-web-rule/

**ISSCR**

- <a id="s-isscr"></a>ISSCR, _The ISSCR Guide to Stem Cell Treatments_ (Feb 2024). https://www.isscr.org/s/ISSCR_PatientHandbook_v12_Feb2024_Redesign_v4b.pdf ; landing page https://www.isscr.org/resources/patient-guide
