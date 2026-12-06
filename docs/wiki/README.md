# Neorgana wiki

Research, decisions and plans for the rebuild of the Neorgana® Paediatric NeuroRegeneration Program site. Each page is plain markdown, so it can be read on GitHub or in an editor. Product context lives in [PRODUCT.md](../../PRODUCT.md); the visual and verbal rules are in the brand manual at [`/brand`](https://neorgana-pediatrics.chris-holder.workers.dev/brand) (source: `src/app/brand/`).

**Palette update, 6 December 2026 (#39).** The client turned down the palette recommended in [Audience, colour and brand](research/audience-and-brand.md) as dull. The site and the brand manual now use the "counted thread" world, drawn from Yucatecan cross-stitch on the hipil of Mérida: white cotton, an añil field, bugambilia for action and four thread colours (decision D4). The research page's colour sections describe the retired palette; its method, and its contrast and colour-blindness checks, still apply.

## Research

| Page                                                                            | What it answers                                                                                           | Issue |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----- |
| [Competitor landscape](research/competitors.md)                                 | Who else families compare us with, what their sites do, and what to adopt or avoid                        | #2    |
| [Audience, colour and brand](research/audience-and-brand.md)                    | What appeals to and works for parents of children with neurological conditions; the recommended theme     | #3    |
| [Journey, features and compliance](research/journey-features-and-compliance.md) | The family's journey, the pages and features it implies, and the advertising and privacy rules that apply | #4    |

### Headlines

- **Authorisation is not a differentiator on its own.** MCI also authorises a Dubai clinic, and its directory lists Neorgana in Franklin, Tennessee (decision D21). The protocol designed for children, the per-child chain of custody and the oversight have to carry the case.
- **No outcome claims at all.** The UK ASA upheld complaints in 2026 where parent testimonials sat beside a "not a cure" disclaimer, so a disclaimer is required but not enough. Stories describe the experience of care, never clinical change.
- **SHIELD is a safety study:** nine newborns, one intravenous dose, no control group. It says nothing about older children, cerebral palsy, autism or the intranasal route.
- **Gaps families notice:** no costs explanation, no Spanish or Arabic, and no checklist of questions to ask a clinic. Each one is now a build issue (#20, #23).
- **Legal review needed before publishing:** COFEPRIS advertising permit, the Spanish-language requirement and written consent for health data (decisions D23–D25).

## Plans

| Page                                  | What it covers                                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [Site plan](site-plan.md)             | Site map, which issue builds each page, shared building blocks, and conventions for page work       |
| [Claims register](claims-register.md) | Every factual claim the site makes, its source and status, and what must happen before launch (#21) |
| [Design system](../../DESIGN.md)      | The "counted thread" visual world: palette, type, stitch grammar and photography (#38)              |

## How to add a page

1. Write it as markdown under `docs/wiki/` (research goes in `docs/wiki/research/`).
2. Cite every factual claim with a link and the date you read it.
3. Mark anything that needs the team's or a lawyer's confirmation, and add new contradictions to the brand manual's Open decisions.
4. Add a row to the tables above.
