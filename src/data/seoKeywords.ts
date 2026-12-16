import type { LegalDocId, PageRoute } from './siteConfig';

export interface PageSeoMetadata {
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

/**
 * Centralized SEO keyword and metadata map for The House of VARELION.
 * All titles are unique (37–60 chars) and all meta descriptions are
 * strictly calibrated to 150–160 characters.
 */
export const SITE_PRIMARY_KEYWORDS = [
  'luxury spirits house',
  'premium luxury spirits collection',
] as const;

export const PAGE_SEO_MAP: Record<
  Exclude<PageRoute['page'], 'product' | 'article' | 'legal' | 'not-found'>,
  PageSeoMetadata
> = {
  home: {
    title: 'VARELION — International Luxury Spirits House',
    description:
      'Discover VARELION, an international luxury spirits house presenting a curated collection of architectural Vodka, Whisky, Rum, Gin, and House Reserve editions.',
    primaryKeyword: 'luxury spirits house',
    secondaryKeywords: [
      'premium luxury spirits collection',
      'international luxury spirits brand',
      'The House of VARELION',
    ],
  },
  house: {
    title: 'The House of VARELION | Luxury Spirits Philosophy',
    description:
      'Explore The House of VARELION, our heraldic V crest, architectural restraint, and verified quality standards shaping a modern international spirits house.',
    primaryKeyword: 'luxury spirits house',
    secondaryKeywords: [
      'what defines a premium spirits brand',
      'luxury spirits brand identity',
      'VARELION heraldic crest',
    ],
  },
  collection: {
    title: 'The Collection | Premium Luxury Spirits by VARELION',
    description:
      'Explore the VARELION luxury spirits collection across Vodka, Whisky, Rum, Gin, Brandy, and Agave Spirit—each presented in a sculpted architectural decanter.',
    primaryKeyword: 'premium luxury spirits collection',
    secondaryKeywords: [
      'luxury spirits house',
      'luxury vodka whisky rum gin',
      'architectural luxury spirit bottles',
    ],
  },
  craftsmanship: {
    title: 'Craftsmanship & Bottle Design Standards | VARELION',
    description:
      'Discover VARELION craftsmanship standards spanning material selection, strict quality governance, architectural bottle design, weighted closures, and packaging.',
    primaryKeyword: 'luxury spirits quality control standards',
    secondaryKeywords: [
      'luxury spirits craftsmanship',
      'luxury spirits packaging design',
      'architectural bottle design',
    ],
  },
  journal: {
    title: 'The Journal | Luxury Spirits Education & Design | VARELION',
    description:
      'Read in-depth guides on luxury spirits craftsmanship, vodka, whisky, rum, and gin categories, and premium packaging design from The House of VARELION.',
    primaryKeyword: 'luxury spirits craftsmanship',
    secondaryKeywords: [
      'vodka whisky rum gin differences',
      'luxury spirits packaging design',
      'types of base spirits explained',
    ],
  },
  contact: {
    title: 'Contact VARELION | Distributor, Trade & Media Enquiries',
    description:
      'Connect with The House of VARELION for international luxury spirits distributor enquiries, hospitality partnerships, supplier introductions, and media press.',
    primaryKeyword: 'international luxury spirits distributor enquiry',
    secondaryKeywords: [
      'luxury spirits trade partnerships',
      'VARELION media enquiries',
      'luxury spirits supplier enquiries',
    ],
  },
};

export const PRODUCT_SEO_KEYWORDS: Record<
  string,
  { primaryKeyword: string; secondaryKeywords: string[] }
> = {
  'vodka-crystal-edition': {
    primaryKeyword: 'architectural luxury vodka bottle design',
    secondaryKeywords: [
      'VARELION Vodka The Crystal Edition',
      'premium luxury spirits collection',
      'crystal clear luxury vodka vessel',
    ],
  },
  'whisky-royal-reserve': {
    primaryKeyword: 'square shouldered luxury whisky decanter',
    secondaryKeywords: [
      'VARELION Whisky The Royal Reserve',
      'luxury whisky decanter presentation',
      'premium luxury spirits collection',
    ],
  },
  'rum-imperial-reserve': {
    primaryKeyword: 'sculpted glass luxury reserve rum bottle',
    secondaryKeywords: [
      'VARELION Rum The Imperial Reserve',
      'luxury amber rum bottle design',
      'premium luxury spirits collection',
    ],
  },
  'gin-botanical-edition': {
    primaryKeyword: 'emerald glass botanical luxury gin',
    secondaryKeywords: [
      'VARELION Gin The Botanical Edition',
      'luxury botanical gin bottle design',
      'premium luxury spirits collection',
    ],
  },
  'brandy-sovereign-edition': {
    primaryKeyword: 'faceted crystal luxury brandy decanter',
    secondaryKeywords: [
      'VARELION Brandy The Sovereign Edition',
      'luxury reserve spirit decanter',
      'premium luxury spirits collection',
    ],
  },
  'agave-obsidian-edition': {
    primaryKeyword: 'matte obsidian ceramic luxury agave bottle',
    secondaryKeywords: [
      'VARELION Agave Spirit The Obsidian Edition',
      'heavy glass vs ceramic luxury spirits bottles',
      'premium luxury spirits collection',
    ],
  },
};

export const ARTICLE_SEO_KEYWORDS: Record<
  string,
  { primaryKeyword: string; secondaryKeywords: string[] }
> = {
  'luxury-spirits-craftsmanship-quality': {
    primaryKeyword: 'luxury spirits craftsmanship',
    secondaryKeywords: [
      'what makes a luxury spirit high quality',
      'how distillation cuts affect spirit quality',
      'luxury spirits quality control standards',
    ],
  },
  'vodka-whisky-rum-gin-guide': {
    primaryKeyword: 'vodka whisky rum gin differences',
    secondaryKeywords: [
      'types of base spirits explained',
      'molasses vs sugarcane juice rum difference',
      'four major spirits categories guide',
    ],
  },
  'premium-spirits-brand-packaging': {
    primaryKeyword: 'luxury spirits packaging design',
    secondaryKeywords: [
      'what defines a premium spirits brand',
      'heavy glass vs ceramic luxury spirits bottles',
      'luxury spirits brand identity',
    ],
  },
  'house-of-varelion': {
    primaryKeyword: 'luxury spirits house',
    secondaryKeywords: [
      'The House of VARELION',
      'premium luxury spirits collection',
    ],
  },
  'varelion-crest-design': {
    primaryKeyword: 'luxury spirits brand identity',
    secondaryKeywords: [
      'VARELION heraldic crest',
      'minimalist luxury monogram design',
    ],
  },
};

export const LEGAL_SEO_KEYWORDS: Record<LegalDocId, string[]> = {
  privacy: ['VARELION privacy policy', 'luxury spirits house data governance'],
  terms: ['VARELION terms and conditions', 'legal drinking age access terms'],
  cookies: ['VARELION cookie policy', 'age gate storage preferences'],
  'responsible-drinking': [
    'responsible drinking standards',
    'adult responsible spirits enjoyment',
  ],
};
