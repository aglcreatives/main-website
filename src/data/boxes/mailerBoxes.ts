type Specification = { label: string; value: string };

type MailerProductFaq = { question: string; answer: string };
type MailerProductSpecCard = {
  iconName: 'Layers' | 'ShieldCheck' | 'Sparkles' | 'Leaf' | 'Printer' | 'Scissors' | 'Box' | 'Clock';
  title: string;
  description: string;
};

export { MAILER_BOX_CATEGORY_IMAGE, MAILER_BOX_IMAGE_PATHS } from './boxImagePaths';

export const MAILER_BOARD_SPEC =
  'E-flute (1.5–1.8 mm), B-flute (3.0 mm), or N-flute micro-flute; white-top kraft, kraft, or coated liner';

export const MAILER_WALL_SPEC =
  'Single wall (3-ply) standard; double wall (5-ply) for heavier or fragile DTC shipments';

export const MAILER_PRINT_SPEC =
  'CMYK litho-laminated liner, flexographic print on kraft, digital short runs, full inside + outside coverage';

export const MAILER_FINISH_SPEC =
  'Water-based coating, matte/gloss lamination on liner, aqueous varnish, soft-touch lamination (litho)';

const baseMailerSpecs = (): Specification[] => [
  { label: 'Board / flute', value: MAILER_BOARD_SPEC },
  { label: 'Wall construction', value: MAILER_WALL_SPEC },
  { label: 'Printing', value: MAILER_PRINT_SPEC },
  { label: 'Finishing', value: MAILER_FINISH_SPEC },
  { label: 'Closure', value: 'Self-lock, tuck, or friction lock — structure-specific (see below)' },
  { label: 'Typical MOQ', value: '250 units (digital / short-run options from 100 — confirm on quote)' },
  { label: 'Production lead time', value: '6–9 business days after approved artwork; new dies add 3–5 days' },
  { label: 'Size', value: 'Custom internal dimensions; common DTC formats or bespoke dieline' },
];

export type MailerBoxProductDefinition = {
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

export const MAILER_BOX_PRODUCTS: MailerBoxProductDefinition[] = [
  {
    id: 'roll-end-tuck-top',
    slug: 'roll-end-tuck-top',
    title: 'Roll End Tuck Top',
    subtitle: 'Classic subscription-style mailer',
    description:
      'Roll end tuck top (RETT) mailers score and roll the end panels for sidewall strength, then close with a tuck-top lid that frictions into the front panel. They ship flat, assemble in seconds, and need no tape for standard weights — the go-to branded shipper for DTC.',
    useCase: 'Subscription programs, apparel ships, and cosmetics mailers.',
    features: [
      'Rolled end walls for stacking strength',
      'Tuck-top lid — no tape required',
      'Printable inside and outside liner',
      'Flat-packed blanks for storage efficiency',
      'Optional thumb notch or tear strip',
      'E-flute or B-flute board options',
    ],
    applications: [
      'Subscription boxes',
      'Apparel and soft goods',
      'Beauty and skincare kits',
      'Welcome and onboarding kits',
      'Influencer seeding packs',
    ],
    specifications: [
      ...baseMailerSpecs(),
      { label: 'Structure', value: 'Roll end tuck top (RETT); tuck friction + optional security sticker' },
      { label: 'Assembly', value: 'Hand erect ~10–20 seconds; training dieline guide available' },
    ],
  },
  {
    id: 'roll-end-front-tuck',
    slug: 'roll-end-front-tuck',
    title: 'Roll End Front Tuck',
    subtitle: 'Front-panel tuck closure',
    description:
      'Roll end front tuck mailers roll the end panels like RETT but tuck the front closure panel into the body for a clean opening line and secure front edge. The reveal feels more “premium unboxing” than a standard shipper flap.',
    useCase: 'Premium e-commerce brands wanting a front-lock presentation.',
    features: [
      'Front tuck locks into body slot',
      'Rolled ends for edge protection',
      'Large front panel for brand graphics',
      'Inside print for unboxing experience',
      'Optional tissue or insert anchor tabs',
      'Compatible with E- and B-flute',
    ],
    applications: [
      'Premium DTC gift shipments',
      'Limited-drop merchandise',
      'Corporate swag mailers',
      'Retail replenishment shippers',
      'High-AOV ecommerce orders',
    ],
    specifications: [
      ...baseMailerSpecs(),
      { label: 'Structure', value: 'Roll end front tuck; front panel engagement depth custom' },
      { label: 'Opening', value: 'Front tuck release; optional pull tab on front lip' },
    ],
  },
  {
    id: 'self-locking-mailer',
    slug: 'self-locking-mailer',
    title: 'Self Locking',
    subtitle: 'Tab-interlock assembly',
    description:
      'Self-locking mailers use precision die-cut tabs and slots so the box erects and closes without glue or tape. Packers fold the bottom interlock, load the product, and close the lid into matching tabs — ideal for high-throughput fulfillment.',
    useCase: 'Fast fulfillment lines and sample programs with minimal pack materials.',
    features: [
      'Bottom and lid tab interlocks',
      'No adhesive or tape for closure',
      'Consistent pack time across shifts',
      'Full-surface print inside and out',
      'Optional dust flaps on lid',
      'Nested flat-blank warehousing',
    ],
    applications: [
      'Sample and trial-size products',
      'Subscription refills',
      'Accessories and small hard goods',
      'Marketing kit fulfillment',
      'Marketplace seller branded ships',
    ],
    specifications: [
      ...baseMailerSpecs(),
      { label: 'Locking', value: '1-2-3 bottom + lid tuck tabs; tab thickness matched to flute' },
      { label: 'Weight guide', value: 'E-flute to ~2 kg typical; B-flute or double wall for heavier SKUs' },
    ],
  },
  {
    id: 'mailer-die-cut',
    slug: 'mailer-die-cut',
    title: 'Die Cut',
    subtitle: 'Custom dieline mailer',
    description:
      'Custom die-cut mailers are engineered around product depth, insert layout, tear strips, thumb holes, or branded opening rituals. New cutting forms are developed with structural testing so the mailer survives courier handling while matching your brand experience.',
    useCase: 'Campaign launches, irregular products, and distinctive unboxing mechanics.',
    features: [
      'Bespoke dieline and CAD layout',
      'Integrated handles, holes, or reveal panels',
      'Custom insert lock points',
      'Prototype and edge-crush review',
      'Short-run digital or litho print',
      'Mix of tuck, lock, and friction features',
    ],
    applications: [
      'Product launch campaigns',
      'Irregular-shape merchandise',
      'Brand-collaboration kits',
      'Collector and hobby goods',
      'PR and influencer boxes',
    ],
    specifications: [
      ...baseMailerSpecs(),
      { label: 'Tooling', value: 'Custom cutting die; prototype batch before volume' },
      { label: 'Structural test', value: 'BCT / drop guidance aligned to courier rules on request' },
    ],
  },
  {
    id: 'corrugated-mailer-box',
    slug: 'corrugated-mailer-box',
    title: 'Corrugated Mailer',
    subtitle: 'Flute-cushioned shipper',
    description:
      'Corrugated mailer boxes pair self-locking or tuck mailer geometry with flute cushioning for glass, ceramics, electronics accessories, and other fragile DTC goods. Board grade and double-wall upgrades are selected from product weight and courier drop expectations.',
    useCase: 'Fragile ecommerce shipments needing flute protection and brand print.',
    features: [
      'Fluted corrugated cushioning',
      'Self-lock or tuck mailer closure',
      'Kraft or white-top print surfaces',
      'Optional interior padding zones',
      'Litho or flexo brand coverage',
      'Upgrade path to double-wall',
    ],
    applications: [
      'Fragile cosmetics and glass',
      'Electronics accessories',
      'Home fragrance and candles',
      'Artisan food gifts',
      'Boutique home goods',
    ],
    specifications: [
      ...baseMailerSpecs(),
      { label: 'Protection', value: 'E-flute standard; B-flute or 5-ply for fragile / heavy items' },
      { label: 'Closure', value: 'Self-lock tabs or roll-end tuck — specified with weight' },
    ],
  },
  {
    id: 'rigid-mailer',
    slug: 'rigid-mailer',
    title: 'Rigid Mailer',
    subtitle: 'Stiff board document-style mailer',
    description:
      'Rigid mailers use heavy paperboard or laminated board (not fluted corrugated) to protect flat, delicate, or high-value items in a slim parcel profile. Think luxury documents, vinyl, books, certificates, or accessories that must not bend in transit.',
    useCase: 'Flat goods that cannot crease — premium posted experience.',
    features: [
      'High-bending-stiffness board',
      'Slim profile for letter-rate optimization where applicable',
      'Peel-strip or friction tuck closure',
      'Full-wrap print or sleeve labels',
      'Foam or board corner guards optional',
      'Tamper-evident tab options',
    ],
    applications: [
      'Certificates and premium documents',
      'Art prints and photo books',
      'Vinyl records and media',
      'Luxury accessories',
      'High-value samples',
    ],
    specifications: [
      ...baseMailerSpecs().map((row) =>
        row.label === 'Board / flute'
          ? {
              label: 'Board',
              value:
                '400 GSM, 500 GSM, 600 GSM folding box board or laminated greyboard sleeve; non-fluted',
            }
          : row.label === 'Wall construction'
            ? { label: 'Construction', value: 'Single or laminated 2-ply stiff board; no flute' }
            : row,
      ),
      { label: 'Profile', value: 'Slim depth — typically 15–40 mm internal' },
      { label: 'Closure', value: 'Tuck flap, peel-strip, or wafer seal; rigidity over cushion' },
    ],
  },
];

export type MailerBoxDetailEnrichment = {
  descriptionParagraphs: string[];
  keyFeatures: string[];
  faqs: MailerProductFaq[];
  specCards: MailerProductSpecCard[];
  galleryCaptions: string[];
};

const sharedMailerSpecCards = (): MailerProductSpecCard[] => [
  {
    iconName: 'Box',
    title: 'Board & flute',
    description: `${MAILER_BOARD_SPEC}. Grade matched to weight and courier handling.`,
  },
  {
    iconName: 'Printer',
    title: 'Brand print',
    description:
      'Inside and outside CMYK with litho liner, flexo on kraft, or digital for short runs.',
  },
  {
    iconName: 'Scissors',
    title: 'Dieline & lock',
    description:
      'Tabs, tucks, and roll ends are tuned so pack stations can hit consistent cycle times.',
  },
  {
    iconName: 'ShieldCheck',
    title: 'Transit fit',
    description:
      'Wall and flute upgraded when products are fragile; void fill and inserts available on quote.',
  },
];

export const MAILER_BOX_PRODUCT_DETAIL: Partial<Record<string, MailerBoxDetailEnrichment>> =
  Object.fromEntries(
    MAILER_BOX_PRODUCTS.map((p) => [
      p.slug,
      {
        descriptionParagraphs: [
          p.description,
          p.useCase,
          'AGL Creatives prepares mailer dielines for your SKU weight, print artwork, and fulfillment workflow. Share courier rules, average order weight, and inside print needs so flute, wall, and closure type are confirmed before production.',
        ],
        keyFeatures: p.features,
        galleryCaptions: [
          'Mailer exterior — branding and closure',
          'Assembly or open view',
          'Board and print reference',
          'E-commerce pack context',
          'Detail of tuck, roll end, or lock',
        ],
        specCards: sharedMailerSpecCards(),
        faqs: [
          {
            question: `What flute should I use for ${p.title.toLowerCase()} mailers?`,
            answer:
              p.slug === 'rigid-mailer'
                ? 'Rigid mailers use stiff paperboard (400–600 GSM), not flute. For corrugated mailers, E-flute suits most DTC under ~2 kg; B-flute or double wall helps fragile or heavier parcels.'
                : 'Most DTC mailers use E-flute for a clean print surface and smaller cube. B-flute adds cushioning for heavier items. We confirm after your product weight and fill are known.',
          },
          {
            question: 'Can mailers be printed inside and outside?',
            answer:
              'Yes. Inside print is popular for unboxing messages; artwork is prepared with bleed and panel layout for the specific dieline.',
          },
          {
            question: 'Do I need tape on these mailers?',
            answer:
              p.slug === 'rigid-mailer'
                ? 'Rigid mailers typically tuck or use peel-strip closure; tape is optional for extra security.'
                : 'Roll-end tuck, self-lock, and front-tuck designs are intended to close without tape. A branded tamper sticker is optional.',
          },
        ],
      },
    ]),
  );