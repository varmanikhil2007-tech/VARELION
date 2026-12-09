import vodkaCrystalBottle from './varelion-vodka-crystal-edition-bottle.jpg';
import whiskyRoyalDecanter from './varelion-whisky-royal-reserve-decanter.jpg';
import rumImperialBottle from './varelion-rum-imperial-reserve-bottle.jpg';
import ginBotanicalBottle from './varelion-gin-botanical-edition-bottle.jpg';
import brandySovereignDecanter from './varelion-brandy-sovereign-edition-decanter.jpg';
import agaveObsidianVessel from './varelion-agave-obsidian-ceramic-vessel.jpg';

export const BOTTLE_IMAGES = {
  vodka: vodkaCrystalBottle,
  whisky: whiskyRoyalDecanter,
  rum: rumImperialBottle,
  gin: ginBotanicalBottle,
  brandy: brandySovereignDecanter,
  agave: agaveObsidianVessel,
} as const;

export const BOTTLE_IMAGE_DIMENSIONS = {
  width: 896,
  height: 1200,
} as const;
