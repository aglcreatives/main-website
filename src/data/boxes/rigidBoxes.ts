type Specification = { label: string; value: string };

type RigidProductFaq = { question: string; answer: string };
type RigidProductSpecCard = {
  iconName: 'Layers' | 'ShieldCheck' | 'Sparkles' | 'Leaf' | 'Printer' | 'Scissors' | 'Box' | 'Clock';
  title: string;
  description: string;
};

export { RIGID_BOX_CATEGORY_IMAGE, RIGID_BOX_IMAGE_PATHS } from './boxImagePaths';

export const RIGID_GREYBOARD_SPEC =
  '1200 GSM, 1400 GSM, 1570 GSM, 1800 GSM, 2000 GSM greyboard (chipboard core); or 1.5 mm, 2.0 mm, 2.5 mm, 3.0 mm board caliper';

export const RIGID_WRAP_SPEC =
  '128 GSM, 157 GSM, 200 GSM coated art paper; linen, leatherette, kraft, or specialty textured wrap';

export const RIGID_PRINT_SPEC =
  'CMYK offset or digital, Pantone spot colours (typically 1–4), interior print where structure allows';

export const RIGID_FINISH_SPEC =
  'Matte lamination, gloss lamination, soft-touch lamination, spot UV, aqueous coating, hot foil stamping, emboss / deboss';

const baseRigidSpecs = (): Specification[] => [
  { label: 'Board (greyboard core)', value: RIGID_GREYBOARD_SPEC },
  { label: 'Wrap / facing paper', value: RIGID_WRAP_SPEC },
  { label: 'Printing', value: RIGID_PRINT_SPEC },
  { label: 'Finishing', value: RIGID_FINISH_SPEC },
  { label: 'Inserts', value: 'EVA, foam, molded pulp, paperboard trays, or fabric-lined cavities — custom to product' },
  { label: 'Typical MOQ', value: '250 units (higher for custom shapes or specialty wraps; confirm on quote)' },
  { label: 'Production lead time', value: '10–14 business days after approved artwork and sample sign-off' },
  { label: 'Size', value: 'Custom internal length × width × depth (mm or cm)' },
];

export type RigidBoxProductDefinition = {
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

export const RIGID_BOX_PRODUCTS: RigidBoxProductDefinition[] = [
  {
    id: 'two-piece-rigid-box',
    slug: 'two-piece-rigid-box',
    title: 'Two Piece / Lid & Base',
    subtitle: 'Classic lift-off lid and separate base',
    description:
      'A two-piece rigid box consists of a separate lift-off lid and a wrapped base. The lid telescopes over the base sidewalls to protect the product and create a classic premium unboxing reveal. Corners are formed from wrapped greyboard with tight edge finishing, and the interior can accept foam, molded pulp, or paperboard inserts.',
    useCase:
      'Widely used where a traditional gift-box reveal is required without hinges or magnets.',
    features: [
      'Separate lid and base — no hinge hardware',
      'Telescoping lid fit for sidewall protection',
      'Wrapped greyboard with clean turned-in edges',
      'Full-panel exterior and interior wrap print options',
      'Compatible with EVA, foam, or paperboard inserts',
      'Ribbon lift tab or thumb notch options on request',
    ],
    applications: [
      'Apparel and fashion accessories',
      'Jewelry and watches',
      'Confectionery and gourmet food gifts',
      'Corporate gift sets',
      'Cosmetics and fragrance kits',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Closure',
        value: 'Lift-off lid; optional ribbon pull, thumb notch, or belly band',
      },
    ],
  },
  {
    id: 'magnetic-closure',
    slug: 'magnetic-closure',
    title: 'Magnetic Closure',
    subtitle: 'Hinged rigid box with concealed magnets',
    description:
      'A magnetic closure rigid box combines a hinged flap or book-style opening with concealed neodymium magnets embedded in the flap and front panel. The box closes with a satisfying snap, stays closed in transit, and supports high-end wrapped finishes on the exterior and interior.',
    useCase:
      'The standard for luxury DTC, fragrance, electronics accessories, and executive gifting.',
    features: [
      'Concealed neodymium magnets in flap and front wall',
      'Hinged lid or book-style opening',
      'Reinforced greyboard spine and corners',
      'Soft-touch, matte, or gloss wrap lamination',
      'Optional ribbon lift, foam bed, or molded insert',
      'Suitable for deep lids and presentation trays',
    ],
    applications: [
      'Fragrance and beauty gift sets',
      'Consumer electronics and accessories',
      'Launch kits and influencer mailers',
      'Corporate gifting and VIP packaging',
      'Wine and spirits presentation',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Magnet / closure',
        value:
          'Concealed disc magnets (strength matched to box size); optional auxiliary magnet pairs on side panels',
      },
      { label: 'Hinge', value: 'Wrapped paper hinge or reinforced board spine joint' },
    ],
  },
  {
    id: 'hinged-lid',
    slug: 'hinged-lid',
    title: 'Hinged Lid',
    subtitle: 'Permanently attached rigid cover',
    description:
      'A hinged lid rigid box uses a continuous wrapped spine so the lid stays attached to the base. The cover pivots from the back edge, making the box easy to open repeatedly for display, sampling, or reuse without misplacing the lid.',
    useCase:
      'Ideal for keepsake packaging, product demos, and retail sets opened many times.',
    features: [
      'Permanently attached lid — no separate pieces',
      'Reinforced spine for repeated opening',
      'Optional magnet or friction catch at front',
      'Large interior cavity for layered inserts',
      'Exterior and interior wrap printing',
      'Velvet or paper lining options',
    ],
    applications: [
      'Watches and wearable tech',
      'Collectibles and memorabilia',
      'Medical device kits (non-sterile presentation)',
      'Premium stationery and pen sets',
      'Retail sample kits',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Hinge',
        value: 'Wrapped board living hinge or reinforced fabric / paper hinge tape inside spine',
      },
      {
        label: 'Front catch',
        value: 'Friction fit, magnet pair, or ribbon tie — specified to opening force',
      },
    ],
  },
  {
    id: 'book-style-rigid-box',
    slug: 'book-style-rigid-box',
    title: 'Book Style',
    subtitle: 'Book-opening presentation box',
    description:
      'Book-style rigid boxes open horizontally like a hardcover book, exposing a large storytelling surface on the cover and inside panels. A spine hinge links the base and cover, and magnets or ribbons can secure the closure when closed.',
    useCase:
      'Used for media kits, document sets, multi-layer product stories, and curated launch boxes.',
    features: [
      'Horizontal book-style opening',
      'Wide printable cover and end panels',
      'Magnetic, ribbon, or elastic closures',
      'Multi-tier foam or paperboard insert layouts',
      'Ribbon book-markers or pull tabs optional',
      'Strong shelf presence in retail',
    ],
    applications: [
      'Media and press kits',
      'Limited-edition product launches',
      'Corporate onboarding kits',
      'Wine and spirits gift books',
      'Jewelry lookbooks with product wells',
    ],
    specifications: [
      ...baseRigidSpecs(),
      { label: 'Opening', value: 'Horizontal book hinge; optional 180° lay-flat spine' },
      {
        label: 'Closure',
        value: 'Magnet pairs, ribbon ties, or hidden elastic band',
      },
    ],
  },
  {
    id: 'drawer-style-rigid-box',
    slug: 'drawer-style-rigid-box',
    title: 'Drawer / Slide',
    subtitle: 'Sliding tray in a rigid sleeve',
    description:
      'A drawer-style rigid box pairs a rigid inner tray with a wrapped outer sleeve. The tray slides out to reveal the product in a controlled motion, often with a ribbon pull, thumb cut-out, or finger notch. Sleeves can be fully printed inside and out.',
    useCase:
      'Popular for jewelry, tech accessories, and specialty foods where ritual unboxing matters.',
    features: [
      'Inner tray slides from outer sleeve',
      'Ribbon pull, thumb notch, or finger hole options',
      'Sleeve and tray can use contrasting wraps',
      'Foam or flock-lined cavities',
      'Stackable sleeve for retail display',
      'Drawer can be single or double depth',
    ],
    applications: [
      'Jewelry and fine accessories',
      'Mobile accessories and earbuds',
      'Artisan chocolate and confectionery',
      'Limited-run cosmetics',
      'Collectible figurines',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Slide mechanism',
        value: 'Tray-to-sleeve clearance tuned for smooth pull; optional felt runners',
      },
      { label: 'Pull feature', value: 'Grosgrain ribbon, leather tab, die-cut thumb hole' },
    ],
  },
  {
    id: 'shoulder-neck-rigid-box',
    slug: 'shoulder-neck-rigid-box',
    title: 'Shoulder Neck',
    subtitle: 'Stepped inner neck and lid alignment',
    description:
      'Shoulder-neck rigid boxes use an inner neck (shoulder) that rises from the base so the lid drops over it with precision. The step creates a layered reveal, hides sidewall thickness, and gives a jewelry-box or fragrance-carton feel.',
    useCase:
      'Common in fragrance, watches, and confectionery where fit and reveal are critical.',
    features: [
      'Inner neck for guided lid alignment',
      'Stepped reveal between base and lid',
      'Contrast wrap on neck, lid, and base',
      'Precise lid-to-neck tolerance',
      'Foam or molded inserts for bottles',
      'Premium turned edges on neck piece',
    ],
    applications: [
      'Perfume and fragrance bottles',
      'Watches and bracelets',
      'High-end confectionery',
      'Corporate awards',
      'Collector items',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Neck / shoulder',
        value: 'Inner neck height and wall thickness custom to bottle or product diameter',
      },
      { label: 'Lid fit', value: 'Telescoping lid over neck with 0.5–1.5 mm running clearance' },
    ],
  },
  {
    id: 'collapsible-rigid-box',
    slug: 'collapsible-rigid-box',
    title: 'Collapsible',
    subtitle: 'Fold-flat premium rigid construction',
    description:
      'Collapsible rigid boxes use scored greyboard joints and magnetic or tab closures so the box ships and stores flat, then assembles into a rigid premium feel at pack-out. This reduces inbound freight and warehouse volume versus fully erected setup boxes.',
    useCase:
      'E-commerce gift programs and brands balancing premium feel with logistics cost.',
    features: [
      'Ships flat — assembles at pack-out',
      'Scored joints with reinforced corners when erected',
      'Magnetic flap or tuck-tab closure options',
      'Comparable perceived quality to solid rigid',
      'Lower cube for international freight',
      'Printed assembly instructions inside optional',
    ],
    applications: [
      'DTC gift and subscription programs',
      'Export retail launches',
      'Seasonal promotional kits',
      'Employee welcome boxes',
      'Retailers with limited storage space',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Flat-pack size',
        value: 'Erected-to-flat ratio typically 3:1 to 5:1 depending on depth',
      },
      {
        label: 'Assembly',
        value: 'Hand erect with magnetic catch; no tools; 15–45 seconds typical',
      },
    ],
  },
  {
    id: 'clamshell-rigid-box',
    slug: 'clamshell-rigid-box',
    title: 'Clamshell',
    subtitle: 'Two-panel hinged wraparound',
    description:
      'Clamshell rigid boxes form two symmetrical panels joined by a spine, enclosing the product like a case. They offer wraparound protection, lay-flat opening, and a clean silhouette for delicate or high-value items.',
    useCase:
      'Presentation sets, delicate goods, and products that need full perimeter protection.',
    features: [
      'Two-panel wraparound enclosure',
      'Spine hinge with optional magnet catch',
      'Lay-flat opening for display',
      'Edge-to-edge wrap graphics',
      'Foam or silk insert beds',
      'Can mirror book-style or shallow case profiles',
    ],
    applications: [
      'Delicate electronics',
      'Presentation and award sets',
      'Medical aesthetics devices (presentation)',
      'Luxury stationery',
      'Museum and collector editions',
    ],
    specifications: [
      ...baseRigidSpecs(),
      { label: 'Profile', value: 'Shallow case or deep clamshell — depth custom to product' },
      { label: 'Spine', value: 'Wrapped board spine; optional metal spine stiffener on large formats' },
    ],
  },
  {
    id: 'rigid-telescope',
    slug: 'rigid-telescope',
    title: 'Telescope',
    subtitle: 'Deep telescoping lid over base',
    description:
      'Telescope rigid boxes use a deep lid that slides over the base sidewalls for extra compression strength and a dramatic reveal. The overlap length can be tuned for protection and aesthetics.',
    useCase:
      'Apparel, premium gifts, and products needing tall sidewall protection.',
    features: [
      'Deep lid overlap for rigidity',
      'Extra sidewall protection in transit',
      'Removable lid for full product reveal',
      'Optional ribbon under lid for lift assist',
      'Contrast interior wrap',
      'Stackable lid for display',
    ],
    applications: [
      'Apparel and scarf sets',
      'Premium footwear accessories',
      'Large gift assortments',
      'High-value retail bundles',
      'Corporate anniversary gifts',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Telescope overlap',
        value: 'Typical 25 mm, 40 mm, 60 mm, or full-depth sidewall overlap — specified to height',
      },
      { label: 'Lid removal', value: 'Straight lift-off; optional finger notches' },
    ],
  },
  {
    id: 'rigid-custom-shape',
    slug: 'rigid-custom-shape',
    title: 'Custom Shape',
    subtitle: 'Bespoke rigid engineering',
    description:
      'Custom-shape rigid boxes are engineered around an unusual product outline, brand icon, or experiential opening sequence. Structural design, tool paths, and wrap artwork are developed together so the finished box matches both logistics and brand storytelling.',
    useCase:
      'Limited editions, influencer campaigns, and products that need a non-rectangular silhouette.',
    features: [
      'Custom structural CAD and prototyping',
      'Non-rectangular silhouettes (hexagon, round, house, logo outline)',
      'Integrated handles, windows, or dual openings',
      'Mixed materials — board, acrylic window, ribbon features',
      'Engineered insert matching product topology',
      'Prototype sample before volume tooling',
    ],
    applications: [
      'Limited-edition launches',
      'Brand mascot or icon shapes',
      'Experiential retail pop-ups',
      'Influencer and PR kits',
      'Award and trophy presentation',
    ],
    specifications: [
      ...baseRigidSpecs(),
      {
        label: 'Engineering',
        value: 'Structural mock-up, CAD dielines, and sample approval before production',
      },
      {
        label: 'Tooling',
        value: 'Custom cutting forms and fixtures; lead time may extend for first run',
      },
    ],
  },
];

export type RigidProductDetailEnrichment = {
  descriptionParagraphs: string[];
  keyFeatures: string[];
  faqs: RigidProductFaq[];
  specCards: RigidProductSpecCard[];
  galleryCaptions: string[];
};

export const RIGID_PRODUCT_DETAIL: Partial<Record<string, RigidProductDetailEnrichment>> =
  Object.fromEntries(
    RIGID_BOX_PRODUCTS.map((p) => [
      p.slug,
      {
        descriptionParagraphs: [
          p.description,
          p.useCase,
          'AGL Creatives builds rigid boxes with wrapped greyboard construction. Share your product dimensions, desired board grade, wrap material, print artwork, and insert requirements — we prepare dielines, prototypes, and production specifications for your sign-off.',
        ],
        keyFeatures: p.features,
        galleryCaptions: [
          'Primary product view — exterior wrap and proportions',
          'Opening or alternate angle showing structure',
          'Detail reference for materials and finish',
          'Context shot for scale and presentation',
          'Additional angle for unboxing and display',
        ],
        specCards: [
          {
            iconName: 'Layers',
            title: 'Board grades',
            description: `Greyboard options: ${RIGID_GREYBOARD_SPEC.split(';')[0]}. Grade is matched to product weight and handling.`,
          },
          {
            iconName: 'Sparkles',
            title: 'Wrap & finish',
            description: `Wrap stocks: ${RIGID_WRAP_SPEC}. Finishes include ${RIGID_FINISH_SPEC.split(',')[0]}, and more on quote.`,
          },
          {
            iconName: 'Printer',
            title: 'Print coverage',
            description:
              'Exterior and interior CMYK, Pantone spots, foil, and embossing are available where the structure allows wrap access.',
          },
          {
            iconName: 'ShieldCheck',
            title: 'Protection',
            description:
              'Custom foam, molded pulp, or paperboard inserts cradle the product for transit and retail display.',
          },
        ],
        faqs: [
          {
            question: `What board thickness should I choose for ${p.title.toLowerCase()} boxes?`,
            answer: `For most retail gifts, 1400–1800 GSM greyboard is common. Heavier items or large formats may use 2000 GSM. We recommend a sample once your product weight and fill are known.`,
          },
          {
            question: 'Can magnets be added or upgraded?',
            answer:
              p.slug === 'magnetic-closure' || p.slug === 'collapsible-rigid-box' || p.slug === 'book-style-rigid-box'
                ? 'Yes. Magnet strength and count are sized to your box dimensions and desired closing force.'
                : 'Magnetic catches can be added on several rigid formats where hinge or flap geometry allows concealed placement.',
          },
          {
            question: 'Do you provide prototypes before bulk production?',
            answer:
              'Yes. White prototypes or fully printed pre-production samples are available so structure, fit, and finish can be approved before the main run.',
          },
        ],
      },
    ]),
  );