import { BOTTLE_IMAGES } from '../assets/images';
import type { PageRoute } from './siteConfig';

export type JournalCategory =
  | 'Brand Announcements'
  | 'Product Stories'
  | 'Design Inspiration'
  | 'Spirits Education'
  | 'Behind the House';

export type TextSegment =
  | string
  | {
      label: string;
      route: PageRoute;
    };

export type RichParagraph = TextSegment[];

export interface ArticleSubsection {
  heading: string;
  paragraphs: RichParagraph[];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: RichParagraph[];
  subsections?: ArticleSubsection[];
}

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: JournalCategory;
  dateLabel: string;
  readTime: string;
  wordCount: number;
  featured?: boolean;
  isLongFormGuide?: boolean;
  excerpt: string;
  image: string;
  imageAlt: string;
  editorialNotice: string;
  introParagraphs: RichParagraph[];
  sections: ArticleSection[];
  pullQuote: string;
  faqs?: ArticleFaqItem[];
  relatedHouseLinks: { label: string; description: string; route: PageRoute }[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  // =========================================================================
  // ARTICLE 1 — THE ART OF LUXURY SPIRITS: CRAFTSMANSHIP AND QUALITY (~1,220 words)
  // =========================================================================
  {
    slug: 'luxury-spirits-craftsmanship-quality',
    title: 'The Art of Luxury Spirits Craftsmanship and Quality',
    seoTitle: 'The Art of Luxury Spirits Craftsmanship & Quality | VARELION',
    seoDescription:
      'Learn what defines luxury spirits craftsmanship and quality—from agricultural raw materials and distillation heart cuts to oak maturation and glass balance.',
    category: 'Spirits Education',
    dateLabel: 'Spirits Education · Feature Essay',
    readTime: '7 min read',
    wordCount: 1220,
    featured: true,
    isLongFormGuide: true,
    excerpt:
      'What separates an exceptional luxury spirit from ordinary commercial production? An in-depth editorial guide to raw materials, distillation cuts, maturation discipline, and transparent house standards.',
    image: BOTTLE_IMAGES.whisky,
    imageAlt:
      'VARELION Whisky The Royal Reserve heavy square-shouldered crystal decanter holding amber spirit on dark stone, illustrating luxury spirits craftsmanship',
    editorialNotice:
      'Editorial Education Guide — This essay discusses established international principles of luxury spirits craftsmanship. Specific VARELION liquid specifications, ingredients, and production partners remain subject to confirmed House release.',
    introParagraphs: [
      [
        'Across the global hospitality landscape, the word luxury is frequently applied to spirits simply because of a high retail price or an elaborate bottle. Yet seasoned collectors, sommeliers, and beverage directors know that genuine luxury in distilled spirits is never an accident of pricing. It is the cumulative outcome of dozens of disciplined decisions made long before a bottle reaches a backbar or private table.',
      ],
      [
        'Understanding craftsmanship and quality allows adult enthusiasts to look past marketing theatrics and evaluate a spirit on substance: raw material integrity, distillation precision, maturation patience, textural composure, and the honesty of the house standing behind the label. Within ',
        { label: 'The House of VARELION', route: { page: 'house' } },
        ', this philosophy is expressed simply as the art of distinction—where restraint and verifiable standards replace inflated claims.',
      ],
    ],
    sections: [
      {
        id: 'beyond-price-and-volume',
        heading: 'What Makes a Luxury Spirit High Quality Beyond Price',
        paragraphs: [
          [
            'Every commercial distillery operates along a spectrum between maximum yield and sensory refinement. High-volume spirits production is engineered primarily for efficiency: extracting the highest possible volume of alcohol from a given weight of grain, sugarcane, fruit, or agave in the shortest practical time. While industrial consistency has its place in everyday beverage supply, luxury spirits follow a fundamentally different set of priorities.',
          ],
          [
            'In fine spirits craftsmanship, yield is routinely sacrificed for character. Extending fermentation times, running stills at gentler temperatures, narrowing the heart cut of a distillation run, and rejecting casks that fall short of a house benchmark all raise production cost while lowering output. Those invisible sacrifices are precisely where quality resides.',
          ],
        ],
        subsections: [
          {
            heading: 'Deliberate Pace Versus Automated Speed',
            paragraphs: [
              [
                'Time is one of the most consequential ingredients in spirits production—not only during oak maturation, but during fermentation and resting as well. Slower fermentation encourages yeast to develop complex esters and subtle aromatic precursors that rapid, high-temperature fermentation tends to flatten. Even in clear, unaged spirits, allowing distilled spirit to rest in inert vessels before bottling lets volatile edges settle into a calmer, more cohesive texture.',
              ],
            ],
          },
          {
            heading: 'Transparency Over Fabricated Folklore',
            paragraphs: [
              [
                'One of the clearest markers of a serious modern spirits house is what it refuses to exaggerate. For decades, portions of the spirits industry leaned on romanticized origin myths, ambiguous age references, or decorative medals with little technical meaning. Today’s discerning audience expects clarity. That is why ',
                { label: 'VARELION Craftsmanship', route: { page: 'craftsmanship' } },
                ' emphasizes documented quality governance and verifiable specifications over invented heritage.',
              ],
            ],
          },
        ],
      },
      {
        id: 'raw-materials-and-water',
        heading: 'Raw Materials and Water: The Quiet Foundation of Character',
        paragraphs: [
          [
            'Distillation cannot invent quality that was never present in the starting agricultural material. Whether a spirit begins with cereal grains, sugarcane molasses, pressed cane juice, botanicals, grapes, or mature agave hearts, the condition of the harvest sets the ceiling for everything that follows.',
          ],
        ],
        subsections: [
          {
            heading: 'Agricultural Selection and Consistency',
            paragraphs: [
              [
                'Starch density, sugar concentration, climate variation, and harvest timing all leave subtle fingerprints on a fermented wash. Fine producers evaluate raw inputs not solely by commodity grade, but by aromatic cleanliness and moisture stability. Botanicals used in gin, for example, lose vibrant essential oils rapidly when improperly dried or stored; careful sourcing and fresh handling preserve crisp, layered aromatics rather than dusty bitterness.',
              ],
            ],
          },
          {
            heading: 'The Often-Overlooked Role of Water Chemistry',
            paragraphs: [
              [
                'Water touches a spirit at multiple stages—mashing, fermentation, and final reduction to bottling strength. Mineral composition directly influences both yeast metabolism and final mouthfeel. Excess iron or harsh mineral impurities can cloud delicate spirits or introduce metallic finishes, which is why top-tier producers closely monitor demineralization, filtration, and spring or treated water balance to ensure pure integration without dulling flavour.',
              ],
            ],
          },
        ],
      },
      {
        id: 'distillation-and-the-cut',
        heading: 'Distillation Architecture and the Discipline of the Cut',
        paragraphs: [
          [
            'Distillation is the bridge between agriculture and architecture. By heating a fermented wash and separating vapour fractions according to boiling point, a distiller shapes both the aromatic profile and the structural weight of a spirit. Different apparatus designs produce markedly distinct styles—neither inherently superior, each suited to a specific sensory goal.',
          ],
        ],
        subsections: [
          {
            heading: 'Pot Stills, Column Stills, and Hybrid Design',
            paragraphs: [
              [
                'Traditional copper pot stills operate in discrete batches, allowing rich flavour congeners and heavier oils to carry over into the final distillate while copper reacts naturally with unwanted sulphur compounds. Continuous column stills, by contrast, achieve extraordinarily high rectification and clean, crisp precision—essential for refined neutral spirits and lighter styles. Many contemporary master distillers combine both approaches, pairing column purity with copper contact or pot-distilled components to achieve balance.',
              ],
            ],
          },
          {
            heading: 'How Distillation Cuts Affect Spirit Quality: Heads, Hearts, and Tails',
            paragraphs: [
              [
                'During batch distillation, the first vapours to emerge (the heads) contain sharp, volatile compounds such as acetone and methanol, while the final vapours (the tails) carry heavier, oily fusel alcohols. Between them lies the heart—the clean, expressive core of the run. Deciding exactly when to open and close the heart cut is among the highest expressions of distillation craft. A tighter cut yields less liquid per run, but rewards the drinker with poise, aromatic definition, and an absence of harsh solvent heat.',
              ],
            ],
          },
        ],
      },
      {
        id: 'maturation-and-patience',
        heading: 'Maturation, Wood Governance, and the Art of Resting',
        paragraphs: [
          [
            'For aged categories such as whisky, rum, and brandy, wood maturation can account for the majority of a spirit’s final colour, aromatic complexity, and tannic architecture. Yet age alone is never a guarantee of quality. An over-oaked spirit left too long in an aggressive cask can taste dry, astringent, and unbalanced, whereas a carefully monitored younger cask may show extraordinary harmony.',
          ],
        ],
        subsections: [
          {
            heading: 'Oak Species, Seasoning, and Warehouse Climate',
            paragraphs: [
              [
                'American white oak and European oak impart very different structural signatures—ranging from vanilla, toasted coconut, and sweet spice to dried fruit, clove, and firmer wood tannins. Prior cask seasoning (such as sherry, bourbon, or wine) adds another dimension, while warehouse temperature and humidity govern how quickly the spirit breathes into the staves. In warmer climates, extraction and evaporation accelerate dramatically, requiring constant sensory sampling rather than reliance on a calendar alone.',
              ],
            ],
          },
          {
            heading: 'Quality Control Before Bottling',
            paragraphs: [
              [
                'Before any luxury expression is released, careful blending and quality governance verify stability across clarity, alcohol integration, and closure seal integrity. Filtration decisions—whether gentle barrier filtration or light chill filtration—are calibrated to preserve natural texture while ensuring visual brilliance in the glass. Visitors exploring ',
                { label: 'the VARELION Collection', route: { page: 'collection' } },
                '—including aged-category presentations such as ',
                {
                  label: 'VARELION Whisky — The Royal Reserve',
                  route: { page: 'product', slug: 'whisky-royal-reserve' },
                },
                ' and ',
                {
                  label: 'VARELION Brandy — The Sovereign Edition',
                  route: { page: 'product', slug: 'brandy-sovereign-edition' },
                },
                '—can inspect how each expression pairs its category character with dedicated vessel architecture.',
              ],
            ],
          },
        ],
      },
      {
        id: 'evaluating-quality-in-the-glass',
        heading: 'Reading Quality in the Glass: A Practical Framework for Adults',
        paragraphs: [
          [
            'Evaluating a fine spirit requires neither specialized laboratory tools nor pretentious vocabulary. Four simple observations reveal almost everything about craftsmanship:',
          ],
          [
            'First, assess aromatic integration before taking a sip: a well-crafted spirit offers clear, inviting aroma without stinging ethanol vapour dominating the nose. Second, note texture on the palate—quality spirits feel composed, silky, or structured rather than thin and fiery. Third, evaluate balance across sweetness, spice, botanical lift, or oak tannin so no single note overwhelms the rest. Finally, observe the finish: fine craftsmanship lingers cleanly and calmly rather than vanishing abruptly or ending in bitter heat.',
          ],
          [
            'To explore how these principles translate across individual spirit families, continue with our guide to ',
            {
              label: 'Vodka, Whisky, Rum and Gin',
              route: {
                page: 'article',
                slug: 'vodka-whisky-rum-gin-guide',
              },
            },
            ', or examine how vessel engineering shapes luxury perception in ',
            {
              label: 'What Defines a Premium Spirits Brand?',
              route: {
                page: 'article',
                slug: 'premium-spirits-brand-packaging',
              },
            },
            '. Above all, true appreciation is inseparable from moderation—savouring less, more attentively, and always responsibly.',
          ],
        ],
      },
    ],
    pullQuote:
      'In luxury spirits, craftsmanship is measured less by what a house claims on a label and more by the quiet discipline felt in balance, texture, and finish.',
    faqs: [
      {
        question: 'What makes a luxury spirit high quality?',
        answer:
          'High-quality luxury spirits combine carefully selected agricultural raw materials, clean water chemistry, disciplined fermentation, precise distillation cuts, and patient maturation or resting. Rather than relying on high pricing or decorative packaging alone, genuine quality shows in aromatic clarity, balanced texture, and a clean finish without harsh alcohol heat.',
      },
      {
        question: 'How do distillation cuts affect spirit quality?',
        answer:
          'During batch distillation, the still separates vapours into heads, hearts, and tails. Tightening the heart cut removes sharp volatile compounds from the heads and heavy fusel oils from the tails; this lowers total yield per run but produces a cleaner, smoother, and more refined distillate.',
      },
      {
        question: 'Are older spirits always higher quality than younger ones?',
        answer:
          'No. While oak maturation adds complexity, vanilla, spice, and structure to aged spirits such as whisky, rum, and brandy, leaving a spirit in an active cask for too long can cause excessive dryness and overpowering wood tannins. Optimal quality depends on cask balance, warehouse climate, and regular sensory sampling rather than age alone.',
      },
      {
        question: 'Why does water quality matter in luxury spirits production?',
        answer:
          'Water is used during mashing, fermentation, and final dilution before bottling. Its mineral composition directly influences yeast metabolism and final mouthfeel, so top producers monitor filtration and mineral balance carefully to prevent metallic off-notes or cloudiness.',
      },
      {
        question: 'How can adults evaluate luxury spirits craftsmanship in the glass?',
        answer:
          'Four practical observations reveal craftsmanship: a clean, expressive aroma without stinging ethanol vapour; a composed, silky or well-structured palate; harmonious balance where no single oak, spice, or botanical note dominates; and a calm, lingering finish.',
      },
    ],
    relatedHouseLinks: [
      {
        label: 'Explore The Collection',
        description: 'View all six VARELION expressions and their architectural bottle designs.',
        route: { page: 'collection' },
      },
      {
        label: 'VARELION Craftsmanship',
        description: 'Review our six-stage governance standard from development to packaging.',
        route: { page: 'craftsmanship' },
      },
      {
        label: 'Discover The House',
        description: 'Read the brand philosophy and heraldic identity behind VARELION.',
        route: { page: 'house' },
      },
    ],
  },

  // =========================================================================
  // ARTICLE 2 — VODKA, WHISKY, RUM AND GIN: FOUR MAJOR CATEGORIES (~1,340 words)
  // =========================================================================
  {
    slug: 'vodka-whisky-rum-gin-guide',
    title: 'Vodka, Whisky, Rum and Gin Differences: The Four Major Spirits Categories',
    seoTitle: 'Vodka, Whisky, Rum & Gin: Four Spirits Explained | VARELION',
    seoDescription:
      'Compare vodka, whisky, rum, and gin in our complete spirits guide covering raw ingredients, pot and column distillation, oak maturation, and serving ritual.',
    category: 'Spirits Education',
    dateLabel: 'Spirits Education · Category Guide',
    readTime: '7 min read',
    wordCount: 1160,
    isLongFormGuide: true,
    excerpt:
      'From the crystalline precision of vodka and oak-aged depth of whisky to expressive sugarcane rum and aromatic botanical gin, understand what defines each major spirit category.',
    image: BOTTLE_IMAGES.gin,
    imageAlt:
      'VARELION Gin The Botanical Edition deep emerald faceted glass bottle with antique-gold botanical engraving and slender obsidian label',
    editorialNotice:
      'Editorial Education Guide — This article provides general spirits education across the four classic categories. Verified specifications for individual VARELION editions are clearly marked as pending confirmation on each product dossier.',
    introParagraphs: [
      [
        'Every great international bar programme and private spirits cabinet is anchored by four enduring pillars: vodka, whisky, rum, and gin. Though they share the same foundational physics of fermentation and distillation, each category expresses a completely distinct sensory language—shaped by agricultural origins, regional legal definitions, still geometry, and post-distillation craft.',
      ],
      [
        'Understanding the differences between these four categories deepens both appreciation and hospitality. Whether selecting a bottle for a private gathering or curating a multi-category portfolio such as ',
        { label: 'the VARELION Collection', route: { page: 'collection' } },
        ', knowing what gives each spirit its identity reveals why no single category can replace another.',
      ],
    ],
    sections: [
      {
        id: 'types-of-base-spirits-explained',
        heading: 'The Four Types of Base Spirits Explained: Vodka, Whisky, Rum and Gin',
        paragraphs: [
          [
            'At their core, all distilled spirits begin with fermentation—converting natural sugars or starches into alcohol—followed by selective heating in a still. What creates the unmistakable differences between vodka, whisky, rum, and gin is how each category treats three variables: its agricultural source, the degree of rectification during distillation, and whether character is shaped afterward through oak maturation or botanical infusion.',
          ],
        ],
      },
      {
        id: 'vodka-precision-and-clarity',
        heading: 'Vodka: Precision, Purity, and Textural Clarity',
        paragraphs: [
          [
            'Often misunderstood as a spirit defined purely by neutrality, exceptional vodka is in fact an unforgiving test of distillation mastery. Because vodka carries neither heavy oak tannins nor dense botanical aromatics to conceal flaws, every subtle imperfection in fermentation, distillation, or water quality is immediately exposed on the palate.',
          ],
        ],
        subsections: [
          {
            heading: 'Agricultural Base and Subtle Character',
            paragraphs: [
              [
                'Vodka can be distilled from cereal grains such as winter wheat, rye, barley, or corn, as well as potatoes or grapes. While legal standards in major markets require distillation to high alcoholic purity, the starting ingredient still influences subtle tactile nuance: wheat often yields a gentle, rounded silkiness; rye introduces crisp peppery structure; and potato can contribute a fuller, creamier viscosity.',
              ],
            ],
          },
          {
            heading: 'Filtration and Contemporary Luxury Presentation',
            paragraphs: [
              [
                'Filtration—commonly through activated carbon, quartz, or fine cellulose media—polishes rough edges while retaining desirable mouthfeel. Over-filtration, however, can strip a spirit of life altogether, leaving it thin and austere. In luxury presentation, vodka celebrates optical purity and architectural minimalism—values reflected visually in ',
                {
                  label: 'VARELION Vodka — The Crystal Edition',
                  route: { page: 'product', slug: 'vodka-crystal-edition' },
                },
                ', whose heavy sculpted clear glass base and matte obsidian label express precision without excess.',
              ],
            ],
          },
        ],
      },
      {
        id: 'whisky-grain-cask-and-time',
        heading: 'Whisky: Grain, Cask, and the Measure of Time',
        paragraphs: [
          [
            'Whisky (or whiskey, depending on regional tradition) is the archetypal study in transformation over time. Distilled from fermented grain mash and matured in wooden casks—almost universally oak—whisky weaves together agricultural malt or cereal sweetness, copper distillation character, and years of slow oxidative interaction with charred or toasted wood.',
          ],
        ],
        subsections: [
          {
            heading: 'Malt, Grain, and Regional Diversity',
            paragraphs: [
              [
                'Across Scotland, Ireland, Japan, the United States, Canada, and emerging craft regions worldwide, whisky spans an extraordinary stylistic range. Single malt styles rely on malted barley distilled in copper pot stills for rich orchard fruit, honey, cereal, or subtle peat smoke complexity. Blended whiskies marry malt character with lighter column-distilled grain whiskies to create harmony and seamless poise, while American bourbon and rye styles spotlight corn sweetness or bold, spicy cereal energy aged in new charred oak.',
              ],
            ],
          },
          {
            heading: 'Why Cask Architecture Shapes Depth',
            paragraphs: [
              [
                'As seasons warm and cool, spirit expands into oak staves and retreats, drawing out vanillins, caramelized wood sugars, spice, and colour while slowly softening alcohol intensity. That quiet complexity is why whisky invites unhurried contemplation—mirroring the commanding square-shouldered silhouette and deep amber framing of ',
                {
                  label: 'VARELION Whisky — The Royal Reserve',
                  route: { page: 'product', slug: 'whisky-royal-reserve' },
                },
                '.',
              ],
            ],
          },
        ],
      },
      {
        id: 'rum-sugarcane-and-warmth',
        heading: 'Rum: Sugarcane Heritage and Expressive Warmth',
        paragraphs: [
          [
            'Few spirits categories rival rum for sheer stylistic breadth. Rooted in sugarcane cultivation across the Caribbean, Latin America, and tropical islands worldwide, rum ranges from crisp, mineral-driven clear distillates to deeply burnished, oak-aged reserves rich with warm spice, dark cocoa, dried tropical fruit, and velvety length.',
          ],
        ],
        subsections: [
          {
            heading: 'Molasses vs. Sugarcane Juice: The Core Rum Difference',
            paragraphs: [
              [
                'The first major fork in rum character lies in its agricultural starting point. The majority of global rums are fermented from molasses—the rich, dark syrup left after sugar crystallization—producing rounded caramel, toffee, and spice notes. Agricultural rums (such as rhum agricole), by contrast, ferment fresh-pressed sugarcane juice directly, yielding vibrant grassy, floral, and earthy complexity.',
              ],
            ],
          },
          {
            heading: 'Still Styles and Tropical Maturation',
            paragraphs: [
              [
                'Pot-still rums often showcase dense, aromatic esters and generous body, whereas column-still traditions favour sleeker, lifted elegance. Furthermore, because much rum matures in warm tropical climates, oak extraction occurs rapidly and evaporation rates are high—producing concentrated, expressive character in comparatively fewer years than cool-climate spirits. This warmth and sculptural presence inspire the fluted mahogany aesthetic of ',
                {
                  label: 'VARELION Rum — The Imperial Reserve',
                  route: { page: 'product', slug: 'rum-imperial-reserve' },
                },
                '.',
              ],
            ],
          },
        ],
      },
      {
        id: 'gin-botanical-balance',
        heading: 'Gin: Botanical Balance and Contemporary Refinement',
        paragraphs: [
          [
            'If whisky is defined by time and wood, gin is defined by botanical composition and aromatic precision. Legally anchored by juniper berries as its predominant flavour note, gin acts as an intricate canvas where citrus peel, roots, seeds, herbs, and florals are brought into fragrant equilibrium.',
          ],
        ],
        subsections: [
          {
            heading: 'Juniper as Anchor and Botanical Harmony',
            paragraphs: [
              [
                'Classic London Dry traditions prioritize bright, piney juniper supported by coriander seed, angelica root, orris root, and citrus zest—crisp, structured, and dry without post-distillation sweetening. Contemporary botanical expressions expand thoughtfully into delicate herbal, tea, floral, or coastal aromatics while maintaining juniper clarity at the core so the spirit never loses category identity.',
              ],
            ],
          },
          {
            heading: 'Maceration and Vapour Infusion',
            paragraphs: [
              [
                'Distillers extract botanical oils through two primary methods: steeping botanicals directly in neutral spirit inside the still pot (maceration) for bold, grounded depth, or suspending botanicals in a basket above the boiling liquid so ascending alcohol vapour gently lifts delicate essential oils (vapour infusion). Protecting those volatile botanical aromatics from harsh light is one reason tinted vessels—such as the deep emerald-green glass of ',
                {
                  label: 'VARELION Gin — The Botanical Edition',
                  route: { page: 'product', slug: 'gin-botanical-edition' },
                },
                '—combine functional preservation with visual refinement.',
              ],
            ],
          },
        ],
      },
      {
        id: 'curating-and-serving-with-intention',
        heading: 'Curating and Serving the Four Categories with Intention',
        paragraphs: [
          [
            'Understanding these four categories makes thoughtful service effortless. High-purity vodka rewards crisp temperature control and clean glassware; aged whisky and dark rum open dramatically in tulip-shaped tasting glasses at cool room temperature, where narrow rims concentrate delicate oak and spice aromatics; and botanical gin shines when served with fresh, high-clarity ice and measured tonic or vermouth proportions that frame rather than mask its aromatics.',
          ],
          [
            'Glassware and ice quality also influence perception far more than many casual hosts realize. Dense, clear hand-cut ice melts slowly, moderating alcohol heat without prematurely diluting delicate botanicals or aged cask character. Equally, pairing a spirit with the right moment—a crisp botanical serve before dinner, a structured aged pour following a meal—honours the work that went into its distillation and maturation.',
          ],
          [
            'For hospitality teams and private collectors alike, maintaining clarity across all four foundational categories also highlights the discipline required to run a multi-spirit house. Each category demands distinct glassware, distinct visual cues, and a distinct sensory benchmark—yet when unified under a single standard of restraint, the portfolio reads as one coherent library rather than four unrelated products.',
          ],
          [
            'For readers interested in how craftsmanship standards unite all four spirits categories, explore our companion guide on ',
            {
              label: 'The Art of Luxury Spirits: Craftsmanship and Quality',
              route: {
                page: 'article',
                slug: 'luxury-spirits-craftsmanship-quality',
              },
            },
            ', or discover how bottle design and visual restraint shape iconic spirits houses in ',
            {
              label: 'What Defines a Premium Spirits Brand?',
              route: {
                page: 'article',
                slug: 'premium-spirits-brand-packaging',
              },
            },
            '. Enjoy every category thoughtfully and in moderation.',
          ],
        ],
      },
    ],
    pullQuote:
      'Vodka speaks in clarity, whisky in time, rum in expressive warmth, and gin in botanical equilibrium—four distinct languages of distillation.',
    faqs: [
      {
        question: 'What is the main difference between vodka, whisky, rum, and gin?',
        answer:
          'The four major spirits categories differ primarily by agricultural base, distillation style, and post-distillation craft. Vodka is distilled to high purity from grains, potatoes, or grapes; whisky is distilled from fermented grain and matured in wooden casks; rum is made from sugarcane molasses or pressed cane juice; and gin is redistilled or infused with juniper and botanicals.',
      },
      {
        question: 'What is the difference between molasses rum and sugarcane juice rum?',
        answer:
          'Molasses rum is fermented from the dark syrup left after sugar crystallization, typically producing warm caramel, toffee, and spice notes. Sugarcane juice rum—such as rhum agricole—ferments fresh-pressed cane juice directly, creating brighter grassy, floral, and earthy aromatics.',
      },
      {
        question: 'Why does gin taste botanical while vodka tastes clean and subtle?',
        answer:
          'Both categories often start from a neutral grain-based distillate, but gin undergoes a dedicated flavouring stage—through pot maceration or vapour infusion—using juniper berries alongside citrus peel, roots, seeds, and herbs. Vodka omits botanical infusion and oak aging so textural smoothness and distillation purity remain the focus.',
      },
      {
        question: 'Does whisky always have to be aged in oak barrels?',
        answer:
          'In major international jurisdictions—including Scotland, Ireland, the United States, Canada, and Japan—legal whisky definitions require maturation in wooden casks, almost universally oak, for a statutory minimum period. Oak interaction creates natural amber colour, softens alcohol edges, and develops layered grain and wood complexity.',
      },
      {
        question: 'Which glassware works best for serving vodka, whisky, rum, and gin?',
        answer:
          'Chilled vodka is typically served in clean, slender glassware that preserves crisp temperature; aged whisky and dark rum open best in tulip-shaped tasting glasses that concentrate aroma; and botanical gin shines in a wide goblet or highball glass over dense, slow-melting ice that frames its aromatics without rapid dilution.',
      },
    ],
    relatedHouseLinks: [
      {
        label: 'Browse All Six Expressions',
        description: 'Explore our Core Four spirits alongside two House Reserve decanters.',
        route: { page: 'collection' },
      },
      {
        label: 'The Craftsmanship Sequence',
        description: 'See how material selection, quality control, and bottle design align.',
        route: { page: 'craftsmanship' },
      },
      {
        label: 'Trade & Hospitality Enquiries',
        description: 'Connect with The House of VARELION for distribution or partnership requests.',
        route: { page: 'contact' },
      },
    ],
  },

  // =========================================================================
  // ARTICLE 3 — WHAT DEFINES A PREMIUM SPIRITS BRAND? (~1,240 words)
  // =========================================================================
  {
    slug: 'premium-spirits-brand-packaging',
    title: 'What Defines a Premium Spirits Brand? Luxury Spirits Packaging Design, Identity and Craftsmanship',
    seoTitle: 'What Defines a Premium Spirits Brand & Packaging? | VARELION',
    seoDescription:
      'Explore what defines a premium spirits brand through luxury packaging design, heavy glass versus ceramic vessels, typographic restraint, and true governance.',
    category: 'Design Inspiration',
    dateLabel: 'Design & Identity · Feature Essay',
    readTime: '7 min read',
    wordCount: 1180,
    isLongFormGuide: true,
    excerpt:
      'Long before a closure is lifted, structural glass weight, typographic restraint, and coherent identity signal whether a spirits house is built to endure. Here is how true luxury brands stand apart.',
    image: BOTTLE_IMAGES.agave,
    imageAlt:
      'VARELION Agave Spirit The Obsidian Edition fluted matte black ceramic bottle with champagne-gold inlays and embossed V shield, illustrating luxury spirits packaging',
    editorialNotice:
      'Editorial Design Essay — Explores international luxury spirits branding and industrial packaging craft. Brand facts, corporate registration, and confirmed production specifications for VARELION remain clearly marked until officially published.',
    introParagraphs: [
      [
        'Walk into a world-class hotel bar in London, Tokyo, Paris, or New York and scan the backbar. Amid hundreds of competing labels, only a handful of bottles hold your eye with quiet, unmistakable authority. Rarely are they the loudest, the brightest, or the most heavily decorated. Instead, enduring premium spirits brands command attention through coherence—where packaging architecture, visual identity, and underlying craftsmanship reinforce one another without friction.',
      ],
      [
        'Creating a luxury spirits house is far more demanding than commissioning a handsome label. Every physical and digital touchpoint—from the weight of a glass base to the tone of written communication—either deepens trust or quietly erodes it. At ',
        { label: 'The House of VARELION', route: { page: 'house' } },
        ', design is treated not as surface decoration, but as a disciplined expression of character.',
      ],
    ],
    sections: [
      {
        id: 'bottle-architecture-and-weight',
        heading: 'Luxury Spirits Packaging Design and the Language of Material Weight',
        paragraphs: [
          [
            'In fine spirits, the bottle is the first physical handshake between house and guest. Long before the liquid is tasted, the hand registers balance, thermal coolness, glass wall thickness, and proportion. Industrial stock bottles designed purely for shipping economy can never replicate the poise of a purpose-built architectural vessel.',
          ],
        ],
        subsections: [
          {
            heading: 'Heavy Glass vs. Ceramic Luxury Spirits Bottles: Crystal, Emerald, and Matte Vessels',
            paragraphs: [
              [
                'Material selection reflects both aesthetic intent and functional stewardship. Extra-flint crystal-clear glass eliminates green iron cast so pure spirits and luminous amber hues appear crisp and true—exemplified by architectural silhouettes such as ',
                {
                  label: 'VARELION Vodka — The Crystal Edition',
                  route: { page: 'product', slug: 'vodka-crystal-edition' },
                },
                ' and faceted reserve decanters like ',
                {
                  label: 'VARELION Brandy — The Sovereign Edition',
                  route: { page: 'product', slug: 'brandy-sovereign-edition' },
                },
                '. Deeply pigmented emerald glass—seen on ',
                {
                  label: 'VARELION Gin — The Botanical Edition',
                  route: { page: 'product', slug: 'gin-botanical-edition' },
                },
                '—introduces botanical dignity while softening ultraviolet light exposure, whereas opaque matte ceramic vessels such as ',
                {
                  label: 'VARELION Agave Spirit — The Obsidian Edition',
                  route: { page: 'product', slug: 'agave-obsidian-edition' },
                },
                ' provide total light protection alongside a velvety, sculptural touch rarely found on standard shelves.',
              ],
            ],
          },
          {
            heading: 'Symmetry, Punt Depth, and Ergonomic Balance',
            paragraphs: [
              [
                'Great industrial bottle design balances monumentality with usability. A thick sculpted glass base (or punt) lowers the centre of gravity, giving the bottle stability on marble or timber surfaces. Equally important, however, is how the neck fits the palm during a slow pour: luxury hospitality professionals immediately notice when a bottle looks dramatic in a photograph yet pours awkwardly in service. True craft solves beauty and ergonomics together.',
              ],
            ],
          },
        ],
      },
      {
        id: 'visual-identity-and-restraint',
        heading: 'Visual Identity, Heraldry, and Typographic Restraint',
        paragraphs: [
          [
            'Trend-driven packaging ages quickly. Neon gradients, novelty shapes, and cluttered decorative borders may briefly draw attention on a crowded shelf, yet they seldom survive five years—let alone decades—with their dignity intact. Timeless luxury houses rely instead on disciplined colour codes, symmetrical heraldry, and generous negative space.',
          ],
        ],
        subsections: [
          {
            heading: 'Enduring Colour Discipline Over Visual Noise',
            paragraphs: [
              [
                'A signature palette acts as a visual shorthand recognized across borders and languages. Deep obsidian black creates stillness and contrast; antique champagne gold and muted bronze deliver warmth without brassy glare; warm ivory provides high-legibility elegance; and deep emerald introduces organic richness. Keeping colour restrained ensures every bottle in a multi-spirit portfolio feels unmistakably related while letting each category retain its own voice.',
              ],
            ],
          },
          {
            heading: 'Original Monograms and Typographic Hierarchy',
            paragraphs: [
              [
                'An authentic luxury house never imitates existing coats of arms or borrows visual tropes from legacy rivals. An original geometric crest or interlocking monogram must hold razor-sharp clarity across vastly different mediums—whether cast in solid metal on a bottle shoulder, blind-embossed on cotton paper, engraved into a weighted stopper, or displayed cleanly on digital screens. Paired with sculptural serif headlines and crisp sans-serif supporting typography, restraint communicates confidence far more effectively than visual crowding.',
              ],
            ],
          },
        ],
      },
      {
        id: 'labels-closures-and-ritual',
        heading: 'Labels, Closures, and Packaging Craftsmanship',
        paragraphs: [
          [
            'Details that are barely visible from three metres away become decisive the moment someone holds a bottle in their hands. Fine spirits packaging shares much of its ethos with watchmaking and bespoke bookbinding: tactile contrast, clean alignment, and deliberate mechanical satisfaction.',
          ],
        ],
        subsections: [
          {
            heading: 'Tactile Paper Stocks and Precision Embossing',
            paragraphs: [
              [
                'Uncoated matte textured papers resist glossy glare under low bar lighting while rewarding touch. Multi-level embossing, recessed glass panels that protect label edges from scuffing during transit, and fine metallic foil lines applied with disciplined restraint elevate a label from sticker to architectural plaque.',
              ],
            ],
          },
          {
            heading: 'The Closure as the Opening Gesture',
            paragraphs: [
              [
                'Opening a fine spirit is a small ceremony. A weighted metallic, wood, or crystal stopper seated cleanly into the bottle neck produces a subtle, reassuring resistance and sound that cheap screw caps cannot imitate. Beyond sensory ritual, precision closure engineering preserves aroma, prevents leakage across international transit, and reinforces the standard outlined across ',
                { label: 'VARELION Craftsmanship', route: { page: 'craftsmanship' } },
                '.',
              ],
            ],
          },
          {
            heading: 'Secondary Presentation and Hospitality Presence',
            paragraphs: [
              [
                'For collector and reserve releases, secondary presentation—the rigid presentation box, protective collar, or sculpted sleeve—extends the architectural language of the bottle without tipping into wasteful excess. The finest luxury houses consider how a bottle performs under real hospitality conditions: dim warm backlighting, reflective stone bars, close-up table service, and international shipping across varied climates. A vessel that holds its composure under both gallery spotlights and candlelit dining rooms demonstrates mature industrial design.',
              ],
              [
                'Material honesty matters equally in secondary packaging. Crisp structural folds, clean edge seams, restrained blind embossing, and balanced interior fit convey care immediately when a box is lifted—whereas overly glossy coatings, flimsy inserts, or crowded promotional copy break the spell in seconds. Every millimetre of tolerance reflects the discipline of the house behind it.',
              ],
            ],
          },
        ],
      },
      {
        id: 'governance-honesty-and-brand-equity',
        heading: 'Craftsmanship Governance and Transparent Brand Equity',
        paragraphs: [
          [
            'Packaging alone cannot build a lasting spirits house. If the promise established by a sculpted vessel is not upheld by rigorous production governance, disciplined partner oversight, and honest communication, credibility disappears after the first glass.',
          ],
          [
            'True brand equity accumulates slowly. It is built through repeatable quality control, careful partner vetting, compliance with international advertising and age-verification standards, and consistent execution across every market a house enters. Shortcuts may generate brief attention, yet only disciplined governance earns permanent placement on the world’s most selective backbars.',
          ],
        ],
        subsections: [
          {
            heading: 'Why Verified Facts Build Deeper Trust Than Myths',
            paragraphs: [
              [
                'Modern collectors, licensed distributors, and hospitality buyers inspect brand claims closely. Refusing to fabricate founding years, distillery ownership, tasting notes, or awards before they are formally verified signals institutional maturity. Clear, transparent specification sheets—updated strictly when confirmed by manufacturing partners—create a far stronger foundation for international partnerships.',
              ],
            ],
          },
          {
            heading: 'Coherence Across Every Channel',
            paragraphs: [
              [
                'Finally, a premium spirits brand speaks with one voice everywhere: in bottle architecture, editorial journalism, responsible drinking governance, and trade correspondence. From exploring ',
                { label: 'the complete VARELION Collection', route: { page: 'collection' } },
                ' to reading our guides on ',
                {
                  label: 'luxury spirits craftsmanship',
                  route: {
                    page: 'article',
                    slug: 'luxury-spirits-craftsmanship-quality',
                  },
                },
                ' and ',
                {
                  label: 'the four major spirits categories',
                  route: {
                    page: 'article',
                    slug: 'vodka-whisky-rum-gin-guide',
                  },
                },
                ', coherence is what transforms individual products into a recognizable house. Trade, media, and partnership enquiries can always connect directly via our ',
                { label: 'House Contact Desk', route: { page: 'contact' } },
                '.',
              ],
            ],
          },
        ],
      },
    ],
    pullQuote:
      'True luxury packaging never shouts for attention; it earns permanence through weight, symmetry, tactile honesty, and restraint.',
    faqs: [
      {
        question: 'What defines a premium spirits brand beyond its retail price?',
        answer:
          'A premium spirits brand is defined by coherence across liquid standards, architectural packaging design, visual restraint, and transparent communication. Enduring luxury houses maintain strict quality governance, consistent brand identity, and verifiable specifications rather than relying on short-lived trends or inflated heritage claims.',
      },
      {
        question: 'What is the difference between heavy glass and ceramic luxury spirits bottles?',
        answer:
          'Heavy extra-flint glass offers optical clarity, substantial base weight, and crisp light refraction that showcases clear or amber spirits accurately. Opaque matte ceramic vessels block ultraviolet light completely to protect delicate aromatics while delivering a tactile, sculptural finish suited to reserve editions.',
      },
      {
        question: 'Why do some luxury gins use dark emerald or tinted glass bottles?',
        answer:
          'Tinted glass—such as deep emerald green—helps reduce ultraviolet light exposure, which can gradually degrade volatile citrus and herbal botanical oils. At the same time, disciplined colour coding gives a botanical spirit a distinctive, understated presence on a hospitality backbar.',
      },
      {
        question: 'How do closures and labels influence luxury spirits packaging craftsmanship?',
        answer:
          'Uncoated matte paper stocks, recessed label panels, and restrained micro-embossing prevent glare under low bar lighting and resist scuffing during transit. Weighted metallic, wood, or crystal stoppers complete the opening ritual while maintaining a reliable seal that preserves aroma across international distribution.',
      },
      {
        question: 'Why is specification transparency important for modern luxury spirits houses?',
        answer:
          'Discerning adult buyers, sommeliers, and licensed distributors scrutinize production claims closely. Publishing accurate, confirmed details—and clearly marking pre-release specifications until validated by manufacturing partners—builds lasting institutional trust far more effectively than fabricated folklore.',
      },
    ],
    relatedHouseLinks: [
      {
        label: 'Discover The House',
        description: 'Explore the meaning behind the VARELION heraldic crest and philosophy.',
        route: { page: 'house' },
      },
      {
        label: 'Inspect the Vessels',
        description: 'Compare crystal, emerald glass, fluted amber, and matte ceramic editions.',
        route: { page: 'collection' },
      },
      {
        label: 'Partner & Media Enquiries',
        description: 'Reach The House of VARELION for distributor, supplier, or press enquiries.',
        route: { page: 'contact' },
      },
    ],
  },

  // =========================================================================
  // EXISTING HOUSE DISPATCHES (preserved cleanly so no existing URLs break)
  // =========================================================================
  {
    slug: 'house-of-varelion',
    title: 'Introducing The House of VARELION: The Art of Distinction',
    seoTitle: 'Introducing The House of VARELION | Brand Dispatch',
    seoDescription:
      'Read an introduction to The House of VARELION, exploring our architectural restraint, cohesive visual codes, and long-term vision across six spirit editions.',
    category: 'Brand Announcements',
    dateLabel: 'House Dispatch · Editorial Draft',
    readTime: '4 min read',
    wordCount: 380,
    excerpt:
      'An introduction to the architectural discipline, visual codes, and long-term vision shaping VARELION as an international luxury spirits house.',
    image: BOTTLE_IMAGES.vodka,
    imageAlt:
      'VARELION Vodka The Crystal Edition heavy clear glass bottle with matte obsidian label and gold V crest resting on dark stone',
    editorialNotice:
      'Placeholder Editorial Entry — Replace with official launch date, leadership statement, and verified market release schedule when confirmed.',
    introParagraphs: [
      [
        'True luxury rarely announces itself with noise. It is recognized immediately in proportion, material weight, restraint, and the confidence to remove anything unnecessary. The House of VARELION was conceived around this principle: creating an international spirits house defined not by ornament, but by distinction.',
      ],
    ],
    sections: [
      {
        id: 'unified-architectural-vocabulary',
        heading: 'A Unified Architectural Vocabulary Across Six Expressions',
        paragraphs: [
          [
            'Across our foundational expressions—Vodka, Whisky, Rum, and Gin—and our elevated House Reserve decanters, every silhouette follows a coherent architectural standard. Deep obsidian surfaces, antique champagne-gold detailing, muted bronze metalwork, and deep emerald glass work together to establish an unmistakable visual signature.',
          ],
          [
            'Before any specification is published as final, every production benchmark, vessel mold, and partner standard undergoes formal review. Explore ',
            { label: 'The Collection', route: { page: 'collection' } },
            ' or learn more about our principles inside ',
            { label: 'The House', route: { page: 'house' } },
            '.',
          ],
        ],
      },
    ],
    pullQuote:
      'Distinction is not an embellishment added at the end; it is the standard that governs every decision from the beginning.',
    relatedHouseLinks: [
      {
        label: 'Explore The Collection',
        description: 'View all six VARELION expressions.',
        route: { page: 'collection' },
      },
      {
        label: 'The House Philosophy',
        description: 'Read about our crest, vision, and commitment to quality.',
        route: { page: 'house' },
      },
    ],
  },
  {
    slug: 'varelion-crest-design',
    title: 'Anatomy of the Heraldic Shield & Interlocking V Monogram',
    seoTitle: 'Anatomy of the VARELION Heraldic Crest | Design Note',
    seoDescription:
      'Discover the geometric discipline behind the VARELION heraldic shield and original interlocking V monogram crafted for crisp clarity across glass and metal.',
    category: 'Behind the House',
    dateLabel: 'Identity Study · Editorial Draft',
    readTime: '3 min read',
    wordCount: 340,
    excerpt:
      'A closer look at the geometric balance behind the VARELION emblem—uniting modern architectural lines with timeless heraldic poise.',
    image: BOTTLE_IMAGES.brandy,
    imageAlt:
      'VARELION Brandy The Sovereign Edition faceted crystal decanter showcasing the cast antique-gold heraldic V shield medallion',
    editorialNotice:
      'Placeholder Editorial Entry — Editable brand identity note ready for expansion with official creative director commentary.',
    introParagraphs: [
      [
        'A house emblem must carry equal clarity whether embossed in micro-relief on a metallic stopper, cast into an antique-gold medallion, or rendered cleanly at small scale in digital typography. The VARELION crest was engineered for precisely this durability across materials.',
      ],
    ],
    sections: [
      {
        id: 'bilateral-symmetry',
        heading: 'Bilateral Symmetry Without Borrowed Ornament',
        paragraphs: [
          [
            'Its outer shield references classic ceremonial poise without borrowing from historical royal coats of arms. Inside, the original interlocking V monogram is built on strict bilateral symmetry—two converging vectors representing character and discipline meeting at a single sharp apex.',
          ],
          [
            'Executed in antique champagne gold against obsidian black, the crest serves as a permanent seal across ',
            { label: 'The House of VARELION', route: { page: 'house' } },
            ' and every vessel in ',
            { label: 'The Collection', route: { page: 'collection' } },
            '.',
          ],
        ],
      },
    ],
    pullQuote:
      'Symmetry conveys stillness; sharpness conveys intent. Together they form the signature of the House.',
    relatedHouseLinks: [
      {
        label: 'Read The House Story',
        description: 'Inspect the full VARELION crest and brand philosophy.',
        route: { page: 'house' },
      },
      {
        label: 'What Defines a Premium Spirits Brand?',
        description: 'Read our long-form guide to spirits identity and packaging.',
        route: {
          page: 'article',
          slug: 'premium-spirits-brand-packaging',
        },
      },
    ],
  },
];

export const JOURNAL_CATEGORIES: ('All' | JournalCategory)[] = [
  'All',
  'Spirits Education',
  'Design Inspiration',
  'Brand Announcements',
  'Product Stories',
  'Behind the House',
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
