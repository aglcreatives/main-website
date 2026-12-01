type Specification = { label: string; value: string };

type FoldingProductFaq = { question: string; answer: string };
type FoldingProductSpecCard = {
  iconName: 'Layers' | 'ShieldCheck' | 'Sparkles' | 'Leaf' | 'Printer' | 'Scissors' | 'Box' | 'Clock';
  title: string;
  description: string;
};

export { FOLDING_CARTON_CATEGORY_IMAGE, FOLDING_CARTON_IMAGE_PATHS } from './boxImagePaths';

export const FOLDING_BOARD_GSM =
  '250 GSM, 270 GSM, 300 GSM, 350 GSM, 400 GSM, 450 GSM (typical retail grades; caliper matched to product weight)';

export const FOLDING_SUBSTRATE_SPEC =
  'SBS (solid bleached sulfate), FBB / GC1–GC2 folding box board, kraft-backed board, recycled CCNB / duplex';

export const FOLDING_PRINT_SPEC =
  'CMYK process, Pantone spot colours (1–6), high-density retail graphics; interior print on select structures';

export const FOLDING_FINISH_SPEC =
  'Matte lamination, gloss lamination, soft-touch, aqueous coating, spot UV, foil stamping, emboss / deboss';

const baseFoldingSpecs = (): Specification[] => [
  { label: 'Paperboard grade', value: FOLDING_SUBSTRATE_SPEC },
  { label: 'Board caliper (GSM)', value: FOLDING_BOARD_GSM },
  { label: 'Printing', value: FOLDING_PRINT_SPEC },
  { label: 'Finishing', value: FOLDING_FINISH_SPEC },
  { label: 'Window film', value: 'Optional PET, PLA, or acetate patches — clear, anti-fog, or metallized' },
  { label: 'Typical MOQ', value: '500 units (lower MOQ possible on digital print runs — confirm on quote)' },
  { label: 'Production lead time', value: '5–7 business days after approved artwork (tooling add 2–4 days if new die)' },
  { label: 'Size', value: 'Custom flat or erected dimensions; dieline supplied for approval' },
];

export type FoldingCartonProductDefinition = {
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

export const FOLDING_CARTON_PRODUCTS: FoldingCartonProductDefinition[] = [
  {
    id: 'straight-tuck-end-box',
    slug: 'straight-tuck-end-box',
    title: 'Straight Tuck End',
    subtitle: 'Same-direction tuck end closures',
    description:
      'Straight tuck end (STE) cartons use top and bottom tuck flaps that fold in the same direction — typically toward the back panel. The front face stays clean for primary graphics, barcodes, and regulatory copy, making STE the default for shelf-facing retail packs.',
    useCase: 'The most common folding carton style for cosmetics, wellness, and boxed retail goods.',
    features: [
      'Top and bottom tucks close toward the same panel',
      'Uninterrupted front panel for brand artwork',
      'Compatible with tuck-style windows and hang-tabs',
      'Flat-shipped blanks for efficient storage',
      'Hand or automatic vertical carton erection',
      'Optional friction lock or slit locks on tucks',
    ],
    applications: [
      'Cosmetics and skincare cartons',
      'Tubes, bottles, and small rigid containers',
      'OTC and wellness retail packs',
      'Promotional gift cartons',
      'Electronics accessories',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      {
        label: 'Closure',
        value:
          'Straight tuck end (STE); optional reverse tuck on one end (STE-RTE hybrid) on request',
      },
      { label: 'Bottom style', value: 'Tuck flap closure; upgrade to auto-lock or glued bottom for weight' },
    ],
  },
  {
    id: 'reverse-tuck-end-box',
    slug: 'reverse-tuck-end-box',
    title: 'Reverse Tuck End',
    subtitle: 'Opposing tuck closures for efficient layout',
    description:
      'Reverse tuck end (RTE) cartons place the top and bottom tuck flaps on opposite panels — one tuck inserts from the front, the other from the back. The pattern nests efficiently on press sheets and packs quickly on manual lines.',
    useCase: 'Economical cartons for pharmaceuticals, personal care, and high-volume FMCG.',
    features: [
      'Opposing tuck directions for efficient nesting',
      'Compact flat-blank footprint',
      'Fast hand packing on counter lines',
      'Front and back panels available for print',
      'Optional security tab or thumb notch',
      'Suitable for automatic folder-gluer production',
    ],
    applications: [
      'Pharmaceuticals and nutraceuticals',
      'Personal care sachets and small bottles',
      'Confectionery and gum packs',
      'Hardware and DIY accessories',
      'Software and media sleeves',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Closure', value: 'Reverse tuck end (RTE) top and bottom' },
      { label: 'Panel print', value: 'Primary display on front; back panel for instructions and barcode' },
    ],
  },
  {
    id: 'auto-lock-bottom-box',
    slug: 'auto-lock-bottom-box',
    title: 'Auto Lock Bottom',
    subtitle: 'Pre-glued crash-lock base',
    description:
      'Auto-lock bottom cartons (crash-lock) ship flat with a pre-glued bottom that snaps into a load-bearing base when the carton is squared. Operators open the blank, pop the base, fill from the top, and tuck or glue the top closure.',
    useCase: 'Heavier retail items that need a stronger bottom than a simple tuck flap.',
    features: [
      'Pre-applied glue on bottom crash-lock',
      'Base locks automatically when erected',
      'Higher compression strength than tuck-only bottoms',
      'Top closure: tuck, slit lock, or glued seal',
      'Ideal for bottles, jars, and candles',
      'Compatible with window and insert designs',
    ],
    applications: [
      'Glass bottles and jars',
      'Candles and home fragrance',
      'Premium beverages in retail cartons',
      'Nutraceutical bottles',
      'Small appliances and accessories',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Bottom', value: 'Auto-lock / crash-lock (pre-glued); 350–450 GSM commonly specified' },
      { label: 'Top closure', value: 'Straight or reverse tuck; glue seal optional for tamper evidence' },
    ],
  },
  {
    id: 'snap-lock-bottom-box',
    slug: 'snap-lock-bottom-box',
    title: 'Snap Lock Bottom',
    subtitle: '1-2-3 interlocking base without pre-glue',
    description:
      'Snap-lock bottom cartons use interlocking bottom flaps (often called 1-2-3 bottom) that form a secure base when folded in sequence. No pre-glued bottom is required, so tooling and storage stay flexible while still supporting medium-weight products.',
    useCase: 'Medium-weight retail packs where flat shipping and manual assembly matter.',
    features: [
      'Interlocking 1-2-3 bottom sequence',
      'No pre-glued bottom — fully flat blank',
      'Stronger base than standard tuck bottom',
      'Manual or semi-automatic setup',
      'Top tuck or glued top options',
      'Cost-effective for seasonal or promotional runs',
    ],
    applications: [
      'Household and cleaning products',
      'Packaged foods (dry goods)',
      'Toys and games',
      'Stationery sets',
      'Gift and promotional cartons',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Bottom', value: 'Snap-lock (1-2-3) interlock; recommend 300–400 GSM for medium weights' },
      { label: 'Assembly', value: 'Hand erect; training leaflet available for pack-out teams' },
    ],
  },
  {
    id: 'seal-end-box',
    slug: 'seal-end-box',
    title: 'Seal End',
    subtitle: 'Glue-sealed ends for tamper resistance',
    description:
      'Seal-end cartons have end panels permanently glued during manufacturing, leaving a single filling opening (or automated end-loading). They are common in dairy, juice, pharmaceutical blister cards, and frozen food where tamper evidence and line speed matter.',
    useCase: 'High-speed filling lines and packs that must show clear tamper evidence.',
    features: [
      'Factory-glued end panels',
      'Tamper-evident closed ends',
      'Designed for auto cartoning equipment',
      'Compatible with pour spouts and fitments (application-specific)',
      'High stack strength when specified to contents',
      'Regulatory text zones on side panels',
    ],
    applications: [
      'Pharmaceutical cartons and OTC',
      'Frozen and refrigerated foods',
      'Beverage and juice cartons (board sleeve)',
      'Powdered drink and supplement packs',
      'High-volume FMCG',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'End seal', value: 'Glue-sealed manufacturer joint; fiber tear or peelable tape on request' },
      { label: 'Line integration', value: 'Dielines developed for vertical or horizontal cartoning machines' },
    ],
  },
  {
    id: 'four-corner-box',
    slug: 'four-corner-box',
    title: 'Four Corner',
    subtitle: 'Corner-locked tray-style carton',
    description:
      'Four-corner cartons fold into a shallow tray with corners that lock into place for quick setup. The wide opening suits flat products, baked goods in liners, or apparel folded in tissue.',
    useCase: 'Quick-setup trays with strong corner joints and open product access.',
    features: [
      'Four corner locks for fast erection',
      'Wide opening for easy packing',
      'Optional lid or sleeve as second piece',
      'Print on all four sides and base',
      'Flat-packed delivery',
      'Works with food-safe board options',
    ],
    applications: [
      'Apparel and folded garments',
      'Bakery items in grease-resistant liners',
      'Flat retail and promotional items',
      'Gift sets with open presentation',
      'Counter display trays',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Structure', value: 'Four-corner glued or locking tray; depth typically 25–80 mm' },
      { label: 'Pairing', value: 'Optional separate lid, window lid, or paperboard sleeve' },
    ],
  },
  {
    id: 'six-corner-box',
    slug: 'six-corner-box',
    title: 'Six Corner',
    subtitle: 'Extended corner support tray',
    description:
      'Six-corner cartons add extra corner panels for additional rigidity versus a four-corner tray. The structure supports heavier flat goods or larger printable panels for brand campaigns.',
    useCase: 'Premium flat packs and confectionery that need a sturdier tray base.',
    features: [
      'Six reinforced corner panels',
      'Increased torsional stiffness vs four-corner',
      'Large printable side areas',
      'Manual or automated setup',
      'Optional tuck lid or separate cover',
      'Suitable for heavier inserts',
    ],
    applications: [
      'Premium confectionery and chocolate flats',
      'Apparel sets and accessories',
      'Electronics flat packs',
      'Stationery and kit bundling',
      'Retail promotional trays',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Structure', value: 'Six-corner tray; 300–450 GSM typical for heavier contents' },
      { label: 'Closure', value: 'Open tray or paired tuck / glued lid' },
    ],
  },
  {
    id: 'folding-carton-tray',
    slug: 'folding-carton-tray',
    title: 'Tray',
    subtitle: 'Open-top paperboard tray',
    description:
      'Paperboard trays are open-top structures for organizing products inside shipper cartons, presenting multiples on shelf, or holding items in retail sets. Depth, cell count, and divider positions are customized to the SKU layout.',
    useCase: 'In-box organization, retail sets, and food sleeves requiring open access.',
    features: [
      'Open-top product access',
      'Custom depth and cell dividers',
      'Nestable or stackable options',
      'Printable interior and exterior',
      'Food-grade board available',
      'Pairs with outer shipper or sleeve',
    ],
    applications: [
      'Multipack food and beverage',
      'Cosmetic sets and sampling kits',
      'Retail counter displays',
      'Subscription insert trays',
      'Warehouse pick-and-pack organization',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Format', value: 'Open tray; glued corners or tuck-corner construction' },
      { label: 'Dividers', value: 'Single or multi-cell — cell width and count custom' },
    ],
  },
  {
    id: 'folding-carton-sleeve',
    slug: 'folding-carton-sleeve',
    title: 'Sleeve',
    subtitle: 'Wraparound branding band',
    description:
      'Paperboard sleeves wrap around a jar, tub, tray, or rigid inner pack to add 360° branding without a full enclosure. Slit, glue, or tuck closures keep the sleeve registered to the product.',
    useCase: 'Minimal-material branding over tubs, trays, or rigid inners.',
    features: [
      'Low material usage vs full carton',
      '360° graphics and regulatory copy',
      'Tuck, glue, or tear-strip closure',
      'Fits jars, tubs, and trays',
      'Quick change of seasonal artwork',
      'Optional hang-tab for peg display',
    ],
    applications: [
      'Food jars and deli tubs',
      'Soap and personal care refills',
      'Gift sets over rigid trays',
      'Promotional banding on multipacks',
      'Sustainable “label reduction” projects',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Closure', value: 'Glue seam, tuck tab, or tear-strip — matched to application speed' },
      { label: 'Fit', value: 'Inside circumference and height tolerance specified to ±0.5 mm typical' },
    ],
  },
  {
    id: 'pillow-box',
    slug: 'pillow-box',
    title: 'Pillow Box',
    subtitle: 'Curved tuck-end gift carton',
    description:
      'Pillow boxes use curved side panels and tuck-in ends to form a compact, gift-ready shape without rigid setup tooling. They assemble from a single die-cut blank and are popular for jewelry, confectionery, and event favors.',
    useCase: 'Small gifts and favors where a soft silhouette matters.',
    features: [
      'Curved pillow profile',
      'Tuck-in curved end closures',
      'Single-piece die-cut blank',
      'Ribbon slot or belly band options',
      'Premium print on curved surfaces',
      'Compact shipping as flat blanks',
    ],
    applications: [
      'Jewelry and accessories',
      'Wedding and event favors',
      'Confectionery portions',
      'Beauty sample packs',
      'Retail add-on gifts',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Profile', value: 'Pillow curve — length and arc radius custom to product' },
      { label: 'Board', value: '250–350 GSM typical for hand assembly and gift feel' },
    ],
  },
  {
    id: 'window-box',
    slug: 'window-box',
    title: 'Window Box',
    subtitle: 'Die-cut window with optional film',
    description:
      'Window cartons combine a die-cut aperture with optional clear film so shoppers see the product while it stays protected. Patch placement, film type, and food-contact compliance are specified to the category.',
    useCase: 'Shelf visibility for bakery, toys, cosmetics, and gift products.',
    features: [
      'Die-cut window — custom shape',
      'PET, PLA, or acetate patch options',
      'Anti-fog film for chilled bakery',
      'Tuck, auto-lock, or seal-end base styles',
      'Print around window with registration marks',
      'Child-resistant or tamper options on request',
    ],
    applications: [
      'Bakery and patisserie',
      'Cosmetics and color products',
      'Toys and collectibles',
      'Gift and seasonal SKUs',
      'Artisan food packs',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Window', value: 'Patch window or direct cut-out; film gauge 100–150 micron typical' },
      { label: 'Base style', value: 'STE, RTE, auto-lock, or snap-lock — per weight' },
    ],
  },
  {
    id: 'carrier-box',
    slug: 'carrier-box',
    title: 'Carrier Box',
    subtitle: 'Integrated handle multipack',
    description:
      'Carrier cartons include an integrated handle — die-cut, reinforced patch, or uplift handle — so multiple units or bottles can be carried in one branded pack. Hand-hole strength is engineered to the filled weight.',
    useCase: 'Beverage multipacks, gift bundles, and takeaway sample kits.',
    features: [
      'Integrated die-cut or patch handle',
      'Reinforced hand-hole with patch or extra ply',
      'Multi-cell partitions optional',
      'Print on handle and side panels',
      'Flat-packed or pre-glued handle options',
      'Compatible with auto-lock bases for bottles',
    ],
    applications: [
      'Craft beer and beverage carriers',
      'Gift and sample kits',
      'Takeaway meal bundles',
      'Promotional multipacks',
      'Cosmetic travel sets',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Handle', value: 'Die-cut hand hole with patch, uplift handle, or rope add-on' },
      { label: 'Load', value: 'Specified to filled weight — board grade upgraded for liquids / glass' },
    ],
  },
  {
    id: 'display-carton',
    slug: 'display-carton',
    title: 'Display Carton',
    subtitle: 'Shelf-ready transit-to-display',
    description:
      'Display cartons ship products to retail and convert to a branded shelf unit via a tear-away front, perforated panel, or pre-scored header. Graphics plan for both closed transit view and open shelf view.',
    useCase: 'Counter retail, snacks, cosmetics testers, and promotional shipper-displays.',
    features: [
      'Tear-away or perforated conversion panel',
      'Header card for shelf messaging',
      'Transit closure + display opening in one dieline',
      'Pre-packed product orientation',
      'Replenishable tray or tuck structure',
      'Barcodes positioned for scan at shelf',
    ],
    applications: [
      'Impulse snacks and confectionery',
      'Cosmetics testers and minis',
      'Electronic accessories',
      'Health and wellness counter packs',
      'Seasonal promotional displays',
    ],
    specifications: [
      ...baseFoldingSpecs(),
      { label: 'Conversion', value: 'Tear strip, perforated front, or fold-open shelf tray' },
      { label: 'Retail', value: 'Shelf width and facing count aligned to planogram' },
    ],
  },
];

export type FoldingCartonDetailEnrichment = {
  descriptionParagraphs: string[];
  keyFeatures: string[];
  faqs: FoldingProductFaq[];
  specCards: FoldingProductSpecCard[];
  galleryCaptions: string[];
};

const sharedFoldingSpecCards = (): FoldingProductSpecCard[] => [
  {
    iconName: 'Layers',
    title: 'Board grades',
    description: `Retail paperboard commonly runs ${FOLDING_BOARD_GSM.split('(')[0].trim()}. Grade is chosen from product weight and handling.`,
  },
  {
    iconName: 'Printer',
    title: 'Print & colour',
    description:
      'High-resolution CMYK and Pantone spots on SBS or FBB with proofing before production.',
  },
  {
    iconName: 'Scissors',
    title: 'Dieline engineering',
    description:
      'Scores, tucks, glue tabs, and windows are laid out for your filling equipment and pack speed.',
  },
  {
    iconName: 'Sparkles',
    title: 'Finishing',
    description: `Options include ${FOLDING_FINISH_SPEC.split(',')[0]}, foil, emboss, and tactile laminates.`,
  },
];

export const FOLDING_CARTON_PRODUCT_DETAIL: Partial<Record<string, FoldingCartonDetailEnrichment>> =
  Object.fromEntries(
    FOLDING_CARTON_PRODUCTS.map((p) => [
      p.slug,
      {
        descriptionParagraphs: [
          p.description,
          p.useCase,
          'AGL Creatives supplies dielines, print proofs, and samples for folding cartons. Share product dimensions, filling method (manual or automatic), weight, and artwork so board grade and closure style can be confirmed before production.',
        ],
        keyFeatures: p.features,
        galleryCaptions: [
          'Primary carton view — structure and print',
          'Angle showing tuck, lock, or tray profile',
          'Material and finish reference',
          'Retail or shelf context',
          'Additional detail for closure or window',
        ],
        specCards: sharedFoldingSpecCards(),
        faqs: [
          {
            question: `Which board GSM is right for ${p.title.toLowerCase()} cartons?`,
            answer: `Light products often use 250–300 GSM. Standard retail cartons typically use 300–350 GSM. Heavier items or large panels may need 400–450 GSM or an upgraded bottom style (auto-lock or snap-lock).`,
          },
          {
            question: 'Can you match our existing dieline or cartoning machine?',
            answer:
              'Yes. Provide your current dieline or machine specifications and we align glue tabs, tuck directions, and panel sizes for compatible running speeds.',
          },
          {
            question: 'Are food-safe boards available?',
            answer:
              'Yes. Food-contact SBS and kraft options with appropriate barriers and coatings are available for bakery, dry food, and other categories requiring compliance documentation on request.',
          },
        ],
      },
    ]),
  );