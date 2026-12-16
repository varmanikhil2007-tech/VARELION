import vodkaCrystalJpg from './varelion-vodka-crystal-edition-bottle.jpg';
import vodkaCrystalWebp896 from './varelion-vodka-crystal-edition-bottle.webp';
import vodkaCrystalWebp480 from './varelion-vodka-crystal-edition-bottle-480w.webp';
import vodkaCrystalAvif896 from './varelion-vodka-crystal-edition-bottle.avif';
import vodkaCrystalAvif480 from './varelion-vodka-crystal-edition-bottle-480w.avif';

import whiskyRoyalJpg from './varelion-whisky-royal-reserve-decanter.jpg';
import whiskyRoyalWebp896 from './varelion-whisky-royal-reserve-decanter.webp';
import whiskyRoyalWebp480 from './varelion-whisky-royal-reserve-decanter-480w.webp';
import whiskyRoyalAvif896 from './varelion-whisky-royal-reserve-decanter.avif';
import whiskyRoyalAvif480 from './varelion-whisky-royal-reserve-decanter-480w.avif';

import rumImperialJpg from './varelion-rum-imperial-reserve-bottle.jpg';
import rumImperialWebp896 from './varelion-rum-imperial-reserve-bottle.webp';
import rumImperialWebp480 from './varelion-rum-imperial-reserve-bottle-480w.webp';
import rumImperialAvif896 from './varelion-rum-imperial-reserve-bottle.avif';
import rumImperialAvif480 from './varelion-rum-imperial-reserve-bottle-480w.avif';

import ginBotanicalJpg from './varelion-gin-botanical-edition-bottle.jpg';
import ginBotanicalWebp896 from './varelion-gin-botanical-edition-bottle.webp';
import ginBotanicalWebp480 from './varelion-gin-botanical-edition-bottle-480w.webp';
import ginBotanicalAvif896 from './varelion-gin-botanical-edition-bottle.avif';
import ginBotanicalAvif480 from './varelion-gin-botanical-edition-bottle-480w.avif';

import brandySovereignJpg from './varelion-brandy-sovereign-edition-decanter.jpg';
import brandySovereignWebp896 from './varelion-brandy-sovereign-edition-decanter.webp';
import brandySovereignWebp480 from './varelion-brandy-sovereign-edition-decanter-480w.webp';
import brandySovereignAvif896 from './varelion-brandy-sovereign-edition-decanter.avif';
import brandySovereignAvif480 from './varelion-brandy-sovereign-edition-decanter-480w.avif';

import agaveObsidianJpg from './varelion-agave-obsidian-ceramic-vessel.jpg';
import agaveObsidianWebp896 from './varelion-agave-obsidian-ceramic-vessel.webp';
import agaveObsidianWebp480 from './varelion-agave-obsidian-ceramic-vessel-480w.webp';
import agaveObsidianAvif896 from './varelion-agave-obsidian-ceramic-vessel.avif';
import agaveObsidianAvif480 from './varelion-agave-obsidian-ceramic-vessel-480w.avif';

export interface ResponsiveBottleSources {
  avif480: string;
  avif896: string;
  webp480: string;
  webp896: string;
  jpg896: string;
}

export const BOTTLE_IMAGES = {
  vodka: vodkaCrystalJpg,
  whisky: whiskyRoyalJpg,
  rum: rumImperialJpg,
  gin: ginBotanicalJpg,
  brandy: brandySovereignJpg,
  agave: agaveObsidianJpg,
} as const;

export const BOTTLE_IMAGE_VARIANTS: Record<string, ResponsiveBottleSources> = {
  [vodkaCrystalJpg]: {
    avif480: vodkaCrystalAvif480,
    avif896: vodkaCrystalAvif896,
    webp480: vodkaCrystalWebp480,
    webp896: vodkaCrystalWebp896,
    jpg896: vodkaCrystalJpg,
  },
  [whiskyRoyalJpg]: {
    avif480: whiskyRoyalAvif480,
    avif896: whiskyRoyalAvif896,
    webp480: whiskyRoyalWebp480,
    webp896: whiskyRoyalWebp896,
    jpg896: whiskyRoyalJpg,
  },
  [rumImperialJpg]: {
    avif480: rumImperialAvif480,
    avif896: rumImperialAvif896,
    webp480: rumImperialWebp480,
    webp896: rumImperialWebp896,
    jpg896: rumImperialJpg,
  },
  [ginBotanicalJpg]: {
    avif480: ginBotanicalAvif480,
    avif896: ginBotanicalAvif896,
    webp480: ginBotanicalWebp480,
    webp896: ginBotanicalWebp896,
    jpg896: ginBotanicalJpg,
  },
  [brandySovereignJpg]: {
    avif480: brandySovereignAvif480,
    avif896: brandySovereignAvif896,
    webp480: brandySovereignWebp480,
    webp896: brandySovereignWebp896,
    jpg896: brandySovereignJpg,
  },
  [agaveObsidianJpg]: {
    avif480: agaveObsidianAvif480,
    avif896: agaveObsidianAvif896,
    webp480: agaveObsidianWebp480,
    webp896: agaveObsidianWebp896,
    jpg896: agaveObsidianJpg,
  },
};

export const BOTTLE_IMAGE_DIMENSIONS = {
  width: 896,
  height: 1200,
} as const;
