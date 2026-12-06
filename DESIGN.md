---
name: Neorgana Paediatric NeuroRegeneration
description: Daylight. A white, calm clinical site where the documentation is the loudest thing on the page.
mode: persuade (home and programme pages); read (legal, glossary, FAQ)
replaces: counted-thread, rejected by the client as old and ugly on 6 December 2026
seed: seed:32ce18e4ababfa57
colors:
  paper: '#ffffff'
  wash: '#f3f6fa'
  ink: '#14181d'
  ink-2: '#434b56'
  muted-text: '#5d6672'
  muted: '#8791a0'
  line: '#14181d1a'
  action: '#386eb0'
  action-deep: '#2b5a96'
  action-dark: '#1f4576'
  action-wash: '#eaf1f9'
  rose: '#e29d9a'
  rose-wash: '#fbf1f0'
  field: '#14181d'
  on-field: '#ffffff'
  on-field-2: '#b9c2ce'
  field-accent: '#a9c8ec'
  ok: '#1f7a5c'
  ok-wash: '#e6f3ee'
  pending: '#a8690a'
  pending-wash: '#fbf1dd'
  danger: '#b3261e'
  danger-wash: '#fbecea'
  stage-1: '#dc8f8c'
  stage-2: '#b583a4'
  stage-3: '#7d7bb1'
  stage-4: '#386eb0'
typography:
  display:
    fontFamily: 'Host Grotesk, system-ui, sans-serif'
    fontSize: '5rem'
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: '-0.035em'
  headline:
    fontFamily: 'Host Grotesk, system-ui, sans-serif'
    fontSize: '3.75rem'
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: '-0.03em'
  title:
    fontFamily: 'Host Grotesk, system-ui, sans-serif'
    fontSize: '2.75rem'
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  subtitle:
    fontFamily: 'Host Grotesk, system-ui, sans-serif'
    fontSize: '1.375rem'
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: '-0.012em'
  lede:
    fontFamily: 'Inter, system-ui, sans-serif'
    fontSize: '1.25rem'
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: 'Inter, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'cv11', 'ss03'"
  label:
    fontFamily: 'Inter, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 550
    lineHeight: 1.25
    letterSpacing: '-0.005em'
  small:
    fontFamily: 'Inter, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.6
rounded:
  s: '10px'
  field: '12px'
  md: '16px'
  l: '24px'
  xl: '2.5rem'
  pill: '999px'
spacing:
  sheet-inset: '1.25rem'
  gutter: '3rem'
  section: '7.5rem'
  hdr: '4.5rem'
  max: '80rem'
  measure: '68ch'
components:
  button-primary:
    backgroundColor: '{colors.action}'
    textColor: '{colors.paper}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.5rem'
    height: '48px'
  button-primary-hover:
    backgroundColor: '{colors.action-deep}'
    textColor: '{colors.paper}'
  button-primary-hero:
    backgroundColor: '{colors.action}'
    textColor: '{colors.paper}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.75rem'
    height: '56px'
  button-primary-on-field:
    backgroundColor: '{colors.on-field}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.5rem'
    height: '48px'
  button-ghost-hover:
    backgroundColor: '{colors.wash}'
    textColor: '{colors.ink}'
  chip:
    backgroundColor: '{colors.wash}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '0.35em 0.85em'
  panel:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.l}'
    padding: '2rem'
  input:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.field}'
    padding: '0.7rem 0.95rem'
    height: '48px'
  placeholder-note:
    backgroundColor: 'transparent'
    textColor: '{colors.muted-text}'
    rounded: '8px'
    padding: '0.15em 0.7em'
  disclaimer:
    backgroundColor: '{colors.rose-wash}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
    padding: '1.1rem 1.35rem'
  ring-mark:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '50%'
    size: '3rem'
  nav-link-active:
    backgroundColor: '{colors.wash}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '0.5rem 0.85rem'
  sheet-tint:
    backgroundColor: '{colors.wash}'
    textColor: '{colors.ink}'
    rounded: '{rounded.xl}'
  sheet-field:
    backgroundColor: '{colors.field}'
    textColor: '{colors.on-field}'
    rounded: '{rounded.xl}'
---

# Design System: Neorgana Paediatric NeuroRegeneration

## Overview

**Creative North Star: "Daylight"**

A clinic that hides nothing looks like daylight. The site is a white ground with charcoal text, cool grey sheets, real photographs and a great deal of space, so that the documentation (custody, authorisation, named clinicians, the protocol) is the loudest thing on the page. It is the category standard for calm clinical technology, played straight. The client chose it by name, alongside One Medical, Oscar and Maven Clinic, and chose the colour "taken from the logo".

Everything comes from the logo. Its blue is the one action colour. Its soft rose is a quiet secondary tint. Its "o", a thin ring that runs from rose to blue, is the one device: it marks stages and custody steps, serves as a list marker, and appears once at large scale behind the home hero. There is no other ornament.

This system replaces the "counted thread" world, which the client rejected on 6 December 2026. Nothing from it carries over: no saturated field, no stitch ornament, no serif, no italic quotations. The brand manual at `/brand` is a separate surface with its own tokens under `.bm`. It still documents the live programme site's earlier brand (warm paper, Bricolage Grotesque, Newsreader italic). That is known drift and is left as it is.

Product truth always comes before the look. The tokens live in `src/styles.css` and the shared primitives in `src/app/ui/ui.css`. Inner pages inherit through the tokens.

**Key Characteristics:**

- White ground, charcoal ink, generous space between sections.
- Tinted and charcoal sections are inset rounded sheets, never full-bleed slabs.
- One action colour (the logo's blue) and one quiet tint (the logo's rose).
- One device: the rose-to-blue ring from the logo's "o".
- Host Grotesk at medium weight for display, Inter for text. No serif.
- Pill buttons, hairline rules, large-radius photographs.
- Flat at rest. Motion is saved for three moments.
- Light only at launch (D16).

## Colors

A neutral, cool palette with one blue and one rose, both sampled from the logo. Ratios below are WCAG 2.2 contrast ratios, computed from the token values.

### Primary

- **Action** (`action`): the blue of the logo's "o". The fill of the primary pill, with white text (5.22 : 1). Also the focus outline, the caret, the form accent colour and stage 4.
- **Action Deep** (`action-deep`): links and text accents on white (6.99 : 1; 6.45 on Wash). The hover fill of the primary pill.
- **Action Dark** (`action-dark`): link hover (9.67 : 1 on white).
- **Action Wash** (`action-wash`): a pale blue tint for callouts and summaries on inner pages (contact, consultation, locations, Dubai).

### Secondary

- **Rose** (`rose`): the logo's soft rose. A marker and one end of the ring. It is 2.21 : 1 on white, so it never carries text.
- **Rose Wash** (`rose-wash`): the ground of the outcome disclaimer and of the home challenge panel. Ink on it is 16.08 : 1.

### Tertiary

- **Stage ramp** (`stage-1` to `stage-4`): the four protocol stages run along the logo's gradient, rose to blue, so the colour itself reads as progress. Markers only. On white they measure 2.51, 3.11, 3.93 and 5.22 : 1, so the numeral and the name, both in Ink, carry the order.
- **Status** (`ok`, `pending`, `danger` and their washes): markers and tints beside a written label, never colour alone. Danger also sets form error text (6.54 : 1 on white) and the invalid field border.

### Neutral

- **Paper** (`paper`): the ground and the card colour. `--card` holds the same value.
- **Wash** (`wash`): the cool grey of tinted sheets, hover fills and chips.
- **Ink** (`ink`): text (17.82 : 1 on white, 16.44 on Wash).
- **Ink 2** (`ink-2`): secondary text and ledes (8.83 : 1 on white, 8.14 on Wash).
- **Muted Text** (`muted-text`): small print, labels, captions (5.82 : 1 on white, 5.37 on Wash).
- **Muted** (`muted`): control borders (3.19 : 1 on white, which meets SC 1.4.11). `--line-strong` is an alias. Never text.
- **Line** (`line`): hairline rules and dividers, Ink at 10% opacity.
- **Field** (`field`): the charcoal sheet for the closing call and a few key statements. Same value as Ink.
- **On Field** (`on-field`), **On Field 2** (`on-field-2`), **Field Accent** (`field-accent`): text on the field at 17.82, 9.91 and 10.32 : 1.

### Named Rules

**The One Action Rule.** The logo's blue is the only action colour. If something is blue, it can be pressed or followed. Nothing else on a page competes with it.

**The Rose Is A Tint Rule.** Rose is a wash, a marker or one end of the ring. It never sets text and never fills a button.

**The Marker Rule.** Stage, status and ring colours mark things. They never carry small text and are never the only signal: a numeral, a name or a written label always sits beside them.

**The Stage Row Rule.** Never set the four stage colours side by side as equal fills, blocks, bars or cards: in a row they read as another company's brand. They appear only as a thin rule (3px on the home page) or a thin ring, each under or around an Ink numeral.

**The Token Turnover Rule.** Inside a charcoal sheet the text, line, card and link tokens are redefined, so anything a page places there reads on charcoal without its own rules. Do not write per-page colours for content on the field.

## Typography

**Display Font:** Host Grotesk (with system-ui, sans-serif). Self-hosted variable font, weights 300 to 800, SIL OFL 1.1.
**Body Font:** Inter (with system-ui, sans-serif). Self-hosted, weights 400 to 700, with features `cv11` and `ss03`.

**Character:** A calm grotesque at medium weight with tight tracking, over a plain, familiar text face. Large and quiet instead of bold and loud.

### Hierarchy

- **Display** (500, fluid from 2.75rem to the token size, line-height 1.02): the home hero and one key statement per inner page. The home hero and the charcoal statements set it smaller (up to 4.25rem and 3.5rem).
- **Headline** (500, fluid from 2.375rem, line-height 1.05): page titles and the closing call. The page header caps its measure at 18ch.
- **Title** (500, fluid from 1.875rem, line-height 1.1): section headings.
- **Subtitle** (500, fluid from 1.1875rem, line-height 1.25): card and item headings. Step names, list rows and definition terms use the same face and weight between 1.0625rem and 2rem.
- **Lede** (400, fluid from 1.0625rem, line-height 1.55, Ink 2, at most 58ch): one per heading.
- **Body** (400, 1rem, line-height 1.6): running text. Prose is capped at 68ch.
- **Label** (550, 1rem, line-height 1.25): buttons. Chips use 0.8125rem at 550; field labels 0.9375rem at 550.
- **Small** (400, 0.875rem, Muted Text): notes, captions, the disclaimer. The smallest size in use is 0.75rem, for the required and optional marks on fields.

Headings use `text-wrap: balance`; ledes and prose use `text-wrap: pretty`. Numerals in ring markers and stage numbers are tabular.

### Named Rules

**The Medium Weight Rule.** Display type is Host Grotesk at 500. Hierarchy comes from size and space, never from bold.

**The Sentence Case Rule.** Every heading, button and label is in sentence case. There are no kickers above headings, no uppercase labels and no letter-spaced caps (D5, D6).

**The No Serif Rule.** The public site has no serif and no italic quotations. Quotations are set in Host Grotesk at 500, upright. Bricolage Grotesque and Newsreader italic are loaded only for the brand manual.

## Layout

A single centred column, 80rem at most, with a fluid gutter (1.25rem on a phone up to the `gutter` token). A narrow variant is 48rem. Prose is capped at 68ch.

Sections are separated by space, not rules: a fluid block padding from 4rem up to the `section` token. Two plain sections in a row share one measure of space instead of two.

A tinted or charcoal section is a **sheet**: inset from the viewport edge by a fluid margin (0.5rem up to the `sheet-inset` token), with a large fluid corner radius (1.5rem up to `rounded.xl`). Inside a sheet the wrap gives the inset back, so text keeps the page's left edge. Adjacent sheets are separated by one inset.

Section interiors are built from a small set of arrangements:

- **Split head:** the heading on the left and the lede on the right, aligned at the bottom, from 60rem.
- **Split section:** two columns near 1.1 to 0.9 or 0.8 to 1.2, with a fluid gap of 3rem to 6rem, from 60rem. One column below that.
- **Ruled list:** rows divided by hairlines, with a term on the left and a description on the right from 48rem.
- **Ruled row:** items side by side under one rule (the hero's consultation terms, the proof strip, the stages).

The header is sticky and 4.5rem tall. Common breakpoints are 40rem, 48rem, 60rem and 64rem. The navigation folds into a full-height sheet behind a "Menu" pill below 62rem. Touch targets are at least 44px; buttons are 48px.

Printing shows the page only, without the header, footer or skip link.

## Elevation & Depth

The system is flat. Depth comes from tonal layering: white on Wash, Wash on white, charcoal sheets, and hairline borders. Photographs and sheets sit on the page without shadows. The header is translucent white (86%) with a 16px backdrop blur and a hairline below it.

### Shadow Vocabulary

- **Primary hover** (`box-shadow: 0 8px 20px -10px #2b5a96`): under the primary pill on hover only. Removed on the field.
- **Field focus ring** (`box-shadow: 0 0 0 5px #386eb026`): a soft Action halo around a focused input, outside its 2px outline.
- **Field error ring** (`box-shadow: 0 0 0 3px #b3261e40`): around an invalid field on the contact, consultation and story forms.

### Named Rules

**The Flat At Rest Rule.** Surfaces carry no shadow at rest. A shadow appears only as a response to state: hover on the primary action, focus or error on a field.

## Shapes

Soft and round. Controls are full pills. Fields are 12px. Small tiles are 10px, cards and notes 16px, panels and photographs 24px, and sheets take the largest fluid radius. The hero's photograph tiles use a fluid radius of 1.125rem to 1.75rem.

Borders are 1px hairlines in Line, or in Muted where a control needs 3 : 1. The only dashed border is the placeholder note. The only circle, apart from dots, is the ring: a thin band (1.5px to 2px on markers, a 12% band at large scale) drawn in the rose-to-blue gradient at 135 degrees.

Focus is a 2px Action outline with a 3px offset (Field Accent on the field). Under forced colours, buttons, chips, ring markers and fields take a 1px `CanvasText` border.

## Components

### Buttons

Pills in one flat colour, in sentence case.

- **Shape:** full pill (999px), at least 48px tall, padding 0.7rem by 1.5rem. The hero size is 56px tall with 1.0625rem text. The header's copy is 42px tall.
- **Primary:** Action with white text. On the field it is white with Ink text, because blue does not read on charcoal.
- **Hover / Focus:** the fill moves to Action Deep and the hover shadow appears, over 200ms. An arrow icon, if present, moves 3px to the right. Pressed scales to 0.98.
- **Ghost:** transparent with a 1px Muted border and Ink text. On hover the border turns Ink and the fill turns Wash.
- **Disabled:** Ink at 7% as the fill, Muted Text, no shadow.
- **Read-on link:** a text link in Action Deep with an underline and a trailing arrow, at least 44px tall. The underline means it is never marked by colour alone.

### Chips

- **Style:** a quiet pill on Wash (white inside a tinted sheet) with a small status dot, then the word in Ink at 0.8125rem and 550. The dot is Action by default and takes a status colour through `--dot`.

### Cards / Containers

- **Panel:** white with a 1px Line border, 24px corners and fluid padding of 1.25rem to 2rem. No shadow.
- **Tinted panel:** Wash with no border, with a photograph bleeding to its top and side edges (home, "Designed for children").
- **Location card:** a white card on a tinted sheet, 24px corners, a 16:9 photograph on top and no border.
- **Challenge panel:** the one statement on the home page set on Rose Wash, 24px corners, with the quotation in Host Grotesk at 500.
- **Disclaimer:** the outcome disclaimer on Rose Wash with 16px corners, 0.875rem Ink text, at most 62ch. It is shown word for word and never collapsed.
- **Placeholder note:** a small label with a 1px dashed Muted border and Muted Text. It stands wherever a claim, quote or figure is a placeholder or unverified.

### Inputs / Fields

- **Style:** white, 1px Muted border, 12px corners, at least 48px tall, 1rem text. The select draws its own Ink chevron so it matches the inputs beside it.
- **Hover:** the border turns Ink 2.
- **Focus:** an Action border, a 2px Action outline and the soft focus ring.
- **Error:** a Danger border, and the message below in Danger at 0.875rem and 500.
- **Labels:** 0.9375rem at 550, with required and optional marks and help text in Muted Text.

### Navigation

- **Header:** the logo on the left, text links in Ink 2 at 0.9375rem and 500, and one primary pill on the right. Hover and the active place both sit on a Wash pill with Ink text, so the active place is never marked by colour alone.
- **Mobile:** below 62rem the links become a full-height white sheet that fades and slides in over 250ms. Links are set in Host Grotesk at 1.625rem with hairlines between them, the active one in Action Deep, and the primary pill stretches to full width at 56px. Escape and navigation close it.
- **Page header:** one H1 and an optional lede on the white ground with generous space above, and a slot below for actions, chips or notes.
- **Footer:** white with a hairline above. The logo and the authorisation line, four columns of links with small Muted Text column headings, then a base row with the legal entity and the no-cookies note.

### The ring

The logo's "o", used as the one device.

- **Ring marker:** a 3rem circle with a 1.5px gradient band around an Ink numeral in Host Grotesk at 500. It numbers custody steps (3.75rem with a 2px band on the home page). Protocol stages on the protocol page use the same ring in the single stage colour.
- **List marker:** a small gradient ring before each condition in the home list.
- **Large ring:** once, behind the home hero mosaic. It is decorative and hidden from assistive technology.

### Chain of custody stepper

The signature component. Five ring markers on one line that runs from rose to blue, across the row from 60rem and down the column on a phone. As the section scrolls into view the line draws and each ring fills in order. It runs only where scroll-driven animation is supported and reduced motion is not requested. Without either, the line is drawn and the rings are filled.

### Stages row

Four stages side by side from 64rem (two by two from 40rem), each under a 3px rule in its stage colour so the four rules read as one line from rose to blue. Each has a large Ink numeral, the name and a short summary.

### Photographs

Real photographs from the live programme site, self-hosted in `public/img`: children in therapy, a family, the Mérida clinic, Cancún and the clinicians' portraits. They are video stills of modest resolution, so they are shown at moderate sizes with large corners (24px, or the hero's fluid radius) and `object-fit: cover`. The home hero is a staggered mosaic of one tall tile and a lower column of two.

Family consent for web use is open decision D14. Each place a child's photograph is used carries a comment saying so.

### Motion

One easing (`cubic-bezier(0.16, 1, 0.3, 1)`) and three moments: the hero tiles rise once on load, 120ms apart, while the large ring turns in; the two mosaic columns drift at different rates as the hero scrolls away; and the custody line draws. Everything else is a 200ms ease of colour or position. All motion stops under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:

- **Do** keep placeholders visible. Every placeholder or unverified claim carries the dashed placeholder note beside it.
- **Do** show the outcome disclaimer word for word, on Rose Wash, never collapsed.
- **Do** put tinted and charcoal sections in inset rounded sheets, and let the token turnover handle text on charcoal.
- **Do** pair every colour marker with a numeral, a name or a written label.
- **Do** write alt text that describes what is in the photograph.
- **Do** use real photographs from the programme, and note open decision D14 wherever a child appears.
- **Do** keep every touch target at least 44px, and buttons and fields at 48px.
- **Do** gate motion behind `prefers-reduced-motion: no-preference` and a `@supports` check, with a finished static state as the fallback.

### Don't:

- **Don't** set the four stage colours side by side as equal fills, blocks, bars or cards.
- **Don't** set text in Rose, Muted, or the stage and ring colours.
- **Don't** introduce a second action colour, a gradient button or a gradient fill. The gradient belongs to the ring and its line only.
- **Don't** use alt text to make a claim.
- **Don't** put a real family's photograph beside a placeholder quote.
- **Don't** use stock or generated images.
- **Don't** add kickers, uppercase labels or title case (D5, D6).
- **Don't** use a serif, italic quotations or bold display type on the public site.
- **Don't** run a tinted or dark section edge to edge.
- **Don't** add resting shadows to cards, photographs or sheets.
- **Don't** add a dark theme. The site is light only at launch (D16).
