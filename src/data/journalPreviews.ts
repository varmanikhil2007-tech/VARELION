import { BOTTLE_IMAGES } from '../assets/images';

export interface JournalPreviewSummary {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
}

/**
 * Lightweight preview metadata for the HomePage editorial section so full-length
 * essays and FAQ schemas remain isolated inside the lazy-loaded Journal bundle.
 */
export const HOME_JOURNAL_PREVIEWS: JournalPreviewSummary[] = [
  {
    slug: 'luxury-spirits-craftsmanship-quality',
    title: 'The Art of Luxury Spirits Craftsmanship and Quality',
    category: 'Spirits Education',
    readTime: '7 min read',
    excerpt:
      'What separates an exceptional luxury spirit from ordinary commercial production? An in-depth editorial guide to raw materials, distillation cuts, maturation discipline, and transparent house standards.',
    image: BOTTLE_IMAGES.whisky,
    imageAlt:
      'VARELION Whisky The Royal Reserve heavy square-shouldered crystal decanter holding amber spirit on dark stone, illustrating luxury spirits craftsmanship',
  },
  {
    slug: 'vodka-whisky-rum-gin-guide',
    title: 'Vodka, Whisky, Rum and Gin Differences: The Four Major Spirits Categories',
    category: 'Spirits Education',
    readTime: '7 min read',
    excerpt:
      'From the crystalline precision of vodka and oak-aged depth of whisky to expressive sugarcane rum and aromatic botanical gin, understand what defines each major spirit category.',
    image: BOTTLE_IMAGES.gin,
    imageAlt:
      'VARELION Gin The Botanical Edition deep emerald faceted glass bottle with antique-gold botanical engraving and slender obsidian label',
  },
  {
    slug: 'premium-spirits-brand-packaging',
    title:
      'What Defines a Premium Spirits Brand? Luxury Spirits Packaging Design, Identity and Craftsmanship',
    category: 'Design Inspiration',
    readTime: '7 min read',
    excerpt:
      'Long before a closure is lifted, structural glass weight, typographic restraint, and coherent identity signal whether a spirits house is built to endure. Here is how true luxury brands stand apart.',
    image: BOTTLE_IMAGES.agave,
    imageAlt:
      'VARELION Agave Spirit The Obsidian Edition fluted matte black ceramic bottle with champagne-gold inlays and embossed V shield, illustrating luxury spirits packaging',
  },
];
