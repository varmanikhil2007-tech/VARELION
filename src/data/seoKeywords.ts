import type { LegalDocId, PageRoute } from './siteConfig';

export interface PageSeoMetadata {
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

/**
 * Centralized SEO keyword map for The House of VARELION.
 * All keywords align with verified brand positioning and spirits education
 * without unconfirmed ABV, origin, or manufacturing claims.
 */
export const SITE_PRIMARY_KEYWORDS = [
  'luxury spirits house',
  'premium luxury spirits collection',
] as const;

export const PAGE_SEO_MAP: Record<
  Exclude<PageRoute['page'], 'product' | 'article' | 'legal'>,
  PageSeoMetadata
> = {
  home: {
    title: 'VARELION — International Luxury Spirits House | The Art of Distinction',
    description:
      'Discover VARELION, an international luxury spirits house presenting a premium luxury spirits collection across Vodka, Whisky, Rum, Gin, and House Reserve editions.',
    primaryKeyword: 'luxury spirits house',
    secondaryKeywords: [
      'premium luxury spirits collection',
      'international luxury spirits brand',
      'The House of VARELION',
    ],
  },
  house: {
    title: 'The House of VARELION — Luxury Spirits House Philosophy & Identity',
    description:
      'Explore the brand philosophy, heraldic V crest, design restraint, and verified quality commitment behind VARELION, an international luxury spirits house.',
    primaryKeyword: 'luxury spirits house',
    secondaryKeywords: [
      'what defines a premium spirits brand',
      'luxury spirits brand identity',
      'VARELION heraldic crest',
    ],
  },
  collection: {
    title: 'The Collection — Premium Luxury Spirits Collection | VARELION',
    description:
      'Explore VARELION’s premium luxury spirits collection featuring architectural Vodka, Whisky, Rum, Gin, Brandy, and Agave Spirit editions crafted for distinction.',
    primaryKeyword: 'premium luxury spirits collection',
    secondaryKeywords: [
      'luxury spirits house',
      'luxury vodka whisky rum gin',
      'architectural luxury spirit bottles',
    ],
  },
  craftsmanship: {
    title: 'Craftsmanship — Luxury Spirits Quality Control & Bottle Design | VARELION',
    description:
      'Discover VARELION’s commitment to luxury spirits quality control standards, architectural bottle design, closure engineering, and packaging craftsmanship.',
    primaryKeyword: 'luxury spirits quality control standards',
    secondaryKeywords: [
      'luxury spirits craftsmanship',
      'luxury spirits packaging design',
      'architectural bottle design',
    ],
  },
  journal: {
    title: 'Journal — Luxury Spirits Craftsmanship, Education & Design | VARELION',
    description:
      'Read long-form guides on luxury spirits craftsmanship, vodka whisky rum and gin categories, and what defines a premium spirits brand from The House of VARELION.',
    primaryKeyword: 'luxury spirits craftsmanship',
    secondaryKeywords: [
      'vodka whisky rum gin differences',
      'luxury spirits packaging design',
      'types of base spirits explained',
    ],
  },
  contact: {
    title: 'Contact — International Luxury Spirits Distributor & Trade Enquiries | VARELION',
    description:
      'Connect with The House of VARELION for international luxury spirits distributor enquiries, business partnerships, media requests, and supplier introductions.',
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
  'varelion-vodka-crystal-edition': {
    primaryKeyword: 'architectural luxury vodka bottle design',
    secondaryKeywords: [
      'VARELION Vodka The Crystal Edition',
      'premium luxury spirits collection',
      'crystal clear luxury vodka vessel',
    ],
  },
  'varelion-whisky-royal-reserve': {
    primaryKeyword: 'square shouldered luxury whisky decanter',
    secondaryKeywords: [
      'VARELION Whisky The Royal Reserve',
      'luxury whisky decanter presentation',
      'premium luxury spirits collection',
    ],
  },
  'varelion-rum-imperial-reserve': {
    primaryKeyword: 'sculpted glass luxury reserve rum bottle',
    secondaryKeywords: [
      'VARELION Rum The Imperial Reserve',
      'luxury amber rum bottle design',
      'premium luxury spirits collection',
    ],
  },
  'varelion-gin-botanical-edition': {
    primaryKeyword: 'emerald glass botanical luxury gin',
    secondaryKeywords: [
      'VARELION Gin The Botanical Edition',
      'luxury botanical gin bottle design',
      'premium luxury spirits collection',
    ],
  },
  'varelion-brandy-sovereign-edition': {
    primaryKeyword: 'faceted crystal luxury brandy decanter',
    secondaryKeywords: [
      'VARELION Brandy The Sovereign Edition',
      'luxury reserve spirit decanter',
      'premium luxury spirits collection',
    ],
  },
  'varelion-agave-obsidian-edition': {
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
  'the-art-of-luxury-spirits-craftsmanship-and-quality': {
    primaryKeyword: 'luxury spirits craftsmanship',
    secondaryKeywords: [
      'what makes a luxury spirit high quality',
      'how distillation cuts affect spirit quality',
      'luxury spirits quality control standards',
    ],
  },
  'vodka-whisky-rum-and-gin-four-major-spirits-categories': {
    primaryKeyword: 'vodka whisky rum gin differences',
    secondaryKeywords: [
      'types of base spirits explained',
      'molasses vs sugarcane juice rum difference',
      'four major spirits categories guide',
    ],
  },
  'what-defines-a-premium-spirits-brand-packaging-identity-craftsmanship': {
    primaryKeyword: 'luxury spirits packaging design',
    secondaryKeywords: [
      'what defines a premium spirits brand',
      'heavy glass vs ceramic luxury spirits bottles',
      'luxury spirits brand identity',
    ],
  },
  'introducing-the-house-of-varelion': {
    primaryKeyword: 'luxury spirits house',
    secondaryKeywords: [
      'The House of VARELION',
      'premium luxury spirits collection',
    ],
  },
  'anatomy-of-the-varelion-crest': {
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
