export type ProductCategory = 'Vodka' | 'Whisky' | 'Rum' | 'Gin' | 'House Reserve';

export interface ProductSpecification {
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export interface ProductExpression {
  id: string;
  slug: string;
  indexNumber: string;
  name: string;
  edition: string;
  seoTitle: string;
  seoDescription: string;
  seoHeadlineDescriptor: string;
  category: ProductCategory;
  collectionTier: 'Core Four' | 'House Reserve';
  personality: string;
  shortDescription: string;
  editorialNarrative: string;
  image: string;
  imageAlt: string;
  accentHex: string;
  visualDirection: string[];
  packagingDetails: {
    vessel: string;
    labelCraft: string;
    closure: string;
    presentation: string;
  };
  specifications: ProductSpecification[];
}

/**
 * All 6 VARELION expressions — the four foundational spirits plus two House Reserve editions.
 * All unverified production facts (ABV, origin, distillation method, tasting notes, age statements)
 * are explicitly labeled as editable placeholders until confirmed by manufacturing partners.
 */
export const PRODUCTS: ProductExpression[] = [
  {
    id: 'vodka',
    slug: 'vodka-crystal-edition',
    indexNumber: '01',
    name: 'VARELION Vodka',
    edition: 'The Crystal Edition',
    seoTitle: 'VARELION Vodka | The Crystal Edition Luxury Bottle',
    seoDescription:
      'Discover VARELION Vodka The Crystal Edition—an architectural luxury vodka presented in extra-flint clear glass with a matte obsidian label and gold crest.',
    seoHeadlineDescriptor: 'Architectural Luxury Vodka Bottle Design',
    category: 'Vodka',
    collectionTier: 'Core Four',
    personality: 'Pure, precise and refined.',
    shortDescription:
      'An architectural study in clarity and restraint — housed in crystal-clear heavy glass with an obsidian face and champagne-gold crest.',
    editorialNarrative:
      'Conceived around the discipline of negative space, The Crystal Edition strips away visual excess in favour of optical purity and structural weight. Every proportion — from the heavy sculpted base to the matte obsidian plaque — reflects a measured, contemporary interpretation of luxury vodka presentation.',
    image: '/src/assets/images/varelion_vodka_crystal_1796785354674.jpg',
    imageAlt:
      'VARELION Vodka The Crystal Edition studio bottle photography showing clear heavy glass, obsidian label, and antique champagne-gold V shield crest',
    accentHex: '#C5A05B',
    visualDirection: [
      'Crystal-clear extra-flint architectural glass bottle',
      'Heavy sculpted glass base for poise and stability',
      'Matte obsidian-black rectangular front label',
      'Embossed antique champagne-gold V shield monogram',
      'Minimal and symmetrical architectural silhouette',
    ],
    packagingDetails: {
      vessel: 'High-clarity heavy-base cylindrical glass decanter with crisp shoulder geometry.',
      labelCraft: 'Tactile matte obsidian stock with micro-embossed antique champagne-gold crest.',
      closure: 'Weighted matte obsidian cap accented with a fine champagne-gold collar ring.',
      presentation: 'Rigid obsidian-black presentation casing [Final secondary packaging specs pending confirmation].',
    },
    specifications: [
      { label: 'Category', value: 'Luxury Vodka', isPlaceholder: false },
      { label: 'Edition', value: 'The Crystal Edition', isPlaceholder: false },
      { label: 'Alcohol by Volume (ABV)', value: '[To be confirmed by production partner]', isPlaceholder: true },
      { label: 'Standard Volume', value: '[700 ml / 750 ml — market dependent, to be confirmed]', isPlaceholder: true },
      { label: 'Base Ingredient & Water', value: '[Verified raw material profile to be supplied]', isPlaceholder: true },
      { label: 'Distillation & Filtration', value: '[Confirmed production specification pending]', isPlaceholder: true },
      { label: 'Country of Production', value: '[To be confirmed upon partner finalization]', isPlaceholder: true },
      { label: 'Official Tasting Profile', value: '[Sensory notes to be published following master approval]', isPlaceholder: true },
    ],
  },
  {
    id: 'whisky',
    slug: 'whisky-royal-reserve',
    indexNumber: '02',
    name: 'VARELION Whisky',
    edition: 'The Royal Reserve',
    seoTitle: 'VARELION Whisky | The Royal Reserve Luxury Decanter',
    seoDescription:
      'Explore VARELION Whisky The Royal Reserve—a square-shouldered crystal decanter framing rich amber spirit with an embossed heraldic crest and metal stopper.',
    seoHeadlineDescriptor: 'Square-Shouldered Luxury Whisky Decanter',
    category: 'Whisky',
    collectionTier: 'Core Four',
    personality: 'Depth, character and sophistication.',
    shortDescription:
      'A commanding square-shouldered vessel framing luminous amber spirit, crowned with an embossed heraldic crest and weighted metallic closure.',
    editorialNarrative:
      'The Royal Reserve embodies architectural authority. Its broad-shouldered glass geometry creates a quiet frame for the deep amber hues within, anchored by an obsidian-and-champagne-gold plaque and a substantial brushed metallic stopper engineered for unhurried ritual.',
    image: '/src/assets/images/varelion_whisky_royal_1796785356197.jpg',
    imageAlt:
      'VARELION Whisky The Royal Reserve studio photography of a heavy square-shouldered crystal decanter with amber liquid and antique-gold crest',
    accentHex: '#C5A05B',
    visualDirection: [
      'Deep amber liquid visibility through thick crystal walls',
      'Heavy square-shouldered architectural bottle silhouette',
      'Obsidian-black and antique champagne-gold foil label',
      'Embossed heraldic V shield crest centerpiece',
      'Weighted brushed antique-gold metallic-effect closure',
    ],
    packagingDetails: {
      vessel: 'Heavyweight square-shouldered crystal-grade decanter with thick optical glass punt.',
      labelCraft: 'Multi-level embossed obsidian front label with antique-gold metallic detailing.',
      closure: 'Substantial brushed champagne-gold metallic stopper bearing the engraved V crest.',
      presentation: 'Structured obsidian collector box with satin-lined interior [Final dimensions pending].',
    },
    specifications: [
      { label: 'Category', value: 'Luxury Whisky', isPlaceholder: false },
      { label: 'Edition', value: 'The Royal Reserve', isPlaceholder: false },
      { label: 'Alcohol by Volume (ABV)', value: '[To be confirmed by production partner]', isPlaceholder: true },
      { label: 'Standard Volume', value: '[700 ml / 750 ml — market dependent, to be confirmed]', isPlaceholder: true },
      { label: 'Grain / Malt Composition', value: '[Verified whisky classification to be supplied]', isPlaceholder: true },
      { label: 'Maturation & Cask Profile', value: '[Age statement and cask specs pending confirmation]', isPlaceholder: true },
      { label: 'Country of Production', value: '[To be confirmed upon partner finalization]', isPlaceholder: true },
      { label: 'Official Tasting Profile', value: '[Sensory notes to be published following master approval]', isPlaceholder: true },
    ],
  },
  {
    id: 'rum',
    slug: 'rum-imperial-reserve',
    indexNumber: '03',
    name: 'VARELION Rum',
    edition: 'The Imperial Reserve',
    seoTitle: 'VARELION Rum | The Imperial Reserve Sculpted Bottle',
    seoDescription:
      'Discover VARELION Rum The Imperial Reserve—sculpted fluted glass showcasing mahogany-amber spirit, finished with muted bronze metalwork and a V medallion.',
    seoHeadlineDescriptor: 'Sculpted Glass Luxury Reserve Rum Bottle',
    category: 'Rum',
    collectionTier: 'Core Four',
    personality: 'Bold, warm and expressive.',
    shortDescription:
      'Sculpted fluted glass filled with rich mahogany-amber spirit, finished in muted bronze metalwork and an embossed shoulder medallion.',
    editorialNarrative:
      'Designed to catch low architectural light along its curved glass fluting, The Imperial Reserve balances sculptural presence with understated warmth. Muted bronze accents and a recessed V monogram medallion lend a tactile weight suited to lingering evening hospitality.',
    image: '/src/assets/images/varelion_rum_imperial_1796785358069.jpg',
    imageAlt:
      'VARELION Rum The Imperial Reserve sculpted fluted glass bottle with rich amber rum, bronze V medallion, and dark obsidian closure',
    accentHex: '#80633C',
    visualDirection: [
      'Rich mahogany-amber liquid illuminated by glass ribs',
      'Distinctive curved-fluted sculpted heavy glass vessel',
      'Obsidian-black and warm muted bronze label accents',
      'Embossed antique-bronze V monogram medallion on glass shoulder',
      'Weighted obsidian and brushed bronze collar stopper',
    ],
    packagingDetails: {
      vessel: 'Bespoke sculpted fluted decanter crafted to highlight depth and refractive warmth.',
      labelCraft: 'Lower architectural label in matte black with muted bronze border geometry and shoulder medallion.',
      closure: 'Dual-material obsidian cap with engraved muted bronze neck collar.',
      presentation: 'Warm bronze-accented dark collector case [Final secondary packaging specs pending].',
    },
    specifications: [
      { label: 'Category', value: 'Luxury Rum', isPlaceholder: false },
      { label: 'Edition', value: 'The Imperial Reserve', isPlaceholder: false },
      { label: 'Alcohol by Volume (ABV)', value: '[To be confirmed by production partner]', isPlaceholder: true },
      { label: 'Standard Volume', value: '[700 ml / 750 ml — market dependent, to be confirmed]', isPlaceholder: true },
      { label: 'Sugarcane / Molasses Base', value: '[Verified raw material profile to be supplied]', isPlaceholder: true },
      { label: 'Maturation & Blending', value: '[Cask aging details pending official confirmation]', isPlaceholder: true },
      { label: 'Country of Production', value: '[To be confirmed upon partner finalization]', isPlaceholder: true },
      { label: 'Official Tasting Profile', value: '[Sensory notes to be published following master approval]', isPlaceholder: true },
    ],
  },
  {
    id: 'gin',
    slug: 'gin-botanical-edition',
    indexNumber: '04',
    name: 'VARELION Gin',
    edition: 'The Botanical Edition',
    seoTitle: 'VARELION Gin | The Botanical Edition Emerald Bottle',
    seoDescription:
      'Explore VARELION Gin The Botanical Edition—deep emerald faceted glass etched with antique-gold botanical linework and a slender vertical matte obsidian label.',
    seoHeadlineDescriptor: 'Emerald Glass Botanical Luxury Gin',
    category: 'Gin',
    collectionTier: 'Core Four',
    personality: 'Botanical elegance and contemporary refinement.',
    shortDescription:
      'Deep emerald-green architectural glass etched with fine antique-gold botanical linework and framed by a slender vertical obsidian label.',
    editorialNarrative:
      'The Botanical Edition introduces VARELION’s signature deep emerald hue to the collection. Faceted emerald glass shields delicate botanical character while fine gold engraving and a disciplined vertical label convey poised contemporary elegance.',
    image: '/src/assets/images/varelion_gin_botanical_1796785359005.jpg',
    imageAlt:
      'VARELION Gin The Botanical Edition deep emerald-green glass bottle with fine antique-gold botanical etching and slender vertical obsidian label',
    accentHex: '#263A32',
    visualDirection: [
      'Deep emerald-green faceted apothecary glass',
      'Fine antique champagne-gold botanical line detailing',
      'Slender vertical matte obsidian-and-gold label',
      'Faceted brushed antique-gold and matte-black V closure',
      'Crisp architectural lines with deep emerald refraction',
    ],
    packagingDetails: {
      vessel: 'Custom deep emerald-tinted faceted glass bottle with recessed label panel.',
      labelCraft: 'Slim vertical matte obsidian label paired with delicate gold-foil botanical glass decoration.',
      closure: 'Octagonal brushed antique-gold and obsidian closure engineered with a crisp grip profile.',
      presentation: 'Deep emerald and obsidian rigid presentation sleeve [Final specs pending confirmation].',
    },
    specifications: [
      { label: 'Category', value: 'Luxury Gin', isPlaceholder: false },
      { label: 'Edition', value: 'The Botanical Edition', isPlaceholder: false },
      { label: 'Alcohol by Volume (ABV)', value: '[To be confirmed by production partner]', isPlaceholder: true },
      { label: 'Standard Volume', value: '[700 ml / 750 ml — market dependent, to be confirmed]', isPlaceholder: true },
      { label: 'Botanical Composition', value: '[Verified botanical bill to be supplied by distiller]', isPlaceholder: true },
      { label: 'Distillation Method', value: '[Confirmed copper-still / vapour process pending]', isPlaceholder: true },
      { label: 'Country of Production', value: '[To be confirmed upon partner finalization]', isPlaceholder: true },
      { label: 'Official Tasting Profile', value: '[Sensory notes to be published following master approval]', isPlaceholder: true },
    ],
  },
  {
    id: 'brandy',
    slug: 'brandy-sovereign-edition',
    indexNumber: '05',
    name: 'VARELION Brandy',
    edition: 'The Sovereign Edition',
    seoTitle: 'VARELION Brandy | The Sovereign Edition Decanter',
    seoDescription:
      'Discover VARELION Brandy The Sovereign Edition—a House Reserve faceted crystal decanter crowned with an obsidian collar and antique-gold crest medallion.',
    seoHeadlineDescriptor: 'Faceted Crystal Luxury Brandy Decanter',
    category: 'House Reserve',
    collectionTier: 'House Reserve',
    personality: 'Ceremonial poise, luminous depth and architectural grace.',
    shortDescription:
      'A multi-faceted crystal decanter showcasing burnished copper-amber spirit beneath a sculpted obsidian collar and antique-gold crest medallion.',
    editorialNarrative:
      'Created as an elevated House Reserve showcase beyond the core quartet, The Sovereign Edition pairs jewel-cut crystal faceting with a restrained metal crest plate and weighted crystal-and-gold stopper — celebrating proportion, permanence, and quiet ceremony.',
    image: '/src/assets/images/varelion_brandy_sovereign_1796785359462.jpg',
    imageAlt:
      'VARELION Brandy The Sovereign Edition multi-faceted crystal decanter with burnished amber liquid, obsidian collar, and gold V heraldic medallion',
    accentHex: '#C5A05B',
    visualDirection: [
      'Multi-faceted heavy architectural crystal decanter',
      'Burnished mahogany-copper liquid presentation',
      'Matte obsidian sculptural neck collar with gold band',
      'Inlaid antique champagne-gold heraldic V shield medallion',
      'Heavy faceted crystal and brushed champagne-gold stopper',
    ],
    packagingDetails: {
      vessel: 'Precision-faceted heavy crystal reserve decanter with beveled metallic base ring.',
      labelCraft: 'Cast antique champagne-gold heraldic shield medallion inset cleanly into the glass face.',
      closure: 'Jewel-cut heavy crystal stopper finished with a central brushed champagne-gold bridge.',
      presentation: 'Bespoke hinged obsidian cabinet case [House Reserve packaging specs pending confirmation].',
    },
    specifications: [
      { label: 'Category', value: 'House Reserve — Luxury Brandy / Eau-de-Vie', isPlaceholder: false },
      { label: 'Edition', value: 'The Sovereign Edition', isPlaceholder: false },
      { label: 'Alcohol by Volume (ABV)', value: '[To be confirmed by production partner]', isPlaceholder: true },
      { label: 'Standard Volume', value: '[700 ml / 750 ml — market dependent, to be confirmed]', isPlaceholder: true },
      { label: 'Grape & Distillation Origin', value: '[Appellation and grape varietals pending confirmation]', isPlaceholder: true },
      { label: 'Maturation Profile', value: '[Cask lineage and aging schedule pending confirmation]', isPlaceholder: true },
      { label: 'Release Allocation', value: '[Allocation volume to be announced upon release]', isPlaceholder: true },
      { label: 'Official Tasting Profile', value: '[Sensory notes to be published following master approval]', isPlaceholder: true },
    ],
  },
  {
    id: 'agave',
    slug: 'agave-obsidian-edition',
    indexNumber: '06',
    name: 'VARELION Agave Spirit',
    edition: 'The Obsidian Edition',
    seoTitle: 'VARELION Agave Spirit | The Obsidian Ceramic Vessel',
    seoDescription:
      'Explore VARELION Agave Spirit The Obsidian Edition—a matte fluted black ceramic House Reserve bottle finished with champagne-gold inlays and bronze stopper.',
    seoHeadlineDescriptor: 'Matte Obsidian Ceramic Agave Vessel',
    category: 'House Reserve',
    collectionTier: 'House Reserve',
    personality: 'Sculptural restraint, tactile authority and modern royalty.',
    shortDescription:
      'A matte obsidian-black fluted ceramic vessel traced in fine champagne-gold inlay and anchored by a sculptural brushed bronze stopper.',
    editorialNarrative:
      'An architectural counterpoint to clear crystal, The Obsidian Edition explores tactile opacity. Its vertically fluted matte black ceramic body protects the spirit from light while narrow antique-gold inlays and a central V shield distill the VARELION visual code to pure geometry.',
    image: '/src/assets/images/varelion_agave_obsidian_1796785360600.jpg',
    imageAlt:
      'VARELION Agave Spirit The Obsidian Edition matte obsidian-black fluted ceramic vessel with gold inlay lines and embossed V shield crest',
    accentHex: '#80633C',
    visualDirection: [
      'Velvety matte obsidian-black fluted ceramic vessel',
      'Fine champagne-gold vertical architectural inlays',
      'Inlaid antique-gold interlocking V shield centerpiece',
      'Solid champagne-gold metallic ring detailing at the foot',
      'Sculptural obsidian and brushed muted-bronze geometric cap',
    ],
    packagingDetails: {
      vessel: 'Opaque matte-glazed obsidian ceramic decanter with precision vertical fluting.',
      labelCraft: 'Label-free architectural exterior featuring a metallic inset V crest medallion.',
      closure: 'Tapered dual-tone obsidian and brushed bronze geometric stopper.',
      presentation: 'Numbered matte-black architectural monolith box [Final specs pending confirmation].',
    },
    specifications: [
      { label: 'Category', value: 'House Reserve — Luxury Agave Spirit', isPlaceholder: false },
      { label: 'Edition', value: 'The Obsidian Edition', isPlaceholder: false },
      { label: 'Alcohol by Volume (ABV)', value: '[To be confirmed by production partner]', isPlaceholder: true },
      { label: 'Standard Volume', value: '[700 ml / 750 ml — market dependent, to be confirmed]', isPlaceholder: true },
      { label: 'Agave Variety & Harvest', value: '[Verified agave origin and designation pending]', isPlaceholder: true },
      { label: 'Roasting & Distillation', value: '[Confirmed production methodology pending]', isPlaceholder: true },
      { label: 'Country of Production', value: '[To be confirmed upon partner finalization]', isPlaceholder: true },
      { label: 'Official Tasting Profile', value: '[Sensory notes to be published following master approval]', isPlaceholder: true },
    ],
  },
];

export function getProductBySlug(slug: string): ProductExpression | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}
