/**
 * The research library on /science.
 *
 * Sources, checked on 6 December 2026:
 * - The list of papers is the one on https://neorgana.com/publications/
 *   (titles and years only on that page).
 * - Authors, journal, volume, pages and DOI were checked against Crossref
 *   (api.crossref.org) and PubMed. Trial facts (people, design, results) come
 *   from each paper's published abstract, not from a summary site.
 * - The SHIELD figures follow the brand manual's wording rule ("Voice" →
 *   "Facts, science and sources"): never rounded up, never applied to a
 *   condition it did not study.
 * - The research hub and the white paper are MCI resources linked from the
 *   live paediatric site.
 *
 * Every summary is plain language and says what kind of evidence it is.
 * Never add an entry without a working link to its source.
 */

/** When every entry and link was last checked. Update it with each review. */
export const LIBRARY_REVIEWED = '6 December 2026';

export type StudyKind = 'trial' | 'animal' | 'lab' | 'review' | 'resource';

export interface KindInfo {
  readonly kind: StudyKind;
  readonly label: string;
  readonly plural: string;
}

/** Filter order on the page. Labels are plain words, not study-design jargon. */
export const KINDS: readonly KindInfo[] = [
  { kind: 'trial', label: 'Clinical trial', plural: 'Clinical trials' },
  { kind: 'animal', label: 'Animal study', plural: 'Animal studies' },
  { kind: 'lab', label: 'Laboratory study', plural: 'Laboratory studies' },
  { kind: 'review', label: 'Review', plural: 'Reviews' },
  { kind: 'resource', label: 'Guide or collection', plural: 'Guides & collections' },
];

/** Extra facts for a clinical trial, shown in the evidence table. */
export interface TrialFacts {
  /** The condition studied, in plain words. */
  readonly condition: string;
  /** Who took part and how many. */
  readonly people: string;
  /** Study design, in plain words. */
  readonly design: string;
  /** Main reported result, short. */
  readonly finding: string;
  /** True when the trial compared the cells against a placebo group. */
  readonly controlled: boolean;
}

export interface Publication {
  readonly id: string;
  readonly kind: StudyKind;
  readonly title: string;
  /** "First author et al." or the organisation. */
  readonly authors: string;
  /** Journal with volume and pages, or the publisher of a resource. */
  readonly source: string;
  /** Absent when the source carries no date. */
  readonly year?: number;
  readonly url: string;
  /** What the topic is, for search and the meta line. */
  readonly topic: string;
  /** One or two plain-language sentences. */
  readonly summary: string;
  readonly trial?: TrialFacts;
}

const doi = (d: string): string => `https://doi.org/${d}`;

export const PUBLICATIONS: readonly Publication[] = [
  {
    id: 'shield-2024',
    kind: 'trial',
    title:
      'Safety and tolerability of a Muse cell-based product in neonatal hypoxic-ischemic encephalopathy with therapeutic hypothermia (SHIELD trial)',
    authors: 'Sato Y, et al.',
    source: 'Stem Cells Translational Medicine 13(11):1053–1066, November 2024',
    year: 2024,
    url: doi('10.1093/stcltm/szae071'),
    topic: 'Newborns with hypoxic-ischaemic encephalopathy (HIE)',
    summary:
      'A safety study with no control group. Nine newborns with moderate to severe HIE, who were also receiving cooling treatment, had one intravenous dose between 5 and 14 days of age. There were no significant adverse events, all survived, and two-thirds had normal developmental scores at follow-up. The authors say a larger randomised study is needed to test whether the treatment works. It says nothing about older children, cerebral palsy, autism or the intranasal route.',
    trial: {
      condition: 'Neonatal HIE, with cooling treatment',
      people: '9 newborns',
      design: 'Open-label, no comparison group',
      finding:
        'No significant adverse events; all survived; two-thirds had normal developmental scores at follow-up.',
      controlled: false,
    },
  },
  {
    id: 'stroke-2023',
    kind: 'trial',
    title:
      'Randomized placebo-controlled trial of CL2020, an allogenic Muse cell-based product, in subacute ischemic stroke',
    authors: 'Niizuma K, et al.',
    source: 'Journal of Cerebral Blood Flow & Metabolism 43(12):2029–2039, 2023',
    year: 2023,
    url: doi('10.1177/0271678X231202594'),
    topic: 'Adults after an ischaemic stroke',
    summary:
      'Adults 14 to 28 days after a stroke had one intravenous dose of cells (25 people) or a placebo (10 people). At 12 weeks, 40% of the cell group and 10% of the placebo group met the trial’s recovery measure. Adverse reactions were more common with the cells (28% against 10%), including one severe seizure.',
    trial: {
      condition: 'Ischaemic stroke, adults',
      people: '35 adults (25 cells, 10 placebo)',
      design: 'Randomised, double-blind, placebo-controlled',
      finding:
        'More people in the cell group met the recovery measure at 12 weeks; adverse reactions were also more common.',
      controlled: true,
    },
  },
  {
    id: 'als-2023',
    kind: 'trial',
    title:
      'Safety and Clinical Effects of a Muse Cell-Based Product in Patients With Amyotrophic Lateral Sclerosis: Results of a Phase 2 Clinical Trial',
    authors: 'Yamashita T, et al.',
    source: 'Cell Transplantation 32:9636897231214370, 2023',
    year: 2023,
    url: doi('10.1177/09636897231214370'),
    topic: 'Adults with amyotrophic lateral sclerosis (ALS)',
    summary:
      'Five adults with ALS had an intravenous dose once a month for six months. It was well tolerated, with no serious side effects. The change in their functional score was not statistically significant.',
    trial: {
      condition: 'ALS, adults',
      people: '5 adults',
      design: 'Open-label phase 2, no comparison group',
      finding: 'Well tolerated; no statistically significant change in function.',
      controlled: false,
    },
  },
  {
    id: 'eb-2021',
    kind: 'trial',
    title:
      'Intravenous allogeneic multilineage-differentiating stress-enduring cells in adults with dystrophic epidermolysis bullosa: a phase 1/2 open-label study',
    authors: 'Fujita Y, et al.',
    source: 'Journal of the European Academy of Dermatology and Venereology 35(8):e528–e531, 2021',
    year: 2021,
    url: doi('10.1111/jdv.17201'),
    topic: 'Adults with dystrophic epidermolysis bullosa (EB), a genetic skin condition',
    summary:
      'Five people aged 17 to 49 with dystrophic EB had one intravenous dose and were followed for a year. The authors report it was well tolerated; in two of the five, skin ulcers shrank by more than half within four weeks.',
    trial: {
      condition: 'Dystrophic EB, a genetic skin condition',
      people: '5 people, aged 17 to 49',
      design: 'Open-label phase 1/2, no comparison group',
      finding: 'Well tolerated; ulcers more than halved in two of the five.',
      controlled: false,
    },
  },
  {
    id: 'ami-2020',
    kind: 'trial',
    title:
      'Safety and Efficacy of Human Muse Cell-Based Product for Acute Myocardial Infarction in a First-in-Human Trial',
    authors: 'Noda T, et al.',
    source: 'Circulation Journal 84(7):1189–1192, 2020',
    year: 2020,
    url: doi('10.1253/circj.CJ-20-0307'),
    topic: 'Adults after a heart attack (acute myocardial infarction, AMI)',
    summary:
      'The first trial in people. Three adults had one intravenous dose after a heart attack. No adverse drug reactions were seen over 12 weeks, and heart function improved. There was no comparison group.',
    trial: {
      condition: 'Heart attack (AMI), adults',
      people: '3 adults',
      design: 'First-in-human, no comparison group',
      finding: 'No adverse drug reactions over 12 weeks.',
      controlled: false,
    },
  },
  {
    id: 'pnas-2010',
    kind: 'lab',
    title: 'Unique multipotent cells in adult human mesenchymal cell populations',
    authors: 'Kuroda Y, … Dezawa M',
    source: 'Proceedings of the National Academy of Sciences (PNAS) 107(19):8639–8643, 2010',
    year: 2010,
    url: doi('10.1073/pnas.0911647107'),
    topic: 'The first publication of the platform, Tohoku University',
    summary:
      'Dr. Mari Dezawa’s team at Tohoku University describes stress-tolerant cells in adult human bone marrow and skin cells. A single cell could form cells of all three of the body’s basic tissue families. The cells were isolated with the surface marker SSEA-3, and in mice they did not form tumours.',
  },
  {
    id: 'dezawa-2025',
    kind: 'review',
    title:
      'Macrophage- and pluripotent-like reparative Muse cells are unique endogenous stem cells distinct from other somatic stem cells',
    authors: 'Dezawa M',
    source: 'Frontiers in Bioengineering and Biotechnology 13:1553382, 2025',
    year: 2025,
    url: doi('10.3389/fbioe.2025.1553382'),
    topic: 'How Muse cells differ from other adult stem cells',
    summary:
      'Dr. Mari Dezawa reviews the laboratory, animal and clinical work to date, and sets out how Muse cells differ from other stem cells found in the adult body.',
  },
  {
    id: 'nose-brain-2025',
    kind: 'animal',
    title:
      'Nose-to-brain delivery of human muse cells enhances structural and functional recovery in the murine ischemic stroke model',
    authors: 'Yamamoto S, et al.',
    source: 'Scientific Reports 15:16243, 2025',
    year: 2025,
    url: doi('10.1038/s41598-025-96451-3'),
    topic: 'Intranasal route, stroke, mice',
    summary:
      'In mice with a stroke, human Muse cells given through the nose improved brain structure and function. This is research on the intranasal route in animals, not a trial in people.',
  },
  {
    id: 'umbilical-2024',
    kind: 'lab',
    title:
      'Human post-implantation blastocyst-like characteristics of Muse cells isolated from human umbilical cord',
    authors: 'Kushida Y, et al.',
    source: 'Cellular and Molecular Life Sciences 81:297, 2024',
    year: 2024,
    url: doi('10.1007/s00018-024-05339-4'),
    topic: 'Muse cells from the umbilical cord',
    summary:
      'Compares Muse cells taken from the umbilical cord with those from adult tissue, and finds the cord cells resemble a very early stage of human development more closely.',
  },
  {
    id: 'lung-2024',
    kind: 'animal',
    title:
      'Human Muse cells isolated from preterm- and term-umbilical cord delivered therapeutic effects in rat bleomycin-induced lung injury model without immunosuppressant',
    authors: 'Win KHN, et al.',
    source: 'Stem Cell Research & Therapy 15:147, 2024',
    year: 2024,
    url: doi('10.1186/s13287-024-03763-8'),
    topic: 'Lung injury, rats',
    summary:
      'In rats with lung injury, Muse cells from the umbilical cord helped recovery more than Muse cells from adult bone marrow. No drugs to suppress the immune system were used.',
  },
  {
    id: 'nerve-2024',
    kind: 'animal',
    title:
      'Intravenously engrafted human multilineage-differentiating stress-enduring (Muse) cells rescue erectile function after rat cavernous nerve injury',
    authors: 'Koyama J, et al.',
    source: 'BJU International 133(3):332–340, 2024',
    year: 2024,
    url: doi('10.1111/bju.16232'),
    topic: 'Nerve injury, rats',
    summary:
      'In rats with a nerve injury, Muse cells given into a vein helped restore the function the injury had taken away.',
  },
  {
    id: 'let7-2024',
    kind: 'lab',
    title:
      'Tumor suppressor let-7 acts as a key regulator for pluripotency gene expression in Muse cells',
    authors: 'Li G, et al.',
    source: 'Cellular and Molecular Life Sciences 81:54, 2024',
    year: 2024,
    url: doi('10.1007/s00018-023-05089-9'),
    topic: 'Gene controls inside Muse cells',
    summary:
      'Studies let-7, a molecule known to suppress tumours, and its role in controlling the pluripotency genes in Muse cells.',
  },
  {
    id: 'spinal-2023',
    kind: 'animal',
    title:
      'Comparison of the Anti-Inflammatory Effects of Mouse Adipose- and Bone-Marrow-Derived Multilineage-Differentiating Stress-Enduring Cells in Acute-Phase Spinal Cord Injury',
    authors: 'Nagaoki T, et al.',
    source: 'Journal of Neurotrauma 40(23–24):2596–2609, 2023',
    year: 2023,
    url: doi('10.1089/neu.2022.0470'),
    topic: 'Spinal cord injury, mice',
    summary:
      'In mice with a recent spinal cord injury, compares how well Muse cells from fat and from bone marrow reduce inflammation.',
  },
  {
    id: 'gut-2023',
    kind: 'animal',
    title:
      'Fetal Muse-based therapy prevents lethal radio-induced gastrointestinal syndrome by intestinal regeneration',
    authors: 'Dushime H, et al.',
    source: 'Stem Cell Research & Therapy 14:201, 2023',
    year: 2023,
    url: doi('10.1186/s13287-023-03425-1'),
    topic: 'Radiation injury to the gut, mice',
    summary:
      'In mice given a high dose of radiation to the abdomen, one injection of Muse cells from the umbilical cord improved survival and helped the gut lining recover.',
  },
  {
    id: 'ssea3-2023',
    kind: 'lab',
    title:
      'Role of glycosphingolipid SSEA-3 and FGF2 in the stemness and lineage commitment of multilineage differentiating stress enduring (MUSE) cells',
    authors: 'Aprile D, et al.',
    source: 'Cell Proliferation 56(1):e13345, 2023',
    year: 2023,
    url: doi('10.1111/cpr.13345'),
    topic: 'The SSEA-3 surface marker',
    summary:
      'Looks at SSEA-3, the surface marker used to identify Muse cells, and at a growth factor, and how both relate to what the cells can become.',
  },
  {
    id: 'immune-2022',
    kind: 'review',
    title:
      'Endogenous reparative pluripotent Muse cells with a unique immune privilege system: Hint at a new strategy for controlling acute and chronic inflammation',
    authors: 'Kuroda Y, et al.',
    source: 'Frontiers in Pharmacology 13:1027961, 2022',
    year: 2022,
    url: doi('10.3389/fphar.2022.1027961'),
    topic: 'Immune response and inflammation',
    summary:
      'Reviews research on how donor Muse cells may avoid rejection by the immune system, and how they may affect inflammation.',
  },
  {
    id: 'amnion-2022',
    kind: 'lab',
    title:
      'Naïve pluripotent-like characteristics of non-tumorigenic Muse cells isolated from human amniotic membrane',
    authors: 'Ogawa E, et al.',
    source: 'Scientific Reports 12:17222, 2022',
    year: 2022,
    url: doi('10.1038/s41598-022-22282-1'),
    topic: 'Muse cells from the amniotic membrane',
    summary:
      'Compares Muse cells from the amniotic membrane, part of the placenta, with those from adult bone marrow. Both were non-tumorigenic in the tests used.',
  },
  {
    id: 'homing-2018',
    kind: 'animal',
    title:
      'S1P–S1PR2 Axis Mediates Homing of Muse Cells Into Damaged Heart for Long-Lasting Tissue Repair and Functional Recovery After Acute Myocardial Infarction',
    authors: 'Yamada Y, et al.',
    source: 'Circulation Research 122(8):1069–1083, 2018',
    year: 2018,
    url: doi('10.1161/CIRCRESAHA.117.311648'),
    topic: 'Homing to damaged tissue, heart attack, animals',
    summary:
      'In animals after a heart attack, Muse cells given into a vein travelled to the damaged heart. The study identifies a signal from damaged tissue that draws them there, often called “homing”.',
  },
  {
    id: 'tissues-2014',
    kind: 'review',
    title:
      'Muse cells, newly found non-tumorigenic pluripotent stem cells, reside in human mesenchymal tissues',
    authors: 'Wakao S, et al.',
    source: 'Pathology International 64(1):1–9, 2014',
    year: 2014,
    url: doi('10.1111/pin.12129'),
    topic: 'Where Muse cells are found in the body',
    summary:
      'An early overview of where Muse cells are found in human connective tissues, and of what set them apart in the first four years of research.',
  },
  {
    id: 'mci-hub',
    kind: 'resource',
    title: 'Muse Cell Research Hub',
    authors: 'MuseCell Innovations® (MCI)',
    source: 'musecellinnovations.com',
    url: 'https://musecellinnovations.com/research-hub/',
    topic: 'Public library of peer-reviewed Muse-cell research',
    summary:
      'The IP owner’s public library of peer-reviewed Muse-cell research. The live programme site describes it as more than 120 studies; when we checked on 6 December 2026, the hub listed 178 records. It is kept by MCI, so check any paper against the journal itself.',
  },
  {
    id: 'purita',
    kind: 'resource',
    title: 'Authentic Dezawa MuseCells®: Why Source, Protocol, and Science All Matter',
    authors: 'Purita J, MD',
    source: 'MuseCell Innovations® white paper (PDF)',
    url: 'https://musecellinnovations.com/articles/purita-authentic-musecells.pdf',
    topic: 'Authenticity and provenance',
    summary:
      'Explains why a product called “Muse” is not necessarily authentic, and what defines authentic Dezawa MuseCells®. Written by MCI, the IP owner, so it is not independent research.',
  },
];

/** Articles the live site lists as "Coming soon". No links until they exist. */
export const COMING_SOON: readonly { readonly series: string; readonly title: string }[] = [
  { series: 'Family guide', title: 'What to expect before, during and after treatment' },
  { series: 'Protocol', title: 'Chain of custody: how we track every cell from lab to clinic' },
  { series: 'Science', title: 'Dezawa MuseCells® and neuroplasticity: a plain-language overview' },
];
