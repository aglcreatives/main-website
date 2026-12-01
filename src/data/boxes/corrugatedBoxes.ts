type Specification = { label: string; value: string };

type CorrugatedProductFaq = { question: string; answer: string };
type CorrugatedProductSpecCard = {
  iconName: 'Layers' | 'ShieldCheck' | 'Sparkles' | 'Leaf' | 'Printer' | 'Scissors' | 'Box' | 'Clock';
  title: string;
  description: string;
};

export { CORRUGATED_BOX_CATEGORY_IMAGE, CORRUGATED_BOX_IMAGE_PATHS } from './boxImagePaths';

export const CORRUGATED_WALL_SPEC =
  'Single wall (3-ply), double wall (5-ply), triple wall (7-ply); BC, EB, or custom combinations';

export const CORRUGATED_FLUTE_SPEC = 'A (4.8 mm), B (3.2 mm), C (4.0 mm), E (1.5 mm), F (0.8 mm), AB, AC, BC, EB';

export const CORRUGATED_LINER_SPEC =
  'Kraft liner, white-top kraft, mottled white, test liner, recycled liner; litho-laminated face';

export const CORRUGATED_PRINT_SPEC =
  'Flexographic (direct print), litho-lamination, digital (short runs), single/double-sided';

export const CORRUGATED_FINISH_SPEC =
  'Water-based coating, aqueous varnish, matte/gloss lamination (litho), wax or anti-abrasion coatings';

const baseCorrugatedSpecs = (): Specification[] => [
  { label: 'Wall construction', value: CORRUGATED_WALL_SPEC },
  { label: 'Flute profile', value: CORRUGATED_FLUTE_SPEC },
  { label: 'Liner', value: CORRUGATED_LINER_SPEC },
  { label: 'Printing', value: CORRUGATED_PRINT_SPEC },
  { label: 'Finishing', value: CORRUGATED_FINISH_SPEC },
  { label: 'Typical MOQ', value: '250 units (100+ on digital print — confirm on quote)' },
  { label: 'Production lead time', value: '6–9 business days after approved artwork; new cutting die add 3–5 days' },
  { label: 'Size', value: 'Custom internal dimensions (RSC, HSC, FOL styles per selection)' },
];

export type CorrugatedBoxProductDefinition = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  useCase: string;
  features: string[];
  applications: string[];
  specifications: Specification[];
};

export const CORRUGATED_BOX_PRODUCTS: CorrugatedBoxProductDefinition[] = [
  {
    id: 'regular-slotted-container',
    slug: 'regular-slotted-container',
    title: 'RSC',
    subtitle: 'Regular slotted container',
    description:
      'Regular slotted containers (RSC) are the standard corrugated shipper: all flaps are the same length and meet at the centre on top and bottom. Tape or staples close the carton. This is the default B2B and e-commerce outer carton when no specialty dieline is required.',
    useCase: 'Warehouse dispatch, fulfilment cartons, and bulk B2B shipping.',
    features: [
      'Industry-standard RSC dieline',
      'Efficient board usage',
      'Centre-meeting top and bottom flaps',
      'Tape, staple, or glue closure',
      'Single or double wall',
      'Full-panel print via flexo or litho',
    ],
    applications: ['E-commerce fulfilment', 'B2B warehousing', 'Third-party logistics', 'Bulk product dispatch', 'Repalletized retail transit'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Style', value: 'FEFCO 0201 (RSC)' }],
  },
  {
    id: 'half-slotted-container',
    slug: 'half-slotted-container',
    title: 'HSC',
    subtitle: 'Half slotted — open top',
    description:
      'Half slotted containers (HSC) have bottom flaps only; the top stays open for easy loading or use with a separate lid, tray cover, or display hood.',
    useCase: 'Open-top access, shelf trays, and lid-plus-base systems.',
    features: ['Open top loading', 'Bottom RSC-style flap closure', 'Pairs with separate lid', 'Display and warehouse trays', 'Stackable when specified', 'Print on all exterior panels'],
    applications: ['Produce and bulk goods', 'Warehouse pick bins', 'Display trays with separate cover', 'Machine-fed packing lines', 'Reusable internal bins'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Style', value: 'FEFCO 0200 series (HSC)' }],
  },
  {
    id: 'full-overlap-container',
    slug: 'full-overlap-container',
    title: 'FOL',
    subtitle: 'Full overlap flaps',
    description:
      'Full overlap (FOL) cartons use outer flaps that fully cover the top and bottom panels, adding compression strength and puncture resistance versus standard RSC.',
    useCase: 'Heavy goods, export, and high-stack warehouse storage.',
    features: ['Full-width top and bottom overlap', 'Higher BCT than standard RSC', 'Improved edge protection', 'Suitable for double/triple wall', 'Export and pallet load stability', 'Flexo or litho branding'],
    applications: ['Heavy industrial products', 'Export cartons', 'High-stack pallet loads', 'Long transit lanes', 'Machinery spares'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Style', value: 'FEFCO 0201 FOL variant' }],
  },
  {
    id: 'full-flap-box',
    slug: 'full-flap-box',
    title: 'Full Flap',
    subtitle: 'Extended full-width flaps',
    description:
      'Full-flap corrugated cartons extend flap length to the full panel width for reinforced closure areas — used when standard RSC flap length is insufficient for load or handling.',
    useCase: 'Heavy or fragile products needing reinforced closure panels.',
    features: ['Extended flap coverage', 'Reinforced top/bottom', 'Custom flap score positions', 'Double wall option', 'Hand-hole or ventilation cutouts optional', 'Print across flap spans'],
    applications: ['Appliances and hardware', 'Automotive parts', 'Glass with edge protection', 'Oversized retail transit', 'Cold-chain secondary cartons'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Flap', value: 'Full panel width — length custom to depth' }],
  },
  {
    id: 'one-piece-folder',
    slug: 'one-piece-folder',
    title: 'One Piece Folder',
    subtitle: 'Wraparound OPF shipper',
    description:
      'One-piece folder (OPF) shippers use a single scored blank wrapped around the product, reducing void space versus a fixed RSC cube. Common for books, framed prints, and flat goods.',
    useCase: 'Flat or shallow products with variable thickness.',
    features: ['Single-piece wraparound blank', 'Close product fit', 'Reduced void fill', 'Quick hand wrap pack', 'Litho or flexo print', 'Custom depth scores'],
    applications: ['Books and media', 'Framed art and prints', 'Textiles and apparel flats', 'Electronics panels', 'Promotional flat packs'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Style', value: 'FEFCO 0401 / 0410 family (OPF)' }],
  },
  {
    id: 'corrugated-mailer',
    slug: 'corrugated-mailer',
    title: 'Mailer',
    subtitle: 'Die-cut self-lock mailer',
    description:
      'Corrugated mailers use die-cut self-locking tabs or tuck closures on E- or B-flute board for branded parcel delivery without relying on shipper tape.',
    useCase: 'DTC subscription and product delivery in fluted board.',
    features: ['Self-lock or tuck mailer dieline', 'E-flute for retail print', 'No tape closure (typical)', 'Inside/outside print', 'Flat-packed inbound', 'Upgrade to B-flute for weight'],
    applications: ['Subscription commerce', 'Apparel parcels', 'Cosmetics mailers', 'Welcome kits', 'B2C replenishment'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Closure', value: 'Roll-end, front tuck, or tab lock — per dieline' }],
  },
  {
    id: 'corrugated-telescope',
    slug: 'corrugated-telescope',
    title: 'Telescope',
    subtitle: 'Two-piece corrugated lid & base',
    description:
      'Telescope corrugated packs use a separate lid and base that slide together — ideal for shallow or variable-height products and strong edge protection.',
    useCase: 'Apparel, framed goods, and adjustable-depth shipments.',
    features: ['Separate lid and base', 'Adjustable overlap depth', 'Strong sidewall stacking', 'Litho-lam lid graphics', 'Hand holes optional', 'Single or double wall'],
    applications: ['Apparel sets', 'Picture frames', 'Gift hampers', 'Retail display refill cartons', 'Multi-SKU depth variants'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Telescope', value: 'Lid depth 25–75 mm overlap typical — custom' }],
  },
  {
    id: 'corrugated-tray',
    slug: 'corrugated-tray',
    title: 'Tray',
    subtitle: 'Open corrugated tray',
    description:
      'Corrugated trays provide open-top handling, multipack carrying, and warehouse organization. Walls can be low for display or high for transit support.',
    useCase: 'Produce, beverages, warehouse picking, and display refill.',
    features: ['Open-top access', 'Stackable sidewalls', 'Optional print wraps', 'Handles or die-cut grips', 'Divider scores optional', 'E or B flute'],
    applications: ['Beverage multipacks', 'Produce and bakery trays', 'Warehouse pick bins', 'Retail counter refill', 'Automated packing lines'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Depth', value: 'Tray height custom; hand-holes on request' }],
  },
  {
    id: 'corrugated-die-cut',
    slug: 'corrugated-die-cut',
    title: 'Die Cut',
    subtitle: 'Custom profile corrugated',
    description:
      'Custom die-cut corrugated structures are engineered for product outline, integrated handles, locking features, or combined shipper-display conversion.',
    useCase: 'Irregular products and campaign-specific shippers.',
    features: ['Custom CAD dieline', 'Integrated locks and handles', 'Prototype structural test', 'Short-run digital print', 'Insert lock-out scores', 'Combine with partitions'],
    applications: ['Promotional kits', 'Irregular-shape products', 'Retail launch packs', 'POS combined shippers', 'OEM protective packs'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Tooling', value: 'Cutting die + prototype approval before volume' }],
  },
  {
    id: 'partition-box',
    slug: 'partition-box',
    title: 'Partition Box',
    subtitle: 'Cells and dividers in transit',
    description:
      'Partition cartons use internal corrugated dividers — integral or separate — to isolate bottles, jars, or components and prevent contact damage in transit.',
    useCase: 'Multipacks of glass, ceramics, or sensitive components.',
    features: ['Custom cell count and pitch', 'Interlocking partition sheets', 'Combined outer RSC + inner cells', 'Edge cradles for bottles', 'Print on outer shell', 'Single or double wall outer'],
    applications: ['Bottle and jar packs', 'Glassware sets', 'Cosmetics multiples', 'Spare parts kits', 'Laboratory consumables'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Partitions', value: 'C-style, H-style, or bespoke slot partitions' }],
  },
  {
    id: 'corrugated-display-box',
    slug: 'corrugated-display-box',
    title: 'Display Box',
    subtitle: 'Ship-to-shelf corrugated display',
    description:
      'Corrugated display boxes ship products to retail and convert to shelf or counter presentation with tear-away fronts, headers, or pre-scored merchandising panels.',
    useCase: 'FMCG ship-to-shelf and promotional retail units.',
    features: ['Tear strip or perforated front', 'Header for shelf messaging', 'Pre-packed facings', 'Replenishment-friendly', 'Litho retail graphics', 'PDQ / counter formats'],
    applications: ['Snacks and confectionery', 'Health and beauty counter packs', 'Seasonal promotions', 'Electronic accessory PDQs', 'Convenience retail refills'],
    specifications: [...baseCorrugatedSpecs(), { label: 'Retail conversion', value: 'Tear front, fold-down header, or open tray facing' }],
  },
];

export type CorrugatedBoxDetailEnrichment = {
  descriptionParagraphs: string[];
  keyFeatures: string[];
  faqs: CorrugatedProductFaq[];
  specCards: CorrugatedProductSpecCard[];
  galleryCaptions: string[];
};

const sharedCorrugatedSpecCards = (): CorrugatedProductSpecCard[] => [
  {
    iconName: 'Layers',
    title: 'Flute & wall',
    description: `${CORRUGATED_FLUTE_SPEC.split(',')[0]}… and ${CORRUGATED_WALL_SPEC.split(';')[0]} — matched to weight and stack height.`,
  },
  {
    iconName: 'Box',
    title: 'Style codes',
    description: 'Dielines follow FEFCO / ISO styles where applicable (RSC, HSC, FOL, OPF) for clear production specs.',
  },
  {
    iconName: 'Printer',
    title: 'Print methods',
    description: 'Flexo on kraft, litho-laminated faces, and digital options for short runs.',
  },
  {
    iconName: 'ShieldCheck',
    title: 'Transit strength',
    description: 'Board grade upgraded for export, high stack, or fragile contents; edge crush targets on request.',
  },
];

export const CORRUGATED_BOX_PRODUCT_DETAIL: Partial<Record<string, CorrugatedBoxDetailEnrichment>> =
  Object.fromEntries(
    CORRUGATED_BOX_PRODUCTS.map((p) => [
      p.slug,
      {
        descriptionParagraphs: [
          p.description,
          p.useCase,
          'AGL Creatives specifies flute, wall, liner, and closure for your product weight, pallet pattern, and print artwork. Share courier rules and stack height so BCT targets are aligned before production.',
        ],
        keyFeatures: p.features,
        galleryCaptions: [
          'Corrugated shipper — exterior view',
          'Flute / structure reference',
          'Transit or warehouse context',
          'Open or stacked carton view',
          'Print and liner detail',
        ],
        specCards: sharedCorrugatedSpecCards(),
        faqs: [
          {
            question: `When should I choose ${p.title} versus a standard RSC?`,
            answer:
              p.slug === 'regular-slotted-container'
                ? 'RSC is the default when you need a cost-efficient rectangular shipper. Upgrade to FOL, partitions, or die-cut when weight, fragility, or retail conversion requires it.'
                : `Use ${p.title} when the product handling, retail conversion, or structural needs match this style — we can recommend RSC instead if it is sufficient.`,
          },
          {
            question: 'Which flute is best for printing?',
            answer:
              'E-flute and litho-laminated white liners give the cleanest retail graphics. B-flute and C-flute suit heavier transit. AB or double wall combine print surface with strength.',
          },
          {
            question: 'Can you print on the inside of the carton?',
            answer:
              'Yes, where the production method allows — common for unboxing instructions or brand messaging on mailer-style die-cuts.',
          },
        ],
      },
    ]),
  );