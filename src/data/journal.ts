export type JournalCategory =
  | 'Brand Announcements'
  | 'Product Stories'
  | 'Design Inspiration'
  | 'Spirits Education'
  | 'Behind the House';

export interface JournalArticle {
  slug: string;
  title: string;
  category: JournalCategory;
  dateLabel: string;
  readTime: string;
  featured?: boolean;
  excerpt: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  editorialNotice: string;
  paragraphs: string[];
  pullQuote: string;
}

/**
 * Editable editorial journal entries — structured placeholder articles ready to be
 * replaced with official House announcements, design essays, and verified product stories.
 */
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'introducing-the-house-of-varelion',
    title: 'Introducing The House of VARELION: The Art of Distinction',
    category: 'Brand Announcements',
    dateLabel: 'House Dispatch · Editorial Draft',
    readTime: '4 min read',
    featured: true,
    excerpt:
      'An introduction to the architectural discipline, visual codes, and long-term vision shaping VARELION as an international luxury spirits house.',
    image: '/src/assets/images/varelion_whisky_royal_1796785356197.jpg',
    imageAlt: 'VARELION Royal Reserve whisky decanter on honed dark basalt plinth',
    imagePosition: 'object-center',
    editorialNotice:
      'Placeholder Editorial Entry — Replace with official launch date, leadership statement, and verified market release schedule when confirmed.',
    paragraphs: [
      'True luxury rarely announces itself with noise. It is recognized immediately in proportion, material weight, restraint, and the confidence to remove anything unnecessary. The House of VARELION was conceived around this principle: creating an international spirits house defined not by ornament, but by distinction.',
      'Across our foundational expressions — Vodka, Whisky, Rum, and Gin — and our elevated House Reserve decanters, every silhouette follows a unified architectural vocabulary. Deep obsidian surfaces, antique champagne-gold detailing, muted bronze metalwork, and deep emerald glass work together to establish an unmistakable visual signature.',
      'Before a single specification is published as final, every production standard, vessel mold, and partner benchmark undergoes rigorous review. This journal serves as the permanent editorial chronicle of that work — documenting our design process, spirits education, and formal announcements as The House of VARELION enters licensed international markets.',
    ],
    pullQuote:
      'Distinction is not an embellishment added at the end; it is the standard that governs every decision from the beginning.',
  },
  {
    slug: 'architecture-of-the-vessel',
    title: 'The Architecture of the Vessel: Weight, Symmetry, and Light',
    category: 'Design Inspiration',
    dateLabel: 'Design Monograph · Editorial Draft',
    readTime: '5 min read',
    excerpt:
      'How architectural geometry, heavy glass bases, and matte ceramic finishes define the tactile language across VARELION’s six decanters.',
    image: '/src/assets/images/varelion_agave_obsidian_1796785360600.jpg',
    imageAlt: 'VARELION Obsidian Edition matte fluted vessel in dramatic gold rim lighting',
    imagePosition: 'object-center',
    editorialNotice:
      'Placeholder Editorial Entry — Update with confirmed glassmaker partnerships and final vessel measurements once manufacturing is finalized.',
    paragraphs: [
      'A luxury spirit is experienced first through the eye and the hand. Long before a closure is lifted, the weight of a glass base, the sharpness of a shoulder bevel, and the way ambient light moves across obsidian and amber establish a quiet dialogue between object and room.',
      'For The Crystal Edition, clarity and thick-walled symmetry take precedence. For The Royal Reserve, square shoulders anchor the vessel with unmistakable authority. Meanwhile, The Imperial Reserve introduces sculpted fluting that multiplies warm amber reflections, while The Obsidian Edition explores light-absorbing matte ceramic contrasted with razor-thin champagne-gold inlay.',
      'Rather than forcing every spirit into a single identical bottle, VARELION treats each expression as its own architectural study — united by disciplined proportions, tactile closures, and the heraldic V crest.',
    ],
    pullQuote:
      'When proportion is right, a bottle needs neither excess decoration nor loud colour to command a room.',
  },
  {
    slug: 'anatomy-of-the-varelion-crest',
    title: 'Anatomy of the Heraldic Shield & Interlocking V Monogram',
    category: 'Behind the House',
    dateLabel: 'Identity Study · Editorial Draft',
    readTime: '3 min read',
    excerpt:
      'A closer look at the geometric balance behind the VARELION emblem — uniting modern architectural lines with timeless heraldic poise.',
    image: '/src/assets/images/varelion_brandy_sovereign_1796785359462.jpg',
    imageAlt: 'VARELION Sovereign Edition crystal decanter featuring the gold V shield medallion',
    imagePosition: 'object-center',
    editorialNotice:
      'Placeholder Editorial Entry — Editable brand identity note ready for expansion with official creative director commentary.',
    paragraphs: [
      'A house emblem must carry equal clarity whether embossed in micro-relief on a metallic stopper, cast into an antique-gold medallion, or rendered cleanly at small scale in digital typography. The VARELION crest was engineered for precisely this durability across materials.',
      'Its outer shield references classic ceremonial poise without borrowing from historical royal coats of arms. Inside, the original interlocking V monogram is built on strict bilateral symmetry — two converging vectors representing character and discipline meeting at a single sharp apex.',
      'Executed in antique champagne gold against obsidian black, the crest serves as both a seal of identity and a reminder of the House standard: restrained, symmetrical, and enduring.',
    ],
    pullQuote:
      'Symmetry conveys stillness; sharpness conveys intent. Together they form the signature of the House.',
  },
  {
    slug: 'understanding-glass-colour-and-spirit-preservation',
    title: 'Emerald, Flint, and Obsidian: How Vessel Materials Protect Spirit Integrity',
    category: 'Spirits Education',
    dateLabel: 'Spirits Education · Editorial Draft',
    readTime: '4 min read',
    excerpt:
      'An educational guide to why extra-flint crystal, tinted emerald glass, and opaque ceramic vessels serve distinct roles in luxury spirits presentation.',
    image: '/src/assets/images/varelion_gin_botanical_1796785359005.jpg',
    imageAlt: 'VARELION Botanical Edition emerald-green glass bottle with gold botanical detailing',
    imagePosition: 'object-center',
    editorialNotice:
      'Placeholder Editorial Entry — General spirits packaging education; specific technical glass specifications will be published once confirmed.',
    paragraphs: [
      'In fine spirits, vessel material is both an aesthetic and functional decision. Extra-flint crystal-clear glass is prized where visual brilliance and liquid clarity are central to the category, as seen in clear distillates and rich aged expressions displayed in dim hospitality environments.',
      'Deeply pigmented glass — such as emerald green — introduces subtle light filtration while echoing the natural botanical heritage of aromatic spirits. Opaque ceramic vessels go a step further, shielding delicate aromatics entirely from ultraviolet exposure while providing a cool, weighted hand feel.',
      'Understanding how material choice interacts with storage, display lighting, and serving ritual allows collectors and hospitality professionals to preserve every expression at its intended standard.',
    ],
    pullQuote:
      'Great packaging is never merely cosmetic; it protects what is inside while honouring the occasion of service.',
  },
  {
    slug: 'six-expressions-one-standard',
    title: 'Six Expressions, One Standard: Inside the VARELION Collection',
    category: 'Product Stories',
    dateLabel: 'Collection Notes · Editorial Draft',
    readTime: '4 min read',
    excerpt:
      'From the crystalline precision of Vodka to the sculptural authority of our House Reserve decanters, explore how each edition earns its place.',
    image: '/src/assets/images/varelion_vodka_crystal_1796785354674.jpg',
    imageAlt: 'VARELION Vodka The Crystal Edition crystal-clear bottle on basalt plinth',
    imagePosition: 'object-center',
    editorialNotice:
      'Placeholder Editorial Entry — Verified liquid specifications, partner distilleries, and official tasting notes will be added upon final release.',
    paragraphs: [
      'Building a multi-category luxury spirits house demands clarity of purpose for each bottle in the portfolio. Every VARELION expression is developed with a defined personality rather than simply replicating a single formula across categories.',
      'The Core Four establish the breadth of the House: The Crystal Edition Vodka for purity and precision, The Royal Reserve Whisky for depth and structure, The Imperial Reserve Rum for warmth and sculpted presence, and The Botanical Edition Gin for emerald-toned contemporary refinement.',
      'Complementing these four pillars, our House Reserve series — The Sovereign Edition Brandy and The Obsidian Edition Agave Spirit — demonstrates the House’s commitment to collectible decanter architecture and unhurried material craft.',
    ],
    pullQuote:
      'Each bottle speaks with its own character, yet every silhouette belongs unmistakably to The House of VARELION.',
  },
];

export const JOURNAL_CATEGORIES: ('All' | JournalCategory)[] = [
  'All',
  'Brand Announcements',
  'Product Stories',
  'Design Inspiration',
  'Spirits Education',
  'Behind the House',
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
