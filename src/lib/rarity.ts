import { Rarity } from '../types';
import { LEGENDARY_COLLABS } from '../constants/rarityConfig';

interface RarityParams {
  currentValue: number;
  year: number;
  name: string;
  collabKeywords: string[];
}

export function determineRarity(params: RarityParams): Rarity {
  const { currentValue, year, name, collabKeywords } = params;
  const nameLower = name.toLowerCase();

  // Legendary checks (any one condition = LEGENDARY)
  if (currentValue > 500) return 'LEGENDARY';
  if (collabKeywords.some(k => LEGENDARY_COLLABS.includes(k.toLowerCase()))) return 'LEGENDARY';
  if (/\bnumbered\b|\bedition \d+\/\d+|\blimited\b|\bpe\b|\bsample\b/.test(nameLower)) return 'LEGENDARY';
  if (LEGENDARY_COLLABS.some(c => nameLower.includes(c))) return 'LEGENDARY';

  // Vintage checks
  if (year <= 1999) return 'VINTAGE';
  if (/\bog\b|\bretro\b|\boriginal\b|\bclassic\b|\bheritage\b/.test(nameLower)) return 'VINTAGE';

  return 'COMMON';
}
