# Site plan

The first plan for the rebuild's public site, written on 2026-12-06 from [PRODUCT.md](../../PRODUCT.md) and the live site's sections. The research pages will refine it, and this page is updated as they land.

## Site map

```
/                          Home
├── /protocol              The four stages
├── /safety                Safety & oversight
├── /chain-of-custody      Five documented steps, lab to clinic
├── /authenticity          Authentic Dezawa MuseCells® and how to check a clinic
├── /science               Plain-language science and the research library
├── /team                  Clinical team
├── /locations             Mérida, Cancún, United States (2027), partners
│   └── /locations/:slug   One location
├── /plan-your-visit       Before, during and after treatment; travel
├── /stories               Family stories, with consent and the disclaimer
├── /share-your-story      Consent-first story form
├── /faq                   Questions & answers
├── /glossary              Plain-language terms
├── /consultation          Book a complimentary consultation, with optional records upload
├── /contact               Contact topics: candidacy, locations, preparation, Dubai
├── /dubai                 Dubai registration (contact details only)
├── /privacy-policy
├── /terms-and-conditions
├── /medical-document-notice
└── /brand                 Brand design manual (outside the site frame)
```

### Added from research (issue #20)

```
/questions-to-ask          A checklist for any clinic, including ours (ISSCR 2024 patient guide)
/for-your-childs-doctor    Handover for the child's home clinicians
/costs                     How cost is set and what is included; no figures (D26)
/accessibility             Accessibility statement
/stories-policy            How stories and photos are consented, used and withdrawn
```

## Build status

| Work                                             | Issue | State             |
| ------------------------------------------------ | ----- | ----------------- |
| Foundation                                       | #5    | Merged (#6)       |
| Home                                             | #7    | Merged (#14)      |
| Protocol, Safety, Chain of custody, Authenticity | #8    | Merged (#17)      |
| Science, Team, Glossary                          | #9    | In progress       |
| Locations, Plan your visit, Dubai                | #10   | Merged (#15, #18) |
| Consultation, Contact, Share your story          | #11   | In progress       |
| Stories, FAQ, legal, Not found                   | #12   | Merged (#19)      |
| Pages from research                              | #20   | Planned           |
| Compliance copy pass and claims register         | #21   | Planned           |
| Localisation (es-MX, Arabic-ready)               | #23   | Planned           |

## Building blocks

- **Tokens:** `src/styles.css` (`:root`), taken from the brand manual. Text-grade shades are proposals (open decision D4).
- **Shared styles:** `src/app/ui/ui.css`. It provides `.wrap`, `.section`, `.display`, `.h1`–`.h3`, `.lede`, `.prose`, `.btn-primary`, `.btn-ghost`, `.chip`, `.panel`, `.disclaimer`, `.field`, `.input`, `.check` and `.placeholder-note`.
- **Page opener:** `app-page-header` (`src/app/ui/page-header.ts`).
- **Facts:** `src/app/content/site.ts` holds the stages, the custody steps, the therapies, locations, the team, contact details, the disclaimer and the site claims. A page never hard-codes a fact that already lives there.
- **Frame:** `src/app/layout/` holds the header, the footer and the shell. All routes are in `src/app/routes.ts`.

## Conventions for page work

- Each page lives in `src/app/pages/<slug>/`. Page work touches only its own folder; shared changes get their own issue.
- British English, the brand voice (`/brand#voice`), and no outcome claims. The outcome disclaimer sits beside every story or quote.
- Placeholders are marked in the UI (`.placeholder-note`) and in the source. Never invent patient content, prices or facts.
- Forms have no backend yet. They validate on the client and show the confirmation the manual specifies; nothing is sent anywhere until the booking provider is decided (D19).
- Check at 390px and 1440px before merging, and run `vp check` and `vp build`.
