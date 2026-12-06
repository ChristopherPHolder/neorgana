# Audience, colour and brand direction

Research for issue #3: what appeals to, and works for, the families this site serves, and what that means for the colour, theme and brand of the Neorgana® Paediatric NeuroRegeneration Program site.

- **Status:** recommendation. Nothing here changes the site or the brand manual. The parent task applies the decisions, and the owners named in the manual's Open decisions approve them.
- **Researched and written:** 2026-12-06. Every web source was accessed on that date.
- **Inputs:** [PRODUCT.md](../../../PRODUCT.md); the brand manual source in `src/app/brand/` (`manual.data.ts`, chapters Colour, Typography, Imagery and Open decisions); the live tokens in `src/styles.css`; the CSS of 17 hospital and medical-travel sites, downloaded and sampled for this page.
- **How to read the evidence labels:** **[Evidence]** means peer-reviewed research or a standard, **[Practice]** means guidance from a public body or an established design system, **[Folklore]** means a claim repeated in marketing writing with no primary study behind it that we could find, and **[Measured]** means a number calculated for this page by the script in the appendix.

## Contents

1. [Executive summary](#1-executive-summary)
2. [Audience profile and needs](#2-audience-profile-and-needs)
3. [Evidence review: colour, trust and calm](#3-evidence-review-colour-trust-and-calm)
4. [Benchmarks: how trusted hospitals look](#4-benchmarks-how-trusted-hospitals-look)
5. [Cultural colour notes](#5-cultural-colour-notes)
6. [Accessibility analysis](#6-accessibility-analysis)
7. [Typography across Latin, Spanish and Arabic](#7-typography-across-latin-spanish-and-arabic)
8. [Imagery and illustration](#8-imagery-and-illustration)
9. [The current palette, colour by colour](#9-the-current-palette-colour-by-colour)
10. [Recommendation](#10-recommendation)
11. [Sources](#11-sources)
12. [Appendix: the audit script and its output](#appendix-the-audit-script-and-its-output)

---

## 1. Executive summary

**Keep the brand's character, and fix how it performs.** The warm paper ground, near-black ink and rose-to-plum accents are a sound base for this audience. Three things need to change: the action colour, the small grey text and the four protocol-stage colours. In each case the reason is legibility for tired eyes, eyes with a colour-vision deficiency and phones in sunlight. Taste is not the reason.

1. **Colour will not earn trust here, but it can lose it.** The research on colour and emotion is real but small, and its effects depend on context [Evidence: S1, S2, S3]. Studies of health websites find that design mostly drives _early rejection_: a site that looks wrong gets abandoned before it is read. What earns trust is content and source credibility [Evidence: S11]. So colour's job on this site is to be calm, legible and unmistakably not a hard sell. It is not there to persuade.
2. **Warm and rose sets the site apart without looking unserious.** Nearly every hospital we sampled is built on a saturated mid-blue. The children's hospitals then add a warm second colour. Cincinnati Children's uses plum `#8f4469` with pink `#ca3d6a`, Evelina London uses pink `#e01582`, Boston Children's uses pink `#c14991` and GOSH uses a pink-red `#cf1348` (section 4). A warm paper ground with a deep rose is inside that family, and it does not copy the blue default.
3. **The action colour fails today.** White on Rose `#c25678` measures 4.29 : 1. The manual proposes Rose Deep `#ad4768` (5.42 : 1). This page recommends going one step darker, to **`#a73d61`**, which gives 6.03 : 1 for button labels and 5.25 : 1 as link text on Paper. The extra margin is there for phones in sunlight, where reflected light compresses contrast [Evidence: S34].
4. **The stage colours are hard to tell apart for colour-blind readers.** About 8 % of men of Northern European ancestry have a red–green deficiency [Evidence: S29]. Under simulated deuteranopia, live Coral and Leaf are only ΔE₀₀ 7.3 apart. The manual's proposed stage _text_ shades are worse: Coral Text and Mustard Text fall to 4.2, which is effectively the same colour. The recommended set is **Coral `#b63c22`, Origin Blue `#386eb0` (the logo's own blue), Teal `#24936f` and Amber `#bb7800`**. It raises the closest pair to 12.0 under deuteranopia and to at least 11.0 under every simulated deficiency, and every colour in it clears 3 : 1 on Paper. Stage names go back to Ink, so the four stage-text tokens can be retired.
5. **Form borders fail the non-text contrast rule.** The live `--line-strong` (Ink at 25 %) gives input, ghost-button and menu borders 1.69 : 1 on Card. WCAG 2.2 SC 1.4.11 asks for 3 : 1 [Standard: S25]. Use Muted `#7a756b`, which measures 3.99 : 1 on Paper and 4.58 : 1 on Card.
6. **Ship light only.** Dark text on a light ground reads better for younger and older adults alike [Evidence: S35]. The warm paper is part of the brand. A dark theme also doubles the set of colours that must be approved and tested. Declare `color-scheme: light` so browsers that force dark do less damage [Practice: S36], and support forced-colours mode. Section 10.3 drafts a verified dark palette in case the decision is reopened later.
7. **Type:** keep Inter for body at 16 px or more and Bricolage Grotesque for headings. Set long family quotations in Newsreader _roman_: italic slowed dyslexic readers in eye-tracking work [Evidence: S31]. If Arabic ships, pair **IBM Plex Sans Arabic** with Inter and Bricolage. Ship Spanish before Arabic.
8. **Imagery:** keep the manual's documentary, consent-first direction. Avoid the visual habits of the unproven stem-cell marketplace these families already distrust [Evidence: S15, S16]: miracle before-and-after sequences, glowing cells and pity framing.

**Recommended tokens at a glance** (the full table with all measurements is in section 10.1):

| Token                     | Hex                                     | Job                                                                                       |
| ------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------- |
| `--paper`                 | `#f2efe9`                               | Page ground (keep)                                                                        |
| `--card`                  | `#ffffff`                               | Raised surfaces, forms (keep)                                                             |
| `--ink`                   | `#23201d`                               | Text, headings, focus ring (keep)                                                         |
| `--ink-2`                 | `#4a463f`                               | Secondary text (keep)                                                                     |
| `--muted-text`            | `#645f56`                               | Captions and metadata, 14 px or more (adjust from `#6b665d`)                              |
| `--muted`                 | `#7a756b`                               | Borders of inputs and controls, decoration (keep; new job)                                |
| `--rose-deep`             | `#a73d61`                               | Primary button fill, links (adjust from `#ad4768`)                                        |
| `--plum`                  | `#8c2841`                               | Hover and pressed states, emphasis, error text (keep)                                     |
| `--rose`                  | `#c25678`                               | Display type of 24 px or more, illustration; never a fill with text on it (keep, demoted) |
| `--pink`                  | `#e499ae`                               | Decoration only (keep)                                                                    |
| `--rose-wash`             | `#faeef1`                               | Background for callouts: disclaimer, consent notes (new)                                  |
| `--stage-1` … `--stage-4` | `#b63c22` `#386eb0` `#24936f` `#bb7800` | Protocol stages 1–4: numerals and markers only (replace)                                  |

---

## 2. Audience profile and needs

The profile below comes from [PRODUCT.md](../../../PRODUCT.md), which draws on the live sites and on answers from the owner. Where research adds to it, the source is cited.

### Who they are

- **Parents and legal guardians** of a child with hypoxic brain injury, cerebral palsy, a genetic neurological condition or autism. Some are reading for a child who has just been diagnosed. Others have spent years on it ("we had researched every option available for two years", quoted in PRODUCT.md).
- **They live in different places.** The site routes families into three groups: the United States and Mexico, Europe, and Dubai and the Middle East. The clinics are in Mérida and Cancún, with partner availability in Dubai and Vienna.
- **They read on phones**, often while travelling. Many read English as a second language. Some have visual, cognitive or reading disabilities themselves.
- **They are frightened and sceptical, with good reason.** These families are the target market of a large direct-to-consumer stem-cell industry. Turner and Knoepfler found 351 US businesses marketing unproven stem-cell procedures at 570 clinics in 2016, some of them promoting treatments for autism and cerebral palsy [Evidence: S16]. A review of how clinicians should respond to families' requests for unproven interventions reports that providers' online material presented treatments as broadly available, and that parents prefer institutional websites [Evidence: S15]. Many families will also have met products that use the "Muse" name without authorisation (PRODUCT.md).

### What they need from the visual design

| Need                                        | What it means for colour, type and imagery                                                                                                                                                                                               |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Seriousness without coldness**            | The site should look like a careful clinical programme. It should not look like a wellness brand, a crowdfunding page or a cold laboratory. Warm neutrals and one deep accent do this. Neon, gradients and glowing "science" art do not. |
| **Nothing that looks like selling**         | No urgency colours (bright red or orange banners), no countdowns, no badges in alarm colours. The primary action should look calm and certain.                                                                                           |
| **Legibility under stress and in sunlight** | High contrast for all text, with margin above the WCAG minimum. Body text of 16 px or more. Short lines.                                                                                                                                 |
| **Meaning that survives colour blindness**  | Stages, states and errors are never told by colour alone (WCAG SC 1.4.1 [S25]). The colours that are used must stay distinct under protanopia and deuteranopia.                                                                          |
| **Low cognitive load**                      | Few colours, each with one job. Plain language, aiming at the NHS target reading age of 9 to 11 [Practice: S32].                                                                                                                         |
| **Respect for the child**                   | No identifiable child without written consent, no pity framing, no implied outcomes (manual, Imagery chapter; [S43, S44]).                                                                                                               |
| **Works across languages**                  | Layouts that survive Spanish text expansion and right-to-left Arabic. Headings that translate cleanly.                                                                                                                                   |

### Language about the child

Parents of autistic children, and autistic adults, do not agree on terms. In Kenny et al. (2016), UK autistic adults favoured "autistic" over "person with autism", while family members and professionals were less committed to it. A 2023 Dutch survey found person-first preferences among most adults and parents [Evidence: S40]. This is a copy matter rather than a colour one. It still bears on imagery captions and alt text: describe what is happening in the picture, never the diagnosis.

---

## 3. Evidence review: colour, trust and calm

### What the research supports

| Claim                                                                                                                                                                                          | Strength                            | Source  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------- |
| Colour can affect feeling, thinking and behaviour, but the field is "nascent". Effects depend on context, and the authors warn that strong recommendations for practice are not yet justified. | [Evidence] review                   | S1, S2  |
| Colour–emotion associations are largely shared across 30 nations (average similarity r = .88), and nation still predicts some variation beyond that.                                           | [Evidence] 4,598 people, 30 nations | S3      |
| Pink is associated with love and positive feeling across studies.                                                                                                                              | [Evidence], secondary summary       | S4      |
| Blue logos are associated with _competence_ and red logos with _excitement_ (Aaker's brand-personality dimensions).                                                                            | [Evidence] lab studies              | S5      |
| Blue is the most liked hue among American and Japanese observers. Preferences for many other hues vary by culture, and a non-industrialised group (the Himba) shows no "universal" pattern.    | [Evidence], mixed                   | S12     |
| In an eight-country study, liking for black, green, red and white held across cultures; liking for blue, gold, purple, yellow and others varied.                                               | [Evidence]                          | S13     |
| In health websites, design and visual appeal predict _early rejection and mistrust_. Content and source credibility predict trust and selection.                                               | [Evidence], qualitative and survey  | S11     |
| Environmental design can lower patients' anxiety, pain and stress. The strongest findings concern sound and the visual environment in general, not colour.                                     | [Evidence] systematic review        | S9      |
| Studies of colour in healthcare settings are few and of mixed quality. At least one primary study found no difference in anxiety between coloured and uncoloured rooms.                        | [Evidence] review, thin             | S8, S10 |

### What is folklore

| Claim                                                                 | What we found                                                                                                                                                                                                                                           | Source |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| "62–90 % of a product judgement is based on colour alone."            | It comes from a 2006 literature review (Singh). We found no primary study behind the figure. Marketing pages repeat it as fact.                                                                                                                         | S7     |
| "Pink calms people" (Baker-Miller pink).                              | A controlled replication in prison detention cells did not find the effect.                                                                                                                                                                             | S6     |
| "Blue is the colour of trust, so healthcare must be blue."            | Blue does dominate healthcare logos. The published shares (60–85 %) come from design firms with undisclosed samples, and the one academic source we found lists blue, green, red and grey without percentages. Being common is not proof that it works. | S14    |
| "94 % of people who mistrust a health site cite design."              | This figure circulates on agency blogs. The peer-reviewed work it seems to come from is qualitative and does not support a headline percentage.                                                                                                         | S11    |
| "Dark mode causes halation for the ~50 % of people with astigmatism." | The prevalence figures vary from 30 % to 60 % between sources. The claim mostly travels between blogs. Treat it as plausible but unproven (section 6.6).                                                                                                | S35    |

### What this means for the site

1. **Do not pick a colour to "create trust".** No colour will. Pick colours that keep the site readable and calm, and let the documentation do the persuading (PRODUCT.md, "Show, don't assert").
2. **Avoid what triggers early rejection.** Sillence's staged model suggests families decide within seconds whether a health site is worth reading [S11]. Looking like a sales page, a crowdfunding appeal or a cheap template is the risk to manage. Looking warm is not.
3. **Pink and rose carry no evidence-based risk** for an adult audience in these regions. They do carry cultural associations, covered in section 5, and the brand should manage those through shade and use rather than avoid them.

---

## 4. Benchmarks: how trusted hospitals look

**Method.** Each site's home page HTML and its linked stylesheets were downloaded, and every hex colour was counted, along with CSS custom properties named like a brand colour (`--primary`, `--brand` and so on) and `font-family` declarations. The table lists the colour each site declares as its primary where one exists, and otherwise the most-used chromatic colours. Most-used is not always the official brand colour, so treat these as sampled values, not brand specifications. CHOP (chop.edu), Mayo Clinic (mayoclinic.org), Johns Hopkins (hopkinsmedicine.org) and Nicklaus Children's refused the automated request (HTTP 403), so their colours are **not sampled** and none are invented here. Contrast with white text was calculated with the appendix script.

| Organisation                                                   | Region     | Sampled primary                                | Sampled accents                                                        | White on primary | Type (sampled)                                 | What they do                                                                                                                       |
| -------------------------------------------------------------- | ---------- | ---------------------------------------------- | ---------------------------------------------------------------------- | ---------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Great Ormond Street Hospital (gosh.nhs.uk)                     | UK         | `#0072ce` (also the `theme-color`)             | navy `#003d78`, pink-red `#cf1348`, tint `#eaf3fa`                     | 4.89             | Frutiger                                       | NHS-style blue, a single warm accent, a pale blue tint for panels.                                                                 |
| Evelina London Children's (evelinalondon.nhs.uk)               | UK         | `--c-primary: #005eb8` (NHS blue)              | pink `#e01582`, `--c-medium-red: #ae2573`, yellow `#ffbd0c`            | 6.38             | Frutiger                                       | NHS blue with a magenta-pink second colour that carries the children's identity.                                                   |
| Boston Children's (childrenshospital.org)                      | US         | `--bs-primary: #003087`                        | `#007dba`, pink `#c14991`, yellow `#f2a900`, green `#628000`           | 11.85            | Open Sans, museo-sans                          | Deep navy for authority, with pink and yellow as secondary colours.                                                                |
| Cincinnati Children's (cincinnatichildrens.org)                | US         | `--bs-primary: #8f4469` (plum)                 | `--bs-secondary: #ca3d6a` (pink), teal `#01768b`, green `#428615`      | 6.57             | Montserrat                                     | **The closest analogue to Neorgana:** a top US children's hospital built on plum and pink, with teal and green as support colours. |
| SickKids Toronto (sickkids.ca)                                 | Canada     | `--bs-primary: #0067b1`                        | cyan `#00bee1`, red `#db2e2e`, green `#09695c`                         | 5.87             | proxima-nova, Lato                             | Classic blue, bright cyan accents.                                                                                                 |
| Cleveland Clinic Abu Dhabi (clevelandclinicabudhabi.ae)        | UAE        | `#0078bf`, link `--Primary-Blue-link: #0074b8` | warm greys `#4b4b45` and `#4a463d`, green `#00843d`                    | 4.73             | Roboto + **Noto Kufi Arabic**                  | Bilingual. Blue with _warm_ greys for text, and a Kufi-style Arabic sans for Arabic.                                               |
| Sidra Medicine (sidra.org)                                     | Qatar      | teal `#008578`                                 | Bootstrap defaults                                                     | 4.54             | Cabin                                          | A Gulf women's and children's hospital built on teal rather than blue.                                                             |
| Hospital Infantil de México Federico Gómez (himfg.edu.mx)      | Mexico     | `--red-primary: #9e1f47` (guinda), `#9d2449`   | gold `--golden-primary: #dac5a0`, blue `#165198`, dark green `#0c231e` | 7.55             | Montserrat, Open Sans; offers **OpenDyslexic** | Uses the Mexican federal government's guinda-and-gold palette. Note the built-in dyslexia font option.                             |
| Fundación Teletón México (teleton.org)                         | Mexico     | `--color-teleton-purple: #691f74`              | yellow `#ffcd00`; a separate autism purple `#5f259f`                   | 10.25            | Google Sans                                    | Mexico's best-known children's rehabilitation charity: purple and yellow, with its own purple for autism.                          |
| Hospital Sant Joan de Déu Barcelona (sjdhospitalbarcelona.org) | Spain      | orange `#ec6500`                               | purple `#942682`, blue `#004c93`                                       | 3.27             | Roboto                                         | A warm, child-friendly orange. White on it fails AA for small text.                                                                |
| St Jude Children's Research Hospital (stjude.org)              | US         | red `#d11947`                                  | blue `#135cb0`, purple `#712d91`                                       | 5.33             | SJ Sans (custom)                               | A red-led identity for a fundraising hospital.                                                                                     |
| Shriners Children's (shrinerschildrens.org)                    | US / intl. | dark red `#910510`                             | teal `#0e838c`, **warm off-whites `#f6f3f1` and `#f6f1ed`**            | 9.40             | Montserrat + PT Serif                          | The closest analogue on _ground_: warm paper-like off-whites, a deep warm primary, and a serif for warmth.                         |
| Kennedy Krieger Institute (kennedykrieger.org)                 | US         | purple `#400186`                               | orange `#fc4d0f`, gold `#ffb500`                                       | 13.40            | Montserrat + Bitter                            | A specialist in CP, autism and brain injury. Deep purple with warm accents and a slab serif.                                       |
| Cleveland Clinic (my.clevelandclinic.org)                      | US         | `#007bc2`                                      | navy `#1b477b`, green `#1d8553`                                        | 4.55             | Roboto, Source Sans 3                          | A blue institutional look, the default for medical travel.                                                                         |
| Bumrungrad International (bumrungrad.com)                      | Thailand   | `#0096db`                                      | `#00bbff`, green `#0bb288`                                             | 3.29             | not sampled                                    | A medical-travel hospital: bright cyan-blue. White on its primary fails AA.                                                        |
| _CHOP, Mayo Clinic, Johns Hopkins, Nicklaus Children's_        | US         | _not sampled (HTTP 403)_                       | —                                                                      | —                | —                                              | —                                                                                                                                  |
| **Neorgana Pediatrics (live)**                                 | —          | rose `#c25678`                                 | coral, cornflower, leaf, mustard; paper `#f2efe9` (the `theme-color`)  | **4.29**         | Bricolage Grotesque, Inter, Newsreader         | For comparison.                                                                                                                    |

**Patterns**

1. **Blue is the default, and children's hospitals add warmth.** 8 of the 15 sampled organisations lead with blue or blue-teal. GOSH, Evelina, Boston and Cincinnati all carry a pink, magenta or pink-red colour, and SickKids adds a red. Cincinnati Children's leads with plum and pink outright.
2. **Organisations rooted in Mexico use culturally specific colours.** HIMFG uses the federal guinda and gold, and Teletón uses purple and yellow. A Mexican family will not read rose or plum as foreign. Mexican pink (_rosa mexicano_) is a national colour with its own history (section 5).
3. **Gulf hospitals sampled are blue or teal, and bilingual.** Cleveland Clinic Abu Dhabi pairs Roboto with Noto Kufi Arabic and uses warm greys for text, close to this site's warm inks.
4. **Warm grounds exist at the high end.** Shriners' `#f6f3f1` and `#f6f1ed` off-whites and Cleveland Clinic Abu Dhabi's warm greys show that a warm neutral base is not unusual for serious paediatric care.
5. **Several benchmarks fail their own button contrast.** White on SJD orange measures 3.27 : 1 and on Bumrungrad cyan 3.29 : 1. Neorgana's live 4.29 : 1 is in the same failing band. Most of the others clear 4.5 : 1, and those with a deep primary (Boston, Kennedy Krieger, Teletón) clear 10 : 1.
6. **Type is mostly humanist or geometric sans** (Frutiger, Open Sans, Montserrat, Roboto). Several add a serif for warmth: Shriners uses PT Serif and Kennedy Krieger uses Bitter. Neorgana's Bricolage, Inter and Newsreader trio fits this pattern.

---

## 5. Cultural colour notes

Large studies find that colour–emotion links are mostly shared, with local variation [S3, S13]. Most writing on _regional_ colour symbolism is secondary or popular, so the table below separates what is documented from what is only commonly said. The practical rule that follows: **no colour in the recommended palette carries a strong negative meaning in any of the four regions, provided it is used in its stated shade and job.**

| Colour              | Mexico and Latin America                                                                                                                                                                                                     | Gulf and Arabic-speaking families                                                                                                                                                                | Western Europe                                                                                                                                                                           | United States                                                                                | Implication for Neorgana                                                                                                                                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Pink and rose**   | _Rosa mexicano_ is a national colour, named and promoted from 1949 by the designer Ramón Valdiosera and used by Barragán and Legorreta in architecture [S17]. It reads as Mexican, festive and proud.                        | Pink is strongly tied to breast-cancer awareness through the UAE-wide Pink Caravan campaign and "Pink October" [S22]. That is a health association, not a negative one.                          | Pink is linked with love and positive feeling [S4]. It also carries a gender association with girls.                                                                                     | The same as Europe, plus pink-ribbon breast-cancer awareness.                                | **Keep rose as the brand colour**, in its _deep_ shades (Rose Deep, Plum). Deep rose reads as adult and clinical-warm. Pale baby pink would read as gendered or as a girls' product, so keep Pink for decoration only.               |
| **Red**             | Guinda (a deep red-maroon) is the federal government's colour and appears in public hospitals such as HIMFG [S19, benchmark].                                                                                                | One of the four pan-Arab colours on most Gulf flags [S20].                                                                                                                                       | In safety signage, red means prohibition and danger (ISO 3864-1) [S24]. In continental Europe the green cross replaced the red one as the pharmacy sign in the early 20th century [S23]. | Red means stop and danger (ISO 3864) [S24]. Red logos are associated with "excitement" [S5]. | **No bright red** for urgency or calls to action. Plum, a deep red, is the right shade for errors (with an icon and a sentence). Stage 1's Coral `#b63c22` is a terracotta, ΔE₀₀ 21 from Rose Deep, and it is never used for errors. |
| **Green**           | No strong negative meaning found.                                                                                                                                                                                            | Widely associated with Islam and paradise imagery, and green appears on the UAE flag [S20]. Strongly positive.                                                                                   | Pharmacy: the green cross is the pharmacy sign in France and much of continental Europe [S23]. In safety signage it means a "safe condition" [S24].                                      | Safety and "go" [S24].                                                                       | **Positive everywhere.** Teal for stage 3 (Regenerative Readiness) suits "ready" and "safe".                                                                                                                                         |
| **Gold and yellow** | Gold appears in the federal palette (`#b38e5d`, Pantone 465 C) [S19]. Marigold yellow and orange are central to Día de Muertos, where they guide the souls of the dead; the meaning is ceremonial rather than ominous [S18]. | Gold is linked with prosperity and luxury and is used in Islamic manuscript decoration [S20]. In a clinic context it can signal premium pricing.                                                 | In safety signage, yellow means warning [S24].                                                                                                                                           | Warning [S24].                                                                               | **Use amber only as a stage marker**, never as a warning colour or a large field. Avoid gold foil and gold gradients: in medical travel they read as luxury and price.                                                               |
| **Purple**          | Purple is the colour of mourning in the Catholic calendar and in Día de Muertos [S18]. Teletón uses a purple for autism [benchmark].                                                                                         | No strong documented meaning found.                                                                                                                                                              | Neutral.                                                                                                                                                                                 | Neutral.                                                                                     | **Do not let Plum drift into violet.** Plum `#8c2841` (OKLCH hue 10°) sits in red-rose, well away from purple.                                                                                                                       |
| **White**           | The clinical and neutral default.                                                                                                                                                                                            | The Islamic burial shroud (kafan) is traditionally plain white [S21]. In parts of North Africa white is the colour of grief [S21]. Everyday white is otherwise positive: purity and peace [S20]. | Clean and clinical.                                                                                                                                                                      | Clean and clinical.                                                                          | **A warm paper ground (not stark white) is the safer default.** It avoids both "cold clinic" and any shroud association, and dyslexia guidance favours off-white too (section 6.4).                                                  |
| **Black**           | Mourning dress, as in Western use.                                                                                                                                                                                           | One of the pan-Arab colours. Dark mourning dress for widows is common practice, though described as custom rather than religious rule [S20, S21].                                                | Mourning, formality, luxury.                                                                                                                                                             | Formality, luxury.                                                                           | **Keep text as warm near-black Ink `#23201d`, not `#000000`**, and avoid all-black hero panels. Dark, moody "science" layouts also echo the glowing-cell aesthetic the manual already rejects.                                       |
| **Blue**            | No negative meaning found. The default for institutional medicine.                                                                                                                                                           | No negative meaning found. The Gulf hospitals sampled use blue or teal (benchmarks).                                                                                                             | NHS blue is the reference for public healthcare in the UK.                                                                                                                               | Associated with "competence" [S5], and the most-liked hue in US samples [S12].               | **Use the logo's own Origin Blue** `#386eb0` as stage 2. It brings the reassurance of medical blue into the system without making blue the brand.                                                                                    |

**Flags.** The manual's rule stands: flag colours appear only as flags, beside the place name. That matters most in the Gulf, where the red, green, white and black of the flags carry national and religious weight [S20].

---

## 6. Accessibility analysis

### 6.1 Standards: WCAG 2.2 AA, with APCA as a second opinion

- **WCAG 2.2 AA is the legal and practical floor** [S25]. The criteria that matter for colour:
  - SC 1.4.3: text needs 4.5 : 1, or 3 : 1 for large text (24 px, or 18.66 px bold).
  - SC 1.4.11: UI component boundaries and meaningful graphics need 3 : 1 against what is next to them.
  - SC 1.4.1: colour may not be the only way information is conveyed.
  - SC 2.4.7, with 2.4.11 new in 2.2: the keyboard focus must be visible and not hidden.
  - SC 2.5.8, new in 2.2: targets must be at least 24 × 24 CSS px.
  - SC 1.4.12: text must survive user spacing overrides.
- **APCA** (the Accessible Perceptual Contrast Algorithm) models perceived lightness contrast and accounts for polarity and font size. Its "Bronze simple mode" asks for Lc 75 as the minimum for body text and Lc 90 as the preferred level. Sources differ on the font sizes those levels apply to (14 px against 16 px for Lc 90) [S26].
- **APCA is not a standard.** It was removed from the WCAG 3 working draft in 2023, and the WCAG 3 contrast method is still undecided. WCAG 2 will not be deprecated for years after WCAG 3 is finalised [S27]. **Use WCAG 2.2 to pass, and use APCA to find where passing is not enough.** Here, that is dark-mode secondary text (section 10.3) and the mid-tone stage colours.
- **This page targets more than the minimum** wherever a colour carries text a parent must read. The aim is ≥ 7 : 1 for body text (WCAG AAA) and ≥ 5 : 1 for small action and secondary text. The reason is the sunlight effect in section 6.5.

### 6.2 Contrast: the live palette

[Measured] by the appendix script, using WCAG 2.x relative luminance and APCA-W3 0.0.98G-4g. "AA large / UI" means the colour may be used for large text and for UI boundaries, but not for small text.

| Token            | Hex       | On Paper                 | On Card              | White text on it         | APCA Lc on Paper | APCA Lc, white on it |
| ---------------- | --------- | ------------------------ | -------------------- | ------------------------ | ---------------- | -------------------- |
| ink              | `#23201d` | 14.12 (AAA)              | 16.21 (AAA)          | 16.21 (AAA)              | 93.8             | −105.7               |
| ink-2            | `#4a463f` | 8.17 (AAA)               | 9.38 (AAA)           | 9.38 (AAA)               | 82.3             | −96.0                |
| muted            | `#7a756b` | **3.99** (AA large / UI) | 4.58 (AA)            | 4.58 (AA)                | 62.5             | −77.3                |
| rose             | `#c25678` | 3.74 (AA large / UI)     | 4.29 (AA large / UI) | **4.29** (AA large / UI) | 59.7             | −74.6                |
| plum             | `#8c2841` | 7.33 (AAA)               | 8.42 (AAA)           | 8.42 (AAA)               | 78.7             | −92.7                |
| pink             | `#e499ae` | 1.93 (fail)              | 2.22 (fail)          | 2.22 (fail)              | 34.2             | −48.3                |
| coral            | `#d9503f` | 3.54 (AA large / UI)     | 4.06 (AA large / UI) | 4.06 (AA large / UI)     | 57.5             | −72.4                |
| cornflower       | `#4e7fc2` | 3.56 (AA large / UI)     | 4.09 (AA large / UI) | 4.09 (AA large / UI)     | 58.5             | −73.4                |
| leaf             | `#5d8e4e` | 3.36 (AA large / UI)     | 3.86 (AA large / UI) | 3.86 (AA large / UI)     | 56.6             | −71.4                |
| mustard          | `#e8a33d` | **1.88** (fail)          | 2.16 (fail)          | 2.16 (fail)              | 32.8             | −46.8                |
| logo blush       | `#e29d9a` | 1.92 (fail)              | 2.21 (fail)          | 2.21 (fail)              | 33.9             | −48.1                |
| logo origin blue | `#386eb0` | 4.55 (AA)                | 5.22 (AA)            | 5.22 (AA)                | 66.2             | −81.0                |

The script confirms the three known failures: Muted on Paper is 3.99 : 1, white on Rose is 4.29 : 1, and Coral, Cornflower and Leaf reach only 3.36–3.56 : 1. It also finds two more:

- **Mustard is 1.88 : 1 on Paper**, so it fails even the 3 : 1 needed for a meaningful mark or a large stage numeral (SC 1.4.11). At present stage 4's numeral is effectively decoration.
- **The live `--line-strong` border (Ink at 25 % alpha) composites to `#c8c7c6` on Card: 1.69 : 1.** It outlines the text inputs, selects, text areas, the ghost button and the menu button (`src/app/ui/ui.css`, `src/app/layout/site-header.ts`). An input's boundary is a component boundary under SC 1.4.11, so this fails.

### 6.3 Colour-vision deficiency: simulated check of the stage colours

**Prevalence.** Red–green deficiency affects about 8 % of men and 0.5 % of women of Northern European ancestry (MedlinePlus puts it at 1 in 12 men and 1 in 200 women), and is lower in most other populations studied [S29]. A large share of fathers reading this site will be affected. Tritanopia (blue–yellow) is rare.

**Method.** Each colour was simulated with the Machado, Oliveira and Fernandes (2009) physiologically based model at severity 1.0 (full dichromacy), applied in linear RGB [S28]. The authors note that the model's tritan simulation is an approximation. We then measured how far apart each pair of stages stays, as CIEDE2000 colour difference (ΔE₀₀). As a working guide for small marks, a ΔE₀₀ under about 10 is risky and one under about 5 is effectively the same colour.

**Live stage accents:**

| Vision       | coral / cornflower | coral / leaf | coral / mustard | cornflower / leaf | cornflower / mustard | leaf / mustard | Closest pair           |
| ------------ | ------------------ | ------------ | --------------- | ----------------- | -------------------- | -------------- | ---------------------- |
| normal       | 43.2               | 54.1         | 31.0            | 45.4              | 50.9                 | 35.7           | 31.0 coral / mustard   |
| protanopia   | 42.5               | **10.6**     | 24.0            | 44.0              | 52.8                 | 14.0           | 10.6 coral / leaf      |
| deuteranopia | 49.2               | **7.3**      | 15.1            | 42.6              | 57.0                 | 20.9           | **7.3 coral / leaf**   |
| tritanopia   | 69.1               | 52.4         | 18.5            | 10.4              | 61.3                 | 46.6           | 10.4 cornflower / leaf |

Under deuteranopia, Coral becomes `#98893b` and Leaf becomes `#8a8052`: two khaki olives.

**Manual-proposed stage _text_ shades** (`--coral-text` and the others, already in `src/styles.css`):

| Vision       | coral / cornflower | coral / leaf | coral / mustard | cornflower / leaf | cornflower / mustard | leaf / mustard | Closest pair            |
| ------------ | ------------------ | ------------ | --------------- | ----------------- | -------------------- | -------------- | ----------------------- |
| normal       | 41.5               | 50.6         | 22.1            | 42.9              | 44.2                 | 30.0           | 22.1 coral / mustard    |
| protanopia   | 41.1               | 8.6          | **7.5**         | 41.7              | 47.7                 | 9.1            | 7.5 coral / mustard     |
| deuteranopia | 48.0               | 7.5          | **4.2**         | 40.9              | 49.1                 | 8.6            | **4.2 coral / mustard** |
| tritanopia   | 63.0               | 50.0         | 11.2            | 9.7               | 52.5                 | 41.6           | 9.7 cornflower / leaf   |

Darkening the four colours to text grade pulls coral, leaf and mustard towards the same dark olive-brown. Under deuteranopia, Coral Text and Mustard Text become `#7f732b` and `#766915`: indistinguishable. Three of the four stages fall below ΔE₀₀ 10 from another stage.

**Recommended stage accents** (found by a grid search near the live hues. The search kept every colour at 3 : 1 or more on Paper and at least ΔE₀₀ 18 from Rose, fixed stage 2 to the logo's Origin Blue, and maximised the closest pair under all three simulations):

| Stage | Name        | Hex       | On Paper | Protanopia | Deuteranopia | Tritanopia |
| ----- | ----------- | --------- | -------- | ---------- | ------------ | ---------- |
| 1     | Coral       | `#b63c22` | 5.00     | `#5f551e`  | `#7e701c`    | `#c91537`  |
| 2     | Origin Blue | `#386eb0` | 4.55     | `#5073b3`  | `#3f67af`    | `#007d86`  |
| 3     | Teal        | `#24936f` | 3.34     | `#90886d`  | `#817e71`    | `#009389`  |
| 4     | Amber       | `#bb7800` | 3.16     | `#8f7d00`  | `#9e8d07`    | `#cd6766`  |

| Vision       | 1/2  | 1/3  | 1/4      | 2/3      | 2/4  | 3/4      | Closest pair            |
| ------------ | ---- | ---- | -------- | -------- | ---- | -------- | ----------------------- |
| normal       | 43.6 | 57.8 | 25.7     | 36.8     | 49.6 | 40.7     | 25.7 coral / amber      |
| protanopia   | 45.0 | 21.6 | 17.4     | 35.8     | 51.0 | **16.4** | 16.4 teal / amber       |
| deuteranopia | 50.2 | 18.3 | **12.0** | 31.9     | 56.2 | 21.8     | **12.0 coral / amber**  |
| tritanopia   | 64.8 | 62.3 | 14.8     | **11.0** | 57.2 | 53.0     | 11.0 origin blue / teal |

The closest pair improves from 7.3 to 12.0 under deuteranopia, from 10.6 to 16.4 under protanopia, and from 10.4 to 11.0 under tritanopia. All four colours now pass 3 : 1 on Paper, so they are valid for large numerals and markers (SC 1.4.11). Coral and Origin Blue also pass 4.5 : 1. The trade-off is that the hues move: leaf becomes teal and mustard becomes amber. Even the best set is a _support_ for the stage number and name, never a replacement for them. The manual's rule "a stage is never told by colour alone" still applies.

### 6.4 Cognitive load, plain language and dyslexia

- **Reading age.** The NHS writes health content for a reading age of 9 to 11, and allows 11 to 14 for some medical detail. It puts the plain term first and the medical term in brackets [S32]. Many NHS bodies cite 9. CDC's Clear Communication Index goes beyond readability formulas and says pretesting with the audience cannot be replaced. It also says that when English and non-English audiences differ, each version should be scored separately [S33]. WCAG SC 3.1.5 (AAA) asks for a supplement when text needs more than lower-secondary reading ability [S25].
- **What colour can do for cognitive load:** use few colours, give each one a single job, and use the same colour for the same thing everywhere. The recommended palette has one action colour, one emphasis-and-error colour, one wash and four stage colours. Nothing else carries meaning.
- **Dyslexia guidance** (the British Dyslexia Association style guide, as summarised by Dyslexia Scotland and others) [S30]:
  - use dark text on a light background that is not pure white; cream or off-white is suggested. The warm Paper already does this.
  - use sans-serif body text at 12–14 pt or more (print), with roomy line spacing (about 1.5) and larger letter and word spacing.
  - avoid italics and underlining for emphasis; use bold.
  - special "dyslexia fonts" (OpenDyslexic, Dyslexie) are _not_ shown to be better.
- **Eye-tracking evidence:** Rello and Baeza-Yates (2013), with 48 readers with dyslexia, found that sans-serif, monospaced and roman styles beat serif, proportional and italic styles. Italics performed clearly worse, and OpenDyslexic did no better than standard fonts [S31]. **Implication:** Newsreader _Italic_ for long family stories works against these readers. Section 7 recommends roman for anything longer than a pull quote.
- **Interface text:**
  - The live button and label text at 10–12 px in tracked capitals is the opposite of this guidance.
  - The manual already proposes a 16 px body minimum.
  - This page adds: buttons in sentence case at 16 px semibold, caps labels kept to 13 px or more, and the kicker dropped (D5).

### 6.5 Reading on phones in sunlight

Ambient light reflected off the screen adds to the luminance of both the light and the dark pixels, so effective contrast falls as the light gets brighter. Contrast ratio predicts readability better than overall brightness does [Evidence: S34]. One patent example describes a 200-nit LCD with about 300 : 1 contrast in a dark room falling to under 2 : 1 in strong direct sunlight [S34]. Actual readability also depends on the screen's reflectance, which differs from phone to phone [S34].

**Implications:**

- **Do not design to the 4.5 : 1 line.** A colour at 4.3–4.6 : 1 indoors may be the first to disappear outdoors. That is why this page recommends Rose Deep at 6.03 : 1 rather than 5.42 : 1, and Muted Text at 5.52 : 1 rather than 4.97 : 1.
- **Keep body text in Ink (14.12 : 1)**, and keep long passages out of Ink 2.
- **Avoid thin weights and light-on-tint panels** for anything a family must read, such as addresses, times or form labels.
- Generous size helps more than colour: 16 px body, 48 px touch targets.

### 6.6 Dark-mode expectations

- **Evidence:** Piepenbrock et al. (2013) found a _positive-polarity advantage_ (dark text on a light background) for both younger and older adults, and recommended positive polarity for all ages. Follow-up work by the same group links the advantage to display luminance, with smaller pupils giving a sharper image [Evidence: S35].
- **The astigmatism and halation argument** against dark mode is widely repeated, but its sources are mostly blogs with inconsistent prevalence figures. Dark mode does help some people with light sensitivity [S35].
- **Browsers force dark anyway.** Samsung Internet can force a dark rendering on sites. Samsung's developer blog says it respects the `color-scheme` meta tag and CSS property, but forum reports say this depends on the browser version [Practice: S36]. web.dev documents `color-scheme` as the way to declare the schemes a page supports [S36].
- **Conclusion:** users who prefer dark get it from the operating system, and some will get a forced dark rendering in any case. The site should (a) declare `color-scheme: light` (already done in `src/styles.css`) and the matching `<meta name="color-scheme" content="light">`, (b) test on Samsung Internet's force-dark setting, (c) support `forced-colors: active` (Windows contrast themes) by drawing borders and focus outlines with real borders, not only background colours or box-shadows, and (d) keep a verified dark palette in reserve (section 10.3).

---

## 7. Typography across Latin, Spanish and Arabic

### Latin and Spanish

- **Keep the three faces.** Bricolage Grotesque (display), Inter (body) and Newsreader (voice) cover Spanish, including accented capitals and ¿ ¡ (manual, Typography chapter). The pairing matches the benchmark pattern: a humanist or grotesque sans, plus a serif for warmth (section 4).
- **Body: Inter 400 at 16 px or more**, line height about 1.6, 65–75 characters a line (as the manual proposes). Inter's tall x-height suits phones.
- **Quotes:** set family stories and any quotation longer than about 25 words in **Newsreader roman** (upright). Keep Newsreader _Italic_ for short pull quotes of 20 px or more. This follows the italic penalty for dyslexic readers [S31]. Check whether the self-hosted Newsreader includes the roman: the manual lists only the italic as live.
- **Buttons and labels:**
  - set buttons in sentence case, Inter 600, 16 px, in a 48 px tall target;
  - set caps labels at 13 px or more, tracked 0.08–0.1 em, at most four words.

  The live 10–12 px tracked capitals are among the hardest text on the site for low-vision and second-language readers.

- **Spanish text expansion.** W3C guidance, based on IBM figures, says short strings can grow by 200–300 % in translation, falling towards about 130 % for strings over 70 characters [S37].
  - Labels, buttons and kickers are short strings and expand most.
  - Layouts should let text wrap. Avoid fixed-width pills and one-line buttons.
- **Heading case:** Spanish orthography capitalises only the first word of a heading [S38]. Title Case therefore cannot be carried into Spanish. Sentence case can, and it matches the NHS content guide [S39]. See D6.

### Arabic (if right-to-left ships)

None of the three faces has Arabic glyphs (manual, Typography chapter), so Arabic needs a fourth face.

| Option                                 | For                                                                                                                                                                                                                                                                                    | Against                                                                                                                                        |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **IBM Plex Sans Arabic** (recommended) | Designed with an Arabic team (Bold Monday, Khajag Apelian, Wael Morcos) as part of a family built around a Latin grotesque. Seven weights from 100 to 700 on Google Fonts, under the SIL OFL [S41]. Low stroke contrast and open forms suit both Inter (body) and Bricolage (display). | Not variable, so each weight is a separate file. It has its own Latin, so it must be scoped to `:lang(ar)` to stop Plex Latin replacing Inter. |
| **Noto Sans Arabic**                   | Google's pan-script family, with very broad coverage and many weights [S41].                                                                                                                                                                                                           | A more neutral, utilitarian voice than Plex. Fine for body text, plainer for headings.                                                         |
| **Noto Kufi Arabic**                   | Used by Cleveland Clinic Abu Dhabi (sampled). A geometric Kufi style that matches a grotesque display face.                                                                                                                                                                            | Kufi forms are better for headings than for long body text. Use it only as a display partner if Plex headings feel too soft.                   |

**Rules if Arabic ships:**

1. Body and headings in IBM Plex Sans Arabic (400 for body, 600 for headings), set with `:lang(ar)` so Latin brand names inside Arabic text (Neorgana®, Dezawa MuseCells®) stay in Inter or Bricolage.
2. **Match size by eye, not by number.** Many Arabic designs look smaller than Latin at the same font size, and Naskh-style letters need extra line height for ascenders, descenders and dots [S42]. IBM's own scale goes the other way, setting Arabic at 95 % of the Latin size with the same line height [S42], so the right figure depends on the face. Test with real copy. Start at the same size and a line height of 1.8 for body.
3. **No italic Arabic.** For quotations, use Plex Sans Arabic at a larger size, or a Naskh serif, but never a synthesised oblique. The W3C Arabic layout requirements are the reference for justification, numerals and mixed-direction text [S42].
4. **Mirror the layout and the direction-dependent icons**, not the logo. The manual's logical-properties default already allows this.
5. Medical wording needs review by a native-speaking clinician (D17).

---

## 8. Imagery and illustration

### What reassures

- **Documentary, not aspirational.** Real rooms, real named clinicians, daylight, therapy in progress. The manual's Imagery chapter already sets this, and the evidence supports it. Families trust content and source credibility, not polish [S11], and the market they are escaping is full of promotional imagery and testimonials [S15, S16].
- **Documents as images.** The MCI authorisation, a chain-of-custody record and a published paper are the most persuasive pictures this site can show (PRODUCT.md, "Show, don't assert").
- **Families who look like the audience.** That means Mexican, Gulf, European and US families. Their dress, settings and family make-up should be believable for each region; check with the Dubai and Vienna partners before using imagery in their markets.
- **Disability shown as one part of a life.** Holland Bloorview's guidance is that disability should not be the main or only focus of an image. UK government guidance on portraying disability, and the ASA's advice on offence, point the same way [S44].
- **Explanatory illustration** for the protocol and the chain of custody: simple, flat and warm diagrams in the stage colours, with numbers and labels. Illustration should explain. It should not decorate or infantilise. The readers are adults, so avoid cartoon-child styles.

### What alienates

| Avoid                                                              | Why                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Before-and-after pairs, "first steps" or "walking again" sequences | They imply an outcome, which breaks Product Principle 2. They are also the signature of the unproven-clinic market [S15, S16]. GMC guidance says marketing must not exploit patients' vulnerability, and uses a before-and-after advert as its worked example [S43]. |
| Pity framing: a child alone, tearful, in a hospital bed            | Readers recognise "sadvertising" as manipulation. "Inspiration porn" objectifies disabled people for the audience's benefit [S44].                                                                                                                                   |
| Glowing cells, DNA helices, neon "science" on dark blue            | They dramatise instead of documenting, and match the aesthetics of unverified products (manual, Imagery chapter).                                                                                                                                                    |
| Stock "doctors" and stock families                                 | The site's argument is authenticity. A stock photo undermines it the moment someone recognises it.                                                                                                                                                                   |
| Needles and cannulas in close-up, restraint, distress              | They frighten without informing (manual).                                                                                                                                                                                                                            |
| Luxury cues: gold, marble, hotel-style rooms                       | In medical travel they read as price and upselling (section 5).                                                                                                                                                                                                      |

### Consent and ethics

- The GMC requires specific consent for recordings, and consent given for care does not cover publicity. Children who have capacity can consent, but parents should be involved, and where a child lacks capacity the guidance on proxy decisions applies [S43]. Consent must be _recorded_, not only obtained [S43].
- The manual's existing rules match this good practice and should stay:
  - no identifiable child without written consent that names the use, channel and duration;
  - consent can be withdrawn;
  - a child's name never appears, even with consent;
  - strip GPS metadata;
  - compose for privacy (hands, backs, wide frames) rather than blurring.
- **One addition:** for older children and teenagers, also record the child's own assent, in age-appropriate words, alongside the parent's consent. This follows the GMC's emphasis on involving young people who have capacity [S43].
- **Colour treatment of photographs:** neutral and true to the room, warm daylight, no tint. On Paper, give photographs a radius matching the cards and no drop shadow, so they read as documents.

---

## 9. The current palette, colour by colour

| Colour                | Live hex                                | Verdict                 | Reason                                                                                                                                                                                                                                |
| --------------------- | --------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Paper                 | `#f2efe9`                               | **Keep**                | Warm off-white: dyslexia-friendly, avoids "cold clinic" and shroud-white readings, and sets the site apart from blue-on-white hospitals. Ink on it is 14.12 : 1.                                                                      |
| Card                  | `#ffffff`                               | **Keep**                | Raised forms need the extra contrast (Ink 16.21 : 1). The small step from Paper also helps cards read as surfaces.                                                                                                                    |
| Ink                   | `#23201d`                               | **Keep**                | Warm near-black, AAA everywhere. It also serves as the focus ring.                                                                                                                                                                    |
| Ink 2                 | `#4a463f`                               | **Keep**                | AAA on Paper (8.17 : 1). Use it for ledes and secondary text, not for long passages.                                                                                                                                                  |
| Muted                 | `#7a756b`                               | **Keep, new job**       | It fails as small text (3.99 : 1) but is exactly right for borders of inputs and controls (3.99 : 1 on Paper, 4.58 : 1 on Card, both over 3 : 1). It replaces `--line-strong` there.                                                  |
| Muted Text (proposed) | `#6b665d`                               | **Adjust → `#645f56`**  | `#6b665d` measures 4.97 : 1, which passes but has no sunlight margin. `#645f56` gives 5.52 : 1 on Paper and 6.34 : 1 on Card (APCA Lc 72.2), and stays visibly lighter than Ink 2.                                                    |
| Rose                  | `#c25678`                               | **Keep, demote**        | It is the brand's recognisable colour, but white on it fails (4.29 : 1). Keep it for display type of 24 px or more (3.74 : 1) and for illustration, and never use it as a fill with text on it.                                       |
| Rose Deep (proposed)  | `#ad4768`                               | **Adjust → `#a73d61`**  | `#ad4768` passes (5.42 : 1 with white, 4.72 : 1 on Paper) but sits near the line for links. `#a73d61` gives 6.03 : 1 with white, 5.25 : 1 on Paper and 6.03 : 1 on Card, with APCA Lc −84.6 for a white label. It keeps the same hue. |
| Plum                  | `#8c2841`                               | **Keep**                | 7.33 : 1 on Paper and 8.42 : 1 under white. Use it for hover and pressed states and for error text. A deep red reads as "attention" without alarm, and it is not a stage colour.                                                      |
| Pink                  | `#e499ae`                               | **Keep as decoration**  | 1.93 : 1, so never text or a meaningful mark.                                                                                                                                                                                         |
| Coral                 | `#d9503f`                               | **Replace → `#b63c22`** | Confusable with Leaf under deuteranopia (ΔE₀₀ 7.3). The new terracotta passes 5.00 : 1 and is ΔE₀₀ 21 from Rose Deep, so it cannot be mistaken for the action colour.                                                                 |
| Cornflower            | `#4e7fc2`                               | **Replace → `#386eb0`** | Swap it for the logo's Origin Blue. That ties stage 2 to the brand mark, passes 4.55 : 1, and stays distinct from Teal (ΔE₀₀ 11.0 even under tritanopia).                                                                             |
| Leaf                  | `#5d8e4e`                               | **Replace → `#24936f`** | Moving from green to teal takes it out of the red–green confusion axis: ΔE₀₀ 18.3 from Coral under deuteranopia. It passes 3.34 : 1.                                                                                                  |
| Mustard               | `#e8a33d`                               | **Replace → `#bb7800`** | At 1.88 : 1 it fails even for marks. Amber passes 3.16 : 1 and stays ΔE₀₀ 12.0 from Coral under deuteranopia.                                                                                                                         |
| Stage text shades     | `#b8402f` `#3d6aa8` `#4a7740` `#8a5a12` | **Retire**              | Under deuteranopia they collapse to an olive-brown band (closest pair ΔE₀₀ 4.2). Stage names go in Ink, and the stage colour marks only the numeral and the marker.                                                                   |
| Line                  | Ink at 13 %                             | **Keep**                | For decorative dividers only (1.29 : 1).                                                                                                                                                                                              |
| Line strong           | Ink at 25 %                             | **Replace with Muted**  | 1.69 : 1 on Card fails SC 1.4.11 on inputs and buttons.                                                                                                                                                                               |
| Logo colours          | `#1a1c1c` `#5b6060` `#e29d9a` `#386eb0` | **Keep as artwork**     | No change to the mark. Origin Blue also becomes a token, but only for stage 2.                                                                                                                                                        |

---

## 10. Recommendation

### 10.1 Direction in one paragraph

Keep the warm, documentary character: paper, ink and a deep rose. It speaks to all four regions without carrying anyone's flag. It reads as adult and serious next to institutional blue. It is easier on dyslexic readers than stark white, and it sets the site apart from both cold hospital sites and the glossy, dark "science" look of unverified clinics. Make every colour that carries meaning measurable:

- one action colour with sunlight margin;
- one emphasis and error colour;
- grey text that passes with margin;
- borders that pass the non-text rule;
- four stage colours that survive colour blindness and always travel with a number and a name.

### 10.2 Proposed light tokens

Every value below was measured by the appendix script. Status: **keep** = unchanged from live, **adjust** = same hue with a new value, **new** = added, **replace** = new hue.

| Token                                                                | Hex              | Job                                                                                             | Verified contrast                                                    | Status                      |
| -------------------------------------------------------------------- | ---------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------- |
| `--paper`                                                            | `#f2efe9`        | Page ground                                                                                     | Ink 14.12 : 1                                                        | keep                        |
| `--card`                                                             | `#ffffff`        | Forms, cards, dialogs                                                                           | Ink 16.21 : 1                                                        | keep                        |
| `--ink`                                                              | `#23201d`        | Body text, headings, stage names, **focus ring** (2 px outline, 2 px offset)                    | 14.12 : 1 Paper (Lc 93.8); 16.21 : 1 Card                            | keep (new job: focus)       |
| `--ink-2`                                                            | `#4a463f`        | Ledes, secondary text, table cells                                                              | 8.17 : 1 Paper (Lc 82.3); 9.38 : 1 Card                              | keep                        |
| `--muted-text`                                                       | `#645f56`        | Captions, credits, metadata (14 px or more)                                                     | 5.52 : 1 Paper (Lc 72.2); 6.34 : 1 Card                              | adjust (was `#6b665d`)      |
| `--muted`                                                            | `#7a756b`        | Borders of inputs, selects, ghost buttons, the menu button; decoration. Never text under 24 px. | 3.99 : 1 Paper; 4.58 : 1 Card (non-text ≥ 3 : 1)                     | keep (new job)              |
| `--line`                                                             | Ink at 13 %      | Decorative dividers only                                                                        | 1.29 : 1 (decoration)                                                | keep                        |
| `--line-strong`                                                      | → `var(--muted)` | Alias, so existing components pass SC 1.4.11 without edits                                      | as `--muted`                                                         | replace                     |
| `--rose-deep`                                                        | `#a73d61`        | Primary button fill; link text (underlined)                                                     | White on it 6.03 : 1 (Lc −84.6); on Paper 5.25 : 1; on Card 6.03 : 1 | adjust (was `#ad4768`)      |
| `--plum`                                                             | `#8c2841`        | Hover and pressed states of Rose Deep; emphasis; **error text** with icon                       | White on it 8.42 : 1; on Paper 7.33 : 1                              | keep (new job: error)       |
| `--rose`                                                             | `#c25678`        | Brand colour for display type of 24 px or more, illustration, the active-step marker            | 3.74 : 1 Paper (large text and marks only)                           | keep (demoted from buttons) |
| `--pink`                                                             | `#e499ae`        | Decorative tint only                                                                            | 1.93 : 1 (decoration)                                                | keep                        |
| `--rose-wash`                                                        | `#faeef1`        | Background for the outcome disclaimer, consent notes and other callouts                         | Ink on it 14.33 : 1; Rose Deep on it 5.33 : 1                        | new                         |
| `--stage-1` (Coral)                                                  | `#b63c22`        | Stage 1 numeral and marker: Neurological Assessment                                             | 5.00 : 1 Paper; 5.74 : 1 Card                                        | replace (was `#d9503f`)     |
| `--stage-2` (Origin Blue)                                            | `#386eb0`        | Stage 2 numeral and marker: Preparation & Cellular Integration Therapies                        | 4.55 : 1 Paper; 5.22 : 1 Card                                        | replace (was `#4e7fc2`)     |
| `--stage-3` (Teal)                                                   | `#24936f`        | Stage 3 numeral and marker: Regenerative Readiness                                              | 3.34 : 1 Paper; 3.83 : 1 Card (large and marks only)                 | replace (was `#5d8e4e`)     |
| `--stage-4` (Amber)                                                  | `#bb7800`        | Stage 4 numeral and marker: Dezawa MuseCells® Administration                                    | 3.16 : 1 Paper; 3.62 : 1 Card (large and marks only)                 | replace (was `#e8a33d`)     |
| `--coral-text`, `--cornflower-text`, `--leaf-text`, `--mustard-text` | —                | Retired. Stage names are set in Ink.                                                            | —                                                                    | retire                      |

**Usage rules that go with the tokens**

1. Text under 24 px uses only Ink, Ink 2, Muted Text, Rose Deep (links) or Plum (errors).
2. Stage colours mark the numeral (24 px or more) and the marker (a dot, bar or timeline node of at least 3 : 1). The stage name next to them is in Ink. Stages are never told by colour alone.
3. Errors: a Plum sentence plus an icon, with the field border changed to Plum, never colour alone. There is no bright red anywhere.
4. Focus: a 2 px Ink outline with a 2 px offset on every interactive element. It must stay visible in `forced-colors` mode, so draw it with `outline`, not `box-shadow`.
5. The primary button is a Rose Deep fill with a white label in sentence case (16 px, weight 600, 48 px tall). The secondary button is transparent with a Muted border and an Ink label.
6. Links are Rose Deep and underlined. Underlining matters here: Rose Deep against Ink body text is not distinguishable by colour alone.

### 10.3 Dark theme: not at launch, with a reserved palette

**Recommendation: ship light only, and close D16 as "No dark theme for launch; revisit with evidence."**

Reasons:

1. Dark text on light reads better for both younger and older adults [S35]. This audience includes stressed, older and low-vision readers.
2. Warm paper is the brand. A dark version loses the documentary, paper-record quality that carries the "show, don't assert" principle.
3. Each colour that carries meaning would need a second approved, tested value. Photographs, the logo and the certificates also need dark-ground treatments. That cost buys little on a site families read a few times in depth rather than every day.
4. Phone users already have operating-system dark modes and browser force-dark. The useful work is to declare `color-scheme: light`, test the force-dark rendering in Samsung Internet, and support `forced-colors` [S36].

**If D16 is reopened**, this verified draft is ready. It was checked with the same script:

| Token                              | Hex                                     | Check                                                                                                                                  |
| ---------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `--paper` (dark)                   | `#1c1a17`                               | Warm near-black ground, not `#000`                                                                                                     |
| `--card` (dark)                    | `#272420`                               | Raised surface                                                                                                                         |
| `--ink` (dark)                     | `#ece6dc`                               | 13.99 : 1 on ground (Lc −90.7); 12.45 : 1 on surface                                                                                   |
| `--ink-2` (dark)                   | `#c8c0b3`                               | 9.63 : 1 on ground; APCA only Lc −67.7, so use it for text of 18 px or more                                                            |
| `--muted-text` (dark)              | `#aea699`                               | 7.20 : 1 on ground; APCA Lc −53.2, so use it for captions of 16 px or more only                                                        |
| `--muted` (dark)                   | `#857e72`                               | Control borders: 4.32 : 1 on ground, 3.84 : 1 on surface                                                                               |
| `--rose-deep` (dark, "Rose Light") | `#f381a2`                               | Button fill with a `#1c1a17` label at 7.01 : 1; links 7.01 : 1 on ground, 6.23 : 1 on surface                                          |
| Stage 1–4 (dark)                   | `#e0684a` `#5a8ad0` `#4cb894` `#ebb85a` | 5.17, 4.94, 7.10 and 9.54 : 1 on ground. Closest pair under simulation: ΔE₀₀ 13.8 (deuteranopia), 15.9 (protanopia), 11.7 (tritanopia) |

Note: APCA shows that WCAG 2 _overstates_ contrast for light text on dark grounds. Ink 2 and Muted Text pass WCAG comfortably in dark mode but fall well short of APCA's body-text levels. That is one more reason a dark theme needs its own approval rather than an inversion of the light tokens.

### 10.4 Type guidance

| Role                | Face and setting                                                                          | Change from live                                           |
| ------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Display             | Bricolage Grotesque 600, sentence case                                                    | Case only (D6)                                             |
| Body                | Inter 400, 16 px or more, line height about 1.6, 65–75 characters a line                  | Minimum size up from 14.5–15.5 px (as the manual proposes) |
| Button              | Inter 600, 16 px, sentence case, 48 px target                                             | From 10–12 px tracked capitals                             |
| Caps label          | Inter 700, 13 px or more, tracking 0.08–0.1 em, at most four words                        | From 10–11 px                                              |
| Long quotation      | Newsreader **roman**, 18–20 px                                                            | From Newsreader Italic                                     |
| Pull quote          | Newsreader Italic, 20 px or more, under 25 words                                          | Unchanged                                                  |
| Arabic (if shipped) | IBM Plex Sans Arabic 400 and 600, `:lang(ar)`, size matched by eye, line height about 1.8 | New                                                        |

### 10.5 Imagery guidance (additions to the manual's Imagery chapter)

1. Make documents (the authorisation, chain-of-custody records, papers) the hero images of the trust sections.
2. Use explanatory illustrations in the stage colours, with numbers and labels and an adult register. No cartoon children.
3. Represent families from Mexico, the Gulf, Europe and the US. Check regional appropriateness of dress and settings with the partner clinics.
4. Never use before-and-after images, progress sequences, pity framing, glowing cells or luxury cues.
5. Record the child's own assent, as well as the parent's written consent, for older children.

### 10.6 Concrete changes for the open decisions

| Decision                      | Recommended decision                                                                                                                                                                                                                                                                                                                                                                                                 | Manual changes                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **D4 Text-grade colours**     | **Approve with changes.** Muted Text becomes `#645f56` (5.52 : 1), not `#6b665d`. Rose Deep becomes `#a73d61` (6.03 : 1 with white), not `#ad4768`. **Do not approve the four stage-text shades**: under deuteranopia they collapse (ΔE₀₀ 4.2). Stage names are set in Ink. Replace the stage accents with Coral `#b63c22`, Origin Blue `#386eb0`, Teal `#24936f` and Amber `#bb7800`.                               | `manual.data.ts`: update `NEUTRALS` (Muted Text hex), `ACCENTS` (Rose Deep hex), and `STAGE_COLOURS` (new hexes and names; drop the `text` field). Add `Rose Wash`. Change Muted's job to "borders of controls; decoration". Colour chapter: replace the "Text-grade shades for small stage text" proposal with "Stage names are set in Ink"; add the colour-blindness table from section 6.3. |
| **D5 Kicker labels**          | **Drop them.** They repeat the heading, push it down a line on phones, are set in the smallest and hardest type on the site, and, being short strings, grow the most in translation (up to 200–300 %) [S37].                                                                                                                                                                                                         | Typography chapter: change "To decide" to a rule ("No kicker; the heading names the section"). The section-heading example keeps only the "Proposed" version.                                                                                                                                                                                                                                  |
| **D6 Heading case**           | **Sentence case everywhere.** The NHS content guide requires it [S39]. Spanish capitalises only the first word of a heading [S38], so Title Case cannot carry over to Spanish. It also matches the calm voice. Proper nouns and registered marks keep their capitals (Dezawa MuseCells®, MuseCell Innovations®).                                                                                                     | Typography chapter: change "To decide" to a rule. Change the default from "Title Case on the site" to "sentence case on the site, in documents and in posts".                                                                                                                                                                                                                                  |
| **D15 Primary button colour** | **Rose Deep `#a73d61` fill**, white label at 6.03 : 1, and **also enlarge the label**: 16 px, weight 600, sentence case, 48 px tall. Hover and pressed state Plum (8.42 : 1). Ink focus ring. Secondary button: Muted border (4.58 : 1 on Card).                                                                                                                                                                     | Web chapter: the button specification. `src/styles.css`: `--rose-deep: #a73d61`; `--line-strong: var(--muted)`; the `.btn-primary` shadow colour follows Rose Deep.                                                                                                                                                                                                                            |
| **D16 Dark theme**            | **No dark theme at launch.** Keep `color-scheme: light`, add `<meta name="color-scheme" content="light">`, test Samsung Internet force-dark, support `forced-colors: active`. File the draft dark palette (section 10.3) as "reserved, not approved". Revisit only if support requests or user research ask for it.                                                                                                  | Web chapter: change "To decide" to a rule. Add a short "Forced colours and forced dark" subsection. Open decisions: close D16 with the date.                                                                                                                                                                                                                                                   |
| **D17 Translations**          | **Spanish first, Arabic second.** Spanish serves both Mexican clinics and Spanish-speaking US families, and needs no new font. Arabic (RTL) ships when the Dubai offer is confirmed (see D9), with IBM Plex Sans Arabic, a review of medical wording by a native-speaking clinician, and CDC-style separate scoring of each language version [S33]. Until then, English (en-GB) only, built with logical properties. | Typography chapter: replace "To decide: Arabic" with the Plex Sans Arabic rules in section 7. Voice chapter: add "each translation is reviewed by a native-speaking clinician before publishing". Open decisions: D17 becomes "Spanish: decided; Arabic: waiting on D9".                                                                                                                       |

**Two findings for the build that are not open decisions:**

- `--line-strong` currently fails SC 1.4.11 on inputs, the ghost button and the menu button (1.69 : 1). Alias it to `--muted`.
- The live Mustard stage numeral (1.88 : 1) fails as a meaningful mark. This is fixed by D4's new stage colours.

---

## 11. Sources

All accessed 2026-12-06. Benchmark colour values come from the organisations' own sites, downloaded on that date (section 4 lists the URLs).

**Colour psychology and trust**

- **S1** Elliot, A. J. and Maier, M. A. (2014). Color psychology: effects of perceiving color on psychological functioning in humans. _Annual Review of Psychology_ 65: 95–120. https://pubmed.ncbi.nlm.nih.gov/23808916/
- **S2** Elliot, A. J. (2015). Color and psychological functioning: a review of theoretical and empirical work. _Frontiers in Psychology_ 6: 368. https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00368/full
- **S3** Jonauskaite, D. et al. (2020). Universal patterns in color-emotion associations are further shaped by linguistic and geographic proximity. _Psychological Science_ 31(10): 1245–1260. https://biopen.bi.no/bi-xmlui/bitstream/11250/2761614/1/Jonauskaite_etal_2020_PsychScience.pdf
- **S4** Colour–emotion associations, including pink–love, as summarised in a follow-up study in _Psichologija_. https://www.journals.vu.lt/psichologija/en/article/view/34682/33640
- **S5** Labrecque, L. I. and Milne, G. R. (2012). Exciting red and competent blue: the importance of color in marketing. _Journal of the Academy of Marketing Science_ 40: 711–727. https://link.springer.com/doi/10.1007/s11747-010-0245-y
- **S6** Genschow, O., Noll, T., Wänke, M. and Gersbach, R. (2015). Does Baker-Miller pink reduce aggression in prison detention cells? A critical empirical examination. _Psychology, Crime & Law_ 21. https://fis.leuphana.de/de/publications/does-baker-miller-pink-reduce-aggression-in-prison-detention-cell/
- **S7** Singh, S. (2006). Impact of color on marketing. _Management Decision_ 44(6): 783–789. https://www.emeraldinsight.com/doi/abs/10.1108/00251740610673332 . For the earlier, uncited "90 seconds" marketing claim, see https://www.colorcom.com/why-color-matters
- **S8** The impact of color in healthcare environments: a systematic review and research agenda. https://brieflands.com/journals/semj/articles/146676 , and a thematic analysis noting the lack of systematic reviews: https://kwpublications.com/papers_submitted/18092/research-trends-and-status-of-color-design-in-hospitals-a-thematic-analysis.pdf
- **S9** Effects of environmental design on patient outcome: a systematic review (2014). https://pubmed.ncbi.nlm.nih.gov/25303431/
- **S10** Edge, K. J. (2003). Wall color of patient's room: effects on recovery. https://www.brikbase.org/sites/default/files/WALL%20COLOR%20OF%20PATIENT%E2%80%99S%20ROOM-%20EFFECTS%20ON%20RECOVERY.pdf
- **S11** Trust and credibility in web-based health information: a review and agenda for future research (2017). _JMIR_ 19(6): e218. https://pmc.ncbi.nlm.nih.gov/articles/PMC5495972/ ; Sillence, E. et al. Trust and mistrust of online health sites. https://www.semanticscholar.org/paper/Trust-and-mistrust-of-online-health-sites-Sillence-Briggs/07be7606bb170ec43584533f02cc0b3d46198d9e ; Trust between patients and health websites: a review. https://pmc.ncbi.nlm.nih.gov/articles/PMC3266366/
- **S12** Colour preference across cultures: Color preferences are not universal (2013, Himba study). https://pubmed.ncbi.nlm.nih.gov/23148465/ ; Palmer lab, US and Japanese colour preferences (VSS 2009). https://palmerlab.berkeley.edu/pdf/Fushikida-VSS2009.pdf ; Commentary on gender and cultural differences in hue preference (Al-Rasheed replication). https://pmc.ncbi.nlm.nih.gov/articles/PMC4664724/
- **S13** Madden, T. J., Hewett, K. and Roth, M. S. (2000). Managing images in different cultures: a cross-national study of color meanings and preferences. _Journal of International Marketing_ 8(4): 90–107. https://www.econbiz.de/Record/managing-images-in-different-cultures-a-cross-national-study-of-color-meanings-and-preferences/10003785591
- **S14** Blue in healthcare logos. Marketing estimate: https://doctormultimedia.com/medical-logos-blue/ . Academic: Shin and Westland, AIC 2013. https://stephenwestland.co.uk/pdf/shin_westland_AIC2013.pdf

**Audience context**

- **S15** Bell, E. et al. Responding to requests of families for unproven interventions in neurodevelopmental disorders. _Developmental Disabilities Research Reviews_ 17. https://kidsbrainhealth.ca/wp-content/uploads/2018/03/12-03-23-DevDisabilResRev-17-Bell.pdf
- **S16** Turner, L. and Knoepfler, P. (2016). Selling stem cells in the USA: assessing the direct-to-consumer industry. _Cell Stem Cell_ 19(2): 154–157. Reported at https://www.sciencedaily.com/releases/2016/06/160630135852.htm and https://www.kqed.org/futureofyou/197936/hundreds-of-u-s-stem-cell-clinics-offer-questionable-treatment

**Culture**

- **S17** Mexican pink. https://en.wikipedia.org/wiki/Mexican_pink ; ¿Cómo "nació" el color rosa mexicano? https://www.unotv.com/estilo-de-vida/moda/rosa-mexicano-historia-del-color/
- **S18** The color and the meaning: the palette of Día de Los Muertos (UTEP Humanities Collaborative). https://humanitiescollaborative.utep.edu/project-blog/color-meaning
- **S19** Mexican federal palette (#9D2449, #B38E5D, Pantone 465 C) as reproduced in the CONALEP identity guide 2023. https://www.conalep.edu.mx/sites/default/files/2023-02/Gu%C3%ADa%20de%20identidad%20CONALEP%202023.pdf
- **S20** Symbols of Islam. https://en.wikipedia.org/wiki/Symbols_of_Islam ; Flag of the United Arab Emirates. https://en.wikipedia.org/wiki/Flag_of_the_United_Arab_Emirates ; Colors of the Arab world (popular source). https://www.arabamerica.com/colors-of-the-arab-world-meaning-and-symbolism/
- **S21** Islamic funeral. https://en.wikipedia.org/wiki/Islamic_funeral ; Death and dying in the Middle East (BYU Religious Studies Center). https://rsc.byu.edu/deity-death/death-dying-middle-east ; Turn to white: Islamic funeral traditions in Morocco. https://sevenponds.com/?p=44768
- **S22** Pink Caravan. https://en.wikipedia.org/wiki/Pink_Caravan ; WAM, Pink Caravan begins nationwide breast cancer awareness drive. https://www.wam.ae/en/article/c2epg0z-pink-caravan-begins-nationwide-breast-cancer
- **S23** Wellcome Collection, The origins and meanings of pharmacy symbols. https://wellcomecollection.org/stories/the-origins-and-meanings-of-pharmacy-symbols ; Why French pharmacy crosses are always green. https://www.connexionfrance.com/article/Mag/French-Facts/Why-French-pharmacy-crosses-are-always-green
- **S24** ISO 3864 (safety colours). https://en.wikipedia.org/wiki/ISO_3864

**Accessibility**

- **S25** W3C, Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/ . Understanding documents: contrast (minimum) https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ; non-text contrast https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html ; use of color https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html ; target size (minimum) https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html ; reading level https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html
- **S26** APCA documentation (Myndex), Why APCA. https://github.com/Myndex/SAPC-APCA/blob/master/documentation/WhyAPCA.md ; ARC Bronze simple mode. https://a11yreadtech.github.io/ARC/tests/bronze-simple-mode
- **S27** Roselli, A. WCAG3 contrast as of April 2026. https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html ; W3C, WCAG 3 introduction. https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/
- **S28** Machado, G. M., Oliveira, M. M. and Fernandes, L. A. F. (2009). A physiologically-based model for simulation of color vision deficiency. _IEEE TVCG_ 15(6): 1291–1298. https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html ; reference implementation: https://colour.readthedocs.io/en/latest/_modules/colour/blindness/machado2009.html
- **S29** Birch, J. (2012). Worldwide prevalence of red-green color deficiency. https://pubmed.ncbi.nlm.nih.gov/22472762/ ; MedlinePlus, Color vision deficiency. https://medlineplus.gov/genetics/condition/color-vision-deficiency/ ; Global prevalence of congenital CVD among children and adolescents, 1932–2022 (meta-analysis). https://pubmed.ncbi.nlm.nih.gov/40769301/
- **S30** Dyslexia Scotland, Dyslexia-friendly typed formats. https://dyslexiascotland.org.uk/dyslexia-friendly-typed-formats ; BDA Dyslexia Style Guide, as reproduced by Wigan Council. https://www.wigan.gov.uk/Docs/PDF/Business/Professionals/SEN/HEFA/Dyslexia-Style-Guide.pdf
- **S31** Rello, L. and Baeza-Yates, R. (2013). Good fonts for dyslexia. ASSETS '13. https://typeset.io/pdf/good-fonts-for-dyslexia-2debffz8dl.pdf ; summary: https://dyslexiahelp.umich.edu/latest/which-fonts-are-best-dyslexics/
- **S32** NHS digital service manual, Content guide: How we write. https://service-manual.nhs.uk/content/how-we-write
- **S33** CDC Clear Communication Index. https://www.cdc.gov/ccindex/tool ; user guide: https://Cdc.gov/ccindex/pdf/clear-communication-user-guide.pdf
- **S34** Ambient light and display readability: Optimizing mobile display brightness by leveraging human visual perception (CASES 2015). https://www.csl.sri.com/users/jha/papers/cases15.pdf ; Sunlight-readable computing device patent (example figures). https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7427140 ; DisplayMate, Smartphone displays under bright ambient lighting. https://www.displaymate.com/Smartphone_Brightness_ShootOut_1.htm
- **S35** Piepenbrock, C. et al. (2013). Positive display polarity is advantageous for both younger and older adults. _Ergonomics_ 56(7). https://documentacion.fundacionmapfre.org/documentacion/publico/pt/bib/143702.do?format=xml ; Is bright text on a dark background a good idea? (summary of the polarity literature). https://cogsci.nl/blog/is-bright-text-on-a-dark-background-a-good-idea ; halation claims: https://www.boia.org/blog/dark-mode-can-improve-text-readability-but-not-for-everyone and https://www.allaboutvision.com/digital-eye-strain/is-dark-mode-better-for-eyes/
- **S36** Samsung Internet, Dark mode in Samsung Internet. https://developer.samsung.com/internet/blog/en/2020/12/15/dark-mode-in-samsung-internet ; developer forum thread on overrides. https://forum.developer.samsung.com/t/websites-dark-mode-gets-overridden-by-samsung-internets-dark-mode/22937 ; web.dev, Improve dark mode default with color-scheme. https://web.dev/articles/color-scheme

**Typography and language**

- **S37** W3C Internationalization, Text size in translation. https://www.w3.org/International/articles/article-text-size
- **S38** Real Academia Española, _Libro de estilo_: Elementos de titulación. https://www.rae.es/libro-estilo-lengua-española/elementos-de-titulación
- **S39** NHS digital service manual, Formatting and punctuation (sentence case). https://service-manual.nhs.uk/content/formatting-and-punctuation
- **S40** Autism language preferences: Keating, C. et al. (2022). Autism-related language preferences of English-speaking individuals across the globe. https://research.birmingham.ac.uk/files/182723563/Autism_Research_2022_Keating_Autism_related_language_preferences_of_English_speaking_individuals_across_the_globe_A.pdf ; BPS Research Digest. https://www.bps.org.uk/research-digest/what-correct-way-talk-about-autism-there-isnt-one ; Dutch survey (2023). https://link.springer.com/article/10.1007/s10803-023-05903-0
- **S41** IBM Plex Sans Arabic on Google Fonts. https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic/about ; Google Fonts metadata (designers, weights 100–700). https://raw.githubusercontent.com/google/fonts/2796410152d4f9524b68ed46e69c1b60f8e0f7c3/ofl/ibmplexsansarabic/METADATA.pb ; Noto Sans Arabic. https://fonts.google.com/noto/specimen/Noto+Sans+Arabic
- **S42** W3C, Arabic & Persian Layout Requirements. https://www.w3.org/TR/alreq/ ; IBM Design Language, Type scale (Arabic at 95 %). https://www.ibm.com/design/language/typography/type-scale ; Arabic font pairings and sizing (practitioner guide). https://madegooddesigns.com/?p=191981 ; Google Design, Modernizing Arabic typography. https://design.google/library/modernizing-arabic-typography-type-design/
- **S43** GMC, Making and using visual and audio recordings of patients. https://www.gmc-uk.org/professional-standards/the-professional-standards/making-and-using-visual-and-audio-recordings-of-patients/recordings-for-use-in-widely-accessible-public-media---television-radio-internet-print ; GMC, 0–18 years guidance. https://www.gmc-uk.org/guidance/ethical_guidance/children_guidance_index.asp ; note on recording consent for clinical photographs (_Journal of Visual Communication in Medicine_). https://informahealthcare.com/doi/abs/10.1080/01405110600863365
- **S44** Disability representation: Holland Bloorview, How to have authentic representation in your advertising. https://deareverybody.hollandbloorview.ca/learn/tips-and-tools/how-to-have-authentic-representation-in-your-advertising/ ; GOV.UK, Inclusive communication: portraying disability. https://www.gov.uk/government/publications/inclusive-communication/portraying-disability ; ASA, Offence: disability. https://www.asa.org.uk/advice-online/offence-disability.html ; Inspiration porn. https://en.wikipedia.org/wiki/Inspiration_porn

**Methods**

- OKLab and OKLCH: Ottosson, B. (2020). A perceptual color space for image processing. https://bottosson.github.io/posts/oklab/
- CIEDE2000: Sharma, G., Wu, W. and Dalal, E. N. (2005). The CIEDE2000 color-difference formula. https://hajim.rochester.edu/ece/sites/gsharma/ciede2000/

**Benchmark sites sampled** (home page plus linked CSS): https://www.gosh.nhs.uk · https://www.evelinalondon.nhs.uk · https://www.childrenshospital.org · https://www.cincinnatichildrens.org · https://www.sickkids.ca · https://www.clevelandclinicabudhabi.ae · https://www.sidra.org · https://www.himfg.edu.mx · https://teleton.org · https://www.sjdhospitalbarcelona.org · https://www.stjude.org · https://www.shrinerschildrens.org · https://www.kennedykrieger.org · https://my.clevelandclinic.org · https://www.bumrungrad.com/en · https://pediatrics.neorgana.com . Refused (HTTP 403): https://www.chop.edu · https://www.mayoclinic.org · https://www.hopkinsmedicine.org/international · https://www.nicklauschildrens.org

---

## Appendix: the audit script and its output

The numbers in this page come from two small Python files with no dependencies, run with Python 3.14 on 2026-12-06. `colourlib.py` implements:

- WCAG 2.x relative luminance and contrast ratio;
- APCA-W3 0.0.98G-4g, checked against the reference values Lc 63.1 for `#888` on `#fff` and Lc −68.5 for `#fff` on `#888`;
- the Machado et al. (2009) severity-1.0 matrices in linear RGB;
- OKLab and OKLCH;
- CIEDE2000, checked against the reference value of 86.6 for pure red against pure green.

`audit.py` prints the tables. To reproduce, save both files in one folder and run `python3 audit.py`.

The grid search that picked the stage colours used the same library. It held stage 2 at Origin Blue, searched OKLCH lightness from 0.40 to 0.66, chroma from 0.08 to 0.17 and hues near the live ones, kept every candidate at 3 : 1 or more on Paper and at least ΔE₀₀ 18 from Rose, and maximised the smallest pairwise ΔE₀₀ across the three simulations. The final values were then rounded by hand and re-measured below.

<details><summary><code>colourlib.py</code></summary>

```python
"""Small, dependency-free colour maths: WCAG 2.x contrast, APCA-W3 0.0.98G-4g,
Machado et al. (2009) CVD simulation (severity 1.0), OKLab/OKLCH, CIEDE2000."""
import math

def hex2rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4))
def rgb2hex(c):
    return '#' + ''.join(f'{max(0,min(255,round(v*255))):02x}' for v in c)
def lin(v):  # sRGB EOTF (IEC 61966-2-1)
    return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
def delin(v):
    v = max(0.0, min(1.0, v))
    return v * 12.92 if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055

# --- WCAG 2.2 relative luminance and contrast ratio (SC 1.4.3 / 1.4.11) ---
def rel_lum(h):
    r, g, b = (lin(v) for v in hex2rgb(h)); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def wcag(a, b):
    la, lb = sorted((rel_lum(a), rel_lum(b)), reverse=True); return (la + 0.05) / (lb + 0.05)

# --- APCA-W3 0.0.98G-4g (Myndex). Returns Lc; positive = dark text on light bg ---
def _apca_y(h):
    r, g, b = hex2rgb(h)
    y = 0.2126729 * r ** 2.4 + 0.7151522 * g ** 2.4 + 0.0721750 * b ** 2.4
    return y + (0.022 - y) ** 1.414 if y < 0.022 else y
def apca(text, bg):
    yt, yb = _apca_y(text), _apca_y(bg)
    if abs(yb - yt) < 0.0005: return 0.0
    if yb > yt:
        s = (yb ** 0.56 - yt ** 0.57) * 1.14
        return 0.0 if s < 0.1 else (s - 0.027) * 100
    s = (yb ** 0.65 - yt ** 0.62) * 1.14
    return 0.0 if s > -0.1 else (s + 0.027) * 100

# --- Machado, Oliveira & Fernandes 2009, severity 1.0, applied in linear RGB ---
MACHADO = {
 'protanopia':   [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
 'deuteranopia': [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
 'tritanopia':   [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
}
def simulate(h, kind):
    l = [lin(v) for v in hex2rgb(h)]; m = MACHADO[kind]
    return rgb2hex([delin(sum(m[i][j] * l[j] for j in range(3))) for i in range(3)])

# --- OKLab / OKLCH (Ottosson 2020) ---
def to_oklab(h):
    r, g, b = (lin(v) for v in hex2rgb(h))
    l = 0.4122214708*r + 0.5363325363*g + 0.0514459929*b
    m = 0.2119034982*r + 0.6806995451*g + 0.1073969566*b
    s = 0.0883024619*r + 0.2817188376*g + 0.6299787005*b
    l, m, s = (math.copysign(abs(x) ** (1/3), x) for x in (l, m, s))
    return (0.2104542553*l + 0.7936177850*m - 0.0040720468*s,
            1.9779984951*l - 2.4285922050*m + 0.4505937099*s,
            0.0259040371*l + 0.7827717662*m - 0.8086757660*s)
def from_oklab(L, a, b):
    l = (L + 0.3963377774*a + 0.2158037573*b) ** 3
    m = (L - 0.1055613458*a - 0.0638541728*b) ** 3
    s = (L - 0.0894841775*a - 1.2914855480*b) ** 3
    rgb = (4.0767416621*l - 3.3077115913*m + 0.2309699292*s,
           -1.2684380046*l + 2.6097574011*m - 0.3413193965*s,
           -0.0041960863*l - 0.7034186147*m + 1.7076147010*s)
    return rgb2hex([delin(v) for v in rgb])
def oklch(h):
    L, a, b = to_oklab(h); return L, math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360
def from_oklch(L, C, H):
    return from_oklab(L, C * math.cos(math.radians(H)), C * math.sin(math.radians(H)))

def darken_to(h, bg, target, lighter=False):
    """Move OKLCH lightness (hue and chroma kept) until WCAG contrast vs bg >= target."""
    L, C, H = oklch(h)
    for i in range(1000):
        cand = from_oklch(L, C, H)
        if wcag(cand, bg) >= target: return cand
        L += 0.001 if lighter else -0.001
    return cand

# --- CIEDE2000 via CIELAB (D65) ---
def to_lab(h):
    r, g, b = (lin(v) for v in hex2rgb(h))
    X = (0.4124564*r + 0.3575761*g + 0.1804375*b) / 0.95047
    Y = (0.2126729*r + 0.7151522*g + 0.0721750*b)
    Z = (0.0193339*r + 0.1191920*g + 0.9503041*b) / 1.08883
    f = lambda t: t ** (1/3) if t > 216/24389 else (24389/27*t + 16) / 116
    fx, fy, fz = f(X), f(Y), f(Z)
    return 116*fy - 16, 500*(fx - fy), 200*(fy - fz)
def de2000(h1, h2):
    L1, a1, b1 = to_lab(h1); L2, a2, b2 = to_lab(h2)
    C1, C2 = math.hypot(a1, b1), math.hypot(a2, b2); Cb = (C1 + C2) / 2
    G = 0.5 * (1 - math.sqrt(Cb**7 / (Cb**7 + 25**7)))
    a1p, a2p = a1*(1+G), a2*(1+G)
    C1p, C2p = math.hypot(a1p, b1), math.hypot(a2p, b2)
    h1p = math.degrees(math.atan2(b1, a1p)) % 360; h2p = math.degrees(math.atan2(b2, a2p)) % 360
    dL, dC = L2 - L1, C2p - C1p
    dh = 0 if C1p*C2p == 0 else (h2p - h1p if abs(h2p-h1p) <= 180 else h2p - h1p - 360 if h2p > h1p else h2p - h1p + 360)
    dH = 2*math.sqrt(C1p*C2p)*math.sin(math.radians(dh/2))
    Lb, Cbp = (L1+L2)/2, (C1p+C2p)/2
    if C1p*C2p == 0: hb = h1p + h2p
    elif abs(h1p-h2p) <= 180: hb = (h1p+h2p)/2
    else: hb = (h1p+h2p+360)/2 if h1p+h2p < 360 else (h1p+h2p-360)/2
    T = 1 - 0.17*math.cos(math.radians(hb-30)) + 0.24*math.cos(math.radians(2*hb)) + 0.32*math.cos(math.radians(3*hb+6)) - 0.20*math.cos(math.radians(4*hb-63))
    dT = 30*math.exp(-((hb-275)/25)**2); Rc = 2*math.sqrt(Cbp**7/(Cbp**7+25**7))
    Sl = 1 + 0.015*(Lb-50)**2/math.sqrt(20+(Lb-50)**2); Sc = 1 + 0.045*Cbp; Sh = 1 + 0.015*Cbp*T
    Rt = -math.sin(math.radians(2*dT))*Rc
    return math.sqrt((dL/Sl)**2 + (dC/Sc)**2 + (dH/Sh)**2 + Rt*(dC/Sc)*(dH/Sh))
```

</details>

<details><summary><code>audit.py</code></summary>

```python
"""Audit of the Neorgana Pediatrics palette (live vs proposed). Prints markdown tables."""
from colourlib import *
import itertools
PAPER, CARD, WHITE = '#f2efe9', '#ffffff', '#ffffff'
def g(r):  return 'AAA' if r >= 7 else 'AA' if r >= 4.5 else 'AA large / UI' if r >= 3 else 'fail'
def row(cells): print('| ' + ' | '.join(cells) + ' |')

print('### A. Live palette: WCAG 2.2 ratio and APCA Lc\n')
row(['Token', 'Hex', 'on Paper', 'on Card', 'White text on it', 'APCA Lc on Paper', 'APCA Lc white on it'])
row(['---'] * 7)
LIVE = [('ink', '#23201d'), ('ink-2', '#4a463f'), ('muted', '#7a756b'), ('rose', '#c25678'), ('plum', '#8c2841'),
        ('pink', '#e499ae'), ('coral', '#d9503f'), ('cornflower', '#4e7fc2'), ('leaf', '#5d8e4e'), ('mustard', '#e8a33d'),
        ('logo blush', '#e29d9a'), ('logo origin blue', '#386eb0')]
for n, h in LIVE:
    a, b, w = wcag(h, PAPER), wcag(h, CARD), wcag(WHITE, h)
    row([n, f'`{h}`', f'{a:.2f} ({g(a)})', f'{b:.2f} ({g(b)})', f'{w:.2f} ({g(w)})', f'{apca(h, PAPER):.1f}', f'{apca(WHITE, h):.1f}'])

def cvd_table(title, st, bg=PAPER, bgname='Paper'):
    print(f'\n### {title}\n')
    kinds = ['protanopia', 'deuteranopia', 'tritanopia']
    row(['Stage', 'Hex', f'on {bgname}'] + [f'{k} sim.' for k in kinds]); row(['---'] * 6)
    for n, h in st.items():
        row([n, f'`{h}`', f'{wcag(h, bg):.2f}'] + [f'`{simulate(h, k)}`' for k in kinds])
    print('\nPairwise CIEDE2000 between stages (smaller = harder to tell apart):\n')
    pairs = list(itertools.combinations(st, 2))
    row(['Vision'] + [f'{a}/{b}' for a, b in pairs] + ['Closest pair']); row(['---'] * (len(pairs) + 2))
    for k in ['normal'] + kinds:
        sim = {n: (h if k == 'normal' else simulate(h, k)) for n, h in st.items()}
        ds = [de2000(sim[a], sim[b]) for a, b in pairs]
        i = min(range(len(ds)), key=ds.__getitem__)
        row([k] + [f'{d:.1f}' for d in ds] + [f'**{ds[i]:.1f}** {pairs[i][0]}/{pairs[i][1]}'])

cvd_table('B. Live stage accents under simulated colour-vision deficiency',
          {'1 coral': '#d9503f', '2 cornflower': '#4e7fc2', '3 leaf': '#5d8e4e', '4 mustard': '#e8a33d'})
cvd_table('C. Manual-proposed stage *text* shades under simulation',
          {'1 coral text': '#b8402f', '2 cornflower text': '#3d6aa8', '3 leaf text': '#4a7740', '4 mustard text': '#8a5a12'})
cvd_table('D. Recommended stage accents under simulation',
          {'1 coral': '#b63c22', '2 origin blue': '#386eb0', '3 teal': '#24936f', '4 amber': '#bb7800'})

print('\n### E. Recommended light tokens: verified pairs\n')
row(['Pair', 'WCAG ratio', 'Grade', 'APCA Lc']); row(['---'] * 4)
PAIRS = [('Ink on Paper', '#23201d', PAPER), ('Ink on Card', '#23201d', CARD), ('Ink 2 on Paper', '#4a463f', PAPER),
         ('Ink 2 on Card', '#4a463f', CARD), ('Muted Text on Paper', '#645f56', PAPER), ('Muted Text on Card', '#645f56', CARD),
         ('Muted (borders) on Paper', '#7a756b', PAPER), ('Muted (borders) on Card', '#7a756b', CARD),
         ('White on Rose Deep (button)', WHITE, '#a73d61'), ('Rose Deep on Paper (link)', '#a73d61', PAPER),
         ('Rose Deep on Card (link)', '#a73d61', CARD), ('White on Plum (hover)', WHITE, '#8c2841'),
         ('Plum on Paper (emphasis, error)', '#8c2841', PAPER), ('Rose on Paper (display 24px+)', '#c25678', PAPER),
         ('Ink on Rose Wash', '#23201d', '#faeef1'), ('Rose Deep on Rose Wash', '#a73d61', '#faeef1'),
         ('Ink focus ring on Paper', '#23201d', PAPER), ('Live line-strong (ink 25%) on Card = #c8c7c6', '#c8c7c6', CARD),
         ('Coral (stage 1) on Paper', '#b63c22', PAPER), ('Origin Blue (stage 2) on Paper', '#386eb0', PAPER),
         ('Teal (stage 3) on Paper', '#24936f', PAPER), ('Amber (stage 4) on Paper', '#bb7800', PAPER),
         ('Coral (stage 1) on Card', '#b63c22', CARD), ('Origin Blue (stage 2) on Card', '#386eb0', CARD),
         ('Teal (stage 3) on Card', '#24936f', CARD), ('Amber (stage 4) on Card', '#bb7800', CARD)]
for n, f, b in PAIRS:
    r = wcag(f, b); row([n, f'{r:.2f}', g(r), f'{apca(f, b):.1f}'])

print('\n### F. Draft dark tokens: verified pairs\n')
DG, DS = '#1c1a17', '#272420'
row(['Pair', 'WCAG ratio', 'Grade', 'APCA Lc']); row(['---'] * 4)
DP = [('Text on Ground', '#ece6dc', DG), ('Text on Surface', '#ece6dc', DS), ('Text 2 on Ground', '#c8c0b3', DG),
      ('Text 2 on Surface', '#c8c0b3', DS), ('Muted Text on Ground', '#aea699', DG), ('Muted Text on Surface', '#aea699', DS),
      ('Ground text on Rose Light (button)', DG, '#f381a2'), ('Rose Light on Ground (link)', '#f381a2', DG),
      ('Rose Light on Surface (link)', '#f381a2', DS), ('Focus ring (Text) on Ground', '#ece6dc', DG), ('Control border on Ground', '#857e72', DG), ('Control border on Surface', '#857e72', DS),
      ('Coral dark on Ground', '#e0684a', DG), ('Blue dark on Ground', '#5a8ad0', DG),
      ('Teal dark on Ground', '#4cb894', DG), ('Amber dark on Ground', '#ebb85a', DG)]
for n, f, b in DP:
    r = wcag(f, b); row([n, f'{r:.2f}', g(r), f'{apca(f, b):.1f}'])
cvd_table('G. Draft dark stage accents under simulation (against Ground)',
          {'1 coral': '#e0684a', '2 blue': '#5a8ad0', '3 teal': '#4cb894', '4 amber': '#ebb85a'}, DG, 'Ground')
```

</details>

### Output of `python3 audit.py` (2026-12-06)

#### A. Live palette: WCAG 2.2 ratio and APCA Lc

| Token            | Hex       | on Paper             | on Card              | White text on it     | APCA Lc on Paper | APCA Lc white on it |
| ---------------- | --------- | -------------------- | -------------------- | -------------------- | ---------------- | ------------------- |
| ink              | `#23201d` | 14.12 (AAA)          | 16.21 (AAA)          | 16.21 (AAA)          | 93.8             | -105.7              |
| ink-2            | `#4a463f` | 8.17 (AAA)           | 9.38 (AAA)           | 9.38 (AAA)           | 82.3             | -96.0               |
| muted            | `#7a756b` | 3.99 (AA large / UI) | 4.58 (AA)            | 4.58 (AA)            | 62.5             | -77.3               |
| rose             | `#c25678` | 3.74 (AA large / UI) | 4.29 (AA large / UI) | 4.29 (AA large / UI) | 59.7             | -74.6               |
| plum             | `#8c2841` | 7.33 (AAA)           | 8.42 (AAA)           | 8.42 (AAA)           | 78.7             | -92.7               |
| pink             | `#e499ae` | 1.93 (fail)          | 2.22 (fail)          | 2.22 (fail)          | 34.2             | -48.3               |
| coral            | `#d9503f` | 3.54 (AA large / UI) | 4.06 (AA large / UI) | 4.06 (AA large / UI) | 57.5             | -72.4               |
| cornflower       | `#4e7fc2` | 3.56 (AA large / UI) | 4.09 (AA large / UI) | 4.09 (AA large / UI) | 58.5             | -73.4               |
| leaf             | `#5d8e4e` | 3.36 (AA large / UI) | 3.86 (AA large / UI) | 3.86 (AA large / UI) | 56.6             | -71.4               |
| mustard          | `#e8a33d` | 1.88 (fail)          | 2.16 (fail)          | 2.16 (fail)          | 32.8             | -46.8               |
| logo blush       | `#e29d9a` | 1.92 (fail)          | 2.21 (fail)          | 2.21 (fail)          | 33.9             | -48.1               |
| logo origin blue | `#386eb0` | 4.55 (AA)            | 5.22 (AA)            | 5.22 (AA)            | 66.2             | -81.0               |

#### B. Live stage accents under simulated colour-vision deficiency

| Stage        | Hex       | on Paper | protanopia sim. | deuteranopia sim. | tritanopia sim. |
| ------------ | --------- | -------- | --------------- | ----------------- | --------------- |
| 1 coral      | `#d9503f` | 3.54     | `#766b3c`       | `#98893b`         | `#ee2e4d`       |
| 2 cornflower | `#4e7fc2` | 3.56     | `#6384c5`       | `#5479c1`         | `#008e97`       |
| 3 leaf       | `#5d8e4e` | 3.36     | `#928549`       | `#8a8052`         | `#5a8a7f`       |
| 4 mustard    | `#e8a33d` | 1.88     | `#bba72f`       | `#ccb740`         | `#fc918e`       |

Pairwise CIEDE2000 between stages (smaller = harder to tell apart):

| Vision       | 1 coral/2 cornflower | 1 coral/3 leaf | 1 coral/4 mustard | 2 cornflower/3 leaf | 2 cornflower/4 mustard | 3 leaf/4 mustard | Closest pair                 |
| ------------ | -------------------- | -------------- | ----------------- | ------------------- | ---------------------- | ---------------- | ---------------------------- |
| normal       | 43.2                 | 54.1           | 31.0              | 45.4                | 50.9                   | 35.7             | **31.0** 1 coral/4 mustard   |
| protanopia   | 42.5                 | 10.6           | 24.0              | 44.0                | 52.8                   | 14.0             | **10.6** 1 coral/3 leaf      |
| deuteranopia | 49.2                 | 7.3            | 15.1              | 42.6                | 57.0                   | 20.9             | **7.3** 1 coral/3 leaf       |
| tritanopia   | 69.1                 | 52.4           | 18.5              | 10.4                | 61.3                   | 46.6             | **10.4** 2 cornflower/3 leaf |

#### C. Manual-proposed stage _text_ shades under simulation

| Stage             | Hex       | on Paper | protanopia sim. | deuteranopia sim. | tritanopia sim. |
| ----------------- | --------- | -------- | --------------- | ----------------- | --------------- |
| 1 coral text      | `#b8402f` | 4.80     | `#62582c`       | `#7f732b`         | `#ca203d`       |
| 2 cornflower text | `#3d6aa8` | 4.78     | `#4f6fab`       | `#4064a7`         | `#007881`       |
| 3 leaf text       | `#4a7740` | 4.57     | `#7a6f3c`       | `#736b43`         | `#47746a`       |
| 4 mustard text    | `#8a5a12` | 5.15     | `#6a5d02`       | `#766915`         | `#974e4d`       |

Pairwise CIEDE2000 between stages (smaller = harder to tell apart):

| Vision       | 1 coral text/2 cornflower text | 1 coral text/3 leaf text | 1 coral text/4 mustard text | 2 cornflower text/3 leaf text | 2 cornflower text/4 mustard text | 3 leaf text/4 mustard text | Closest pair                          |
| ------------ | ------------------------------ | ------------------------ | --------------------------- | ----------------------------- | -------------------------------- | -------------------------- | ------------------------------------- |
| normal       | 41.5                           | 50.6                     | 22.1                        | 42.9                          | 44.2                             | 30.0                       | **22.1** 1 coral text/4 mustard text  |
| protanopia   | 41.1                           | 8.6                      | 7.5                         | 41.7                          | 47.7                             | 9.1                        | **7.5** 1 coral text/4 mustard text   |
| deuteranopia | 48.0                           | 7.5                      | 4.2                         | 40.9                          | 49.1                             | 8.6                        | **4.2** 1 coral text/4 mustard text   |
| tritanopia   | 63.0                           | 50.0                     | 11.2                        | 9.7                           | 52.5                             | 41.6                       | **9.7** 2 cornflower text/3 leaf text |

#### D. Recommended stage accents under simulation

| Stage         | Hex       | on Paper | protanopia sim. | deuteranopia sim. | tritanopia sim. |
| ------------- | --------- | -------- | --------------- | ----------------- | --------------- |
| 1 coral       | `#b63c22` | 5.00     | `#5f551e`       | `#7e701c`         | `#c91537`       |
| 2 origin blue | `#386eb0` | 4.55     | `#5073b3`       | `#3f67af`         | `#007d86`       |
| 3 teal        | `#24936f` | 3.34     | `#90886d`       | `#817e71`         | `#009389`       |
| 4 amber       | `#bb7800` | 3.16     | `#8f7d00`       | `#9e8d07`         | `#cd6766`       |

Pairwise CIEDE2000 between stages (smaller = harder to tell apart):

| Vision       | 1 coral/2 origin blue | 1 coral/3 teal | 1 coral/4 amber | 2 origin blue/3 teal | 2 origin blue/4 amber | 3 teal/4 amber | Closest pair                  |
| ------------ | --------------------- | -------------- | --------------- | -------------------- | --------------------- | -------------- | ----------------------------- |
| normal       | 43.6                  | 57.8           | 25.7            | 36.8                 | 49.6                  | 40.7           | **25.7** 1 coral/4 amber      |
| protanopia   | 45.0                  | 21.6           | 17.4            | 35.8                 | 51.0                  | 16.4           | **16.4** 3 teal/4 amber       |
| deuteranopia | 50.2                  | 18.3           | 12.0            | 31.9                 | 56.2                  | 21.8           | **12.0** 1 coral/4 amber      |
| tritanopia   | 64.8                  | 62.3           | 14.8            | 11.0                 | 57.2                  | 53.0           | **11.0** 2 origin blue/3 teal |

#### E. Recommended light tokens: verified pairs

| Pair                                         | WCAG ratio | Grade         | APCA Lc |
| -------------------------------------------- | ---------- | ------------- | ------- |
| Ink on Paper                                 | 14.12      | AAA           | 93.8    |
| Ink on Card                                  | 16.21      | AAA           | 103.2   |
| Ink 2 on Paper                               | 8.17       | AAA           | 82.3    |
| Ink 2 on Card                                | 9.38       | AAA           | 91.7    |
| Muted Text on Paper                          | 5.52       | AA            | 72.2    |
| Muted Text on Card                           | 6.34       | AA            | 81.6    |
| Muted (borders) on Paper                     | 3.99       | AA large / UI | 62.5    |
| Muted (borders) on Card                      | 4.58       | AA            | 71.8    |
| White on Rose Deep (button)                  | 6.03       | AA            | -84.6   |
| Rose Deep on Paper (link)                    | 5.25       | AA            | 70.0    |
| Rose Deep on Card (link)                     | 6.03       | AA            | 79.4    |
| White on Plum (hover)                        | 8.42       | AAA           | -92.7   |
| Plum on Paper (emphasis, error)              | 7.33       | AAA           | 78.7    |
| Rose on Paper (display 24px+)                | 3.74       | AA large / UI | 59.7    |
| Ink on Rose Wash                             | 14.33      | AAA           | 94.7    |
| Rose Deep on Rose Wash                       | 5.33       | AA            | 70.9    |
| Ink focus ring on Paper                      | 14.12      | AAA           | 93.8    |
| Live line-strong (ink 25%) on Card = #c8c7c6 | 1.69       | fail          | 30.0    |
| Coral (stage 1) on Paper                     | 5.00       | AA            | 68.3    |
| Origin Blue (stage 2) on Paper               | 4.55       | AA            | 66.2    |
| Teal (stage 3) on Paper                      | 3.34       | AA large / UI | 56.1    |
| Amber (stage 4) on Paper                     | 3.16       | AA large / UI | 54.1    |
| Coral (stage 1) on Card                      | 5.74       | AA            | 77.7    |
| Origin Blue (stage 2) on Card                | 5.22       | AA            | 75.6    |
| Teal (stage 3) on Card                       | 3.83       | AA large / UI | 65.4    |
| Amber (stage 4) on Card                      | 3.62       | AA large / UI | 63.4    |

#### F. Draft dark tokens: verified pairs

| Pair                               | WCAG ratio | Grade         | APCA Lc |
| ---------------------------------- | ---------- | ------------- | ------- |
| Text on Ground                     | 13.99      | AAA           | -90.7   |
| Text on Surface                    | 12.45      | AAA           | -89.2   |
| Text 2 on Ground                   | 9.63       | AAA           | -67.7   |
| Text 2 on Surface                  | 8.57       | AAA           | -66.3   |
| Muted Text on Ground               | 7.20       | AAA           | -53.2   |
| Muted Text on Surface              | 6.41       | AA            | -51.7   |
| Ground text on Rose Light (button) | 7.01       | AAA           | 53.9    |
| Rose Light on Ground (link)        | 7.01       | AAA           | -52.3   |
| Rose Light on Surface (link)       | 6.23       | AA            | -50.9   |
| Focus ring (Text) on Ground        | 13.99      | AAA           | -90.7   |
| Control border on Ground           | 4.32       | AA large / UI | -32.8   |
| Control border on Surface          | 3.84       | AA large / UI | -31.3   |
| Coral dark on Ground               | 5.17       | AA            | -39.9   |
| Blue dark on Ground                | 4.94       | AA            | -37.8   |
| Teal dark on Ground                | 7.10       | AAA           | -52.8   |
| Amber dark on Ground               | 9.54       | AAA           | -67.4   |

#### G. Draft dark stage accents under simulation (against Ground)

| Stage   | Hex       | on Ground | protanopia sim. | deuteranopia sim. | tritanopia sim. |
| ------- | --------- | --------- | --------------- | ----------------- | --------------- |
| 1 coral | `#e0684a` | 5.17      | `#887c47`       | `#a59647`         | `#f55061`       |
| 2 blue  | `#5a8ad0` | 4.94      | `#6d8fd3`       | `#5e84cf`         | `#009aa3`       |
| 3 teal  | `#4cb894` | 7.10      | `#b4ac92`       | `#a4a196`         | `#03b9ae`       |
| 4 amber | `#ebb85a` | 9.54      | `#cdb851`       | `#d9c55d`         | `#fea9a3`       |

Pairwise CIEDE2000 between stages (smaller = harder to tell apart):

| Vision       | 1 coral/2 blue | 1 coral/3 teal | 1 coral/4 amber | 2 blue/3 teal | 2 blue/4 amber | 3 teal/4 amber | Closest pair             |
| ------------ | -------------- | -------------- | --------------- | ------------- | -------------- | -------------- | ------------------------ |
| normal       | 42.9           | 56.2           | 29.9            | 36.6          | 50.8           | 36.0           | **29.9** 1 coral/4 amber |
| protanopia   | 43.6           | 17.8           | 20.8            | 35.5          | 51.9           | 15.9           | **15.9** 3 teal/4 amber  |
| deuteranopia | 49.7           | 17.9           | 13.8            | 30.7          | 55.8           | 22.6           | **13.8** 1 coral/4 amber |
| tritanopia   | 69.1           | 64.8           | 18.7            | 11.7          | 48.1           | 51.3           | **11.7** 2 blue/3 teal   |
