import { Rarity } from '../types';

export const RARITY_CONFIG: Record<Rarity, {
  label: string;
  badgeColor: string;
  textColor: string;
  borderColor: string;
  glowColor: string;
  gradientColors: string[];
}> = {
  LEGENDARY: {
    label: 'LEGENDARY',
    badgeColor: '#BF953F',
    textColor: '#FFD700',
    borderColor: '#BF953F',
    glowColor: '#FFD70088',
    gradientColors: ['#BF953F', '#FCF6BA', '#B38728', '#FBF5B7', '#AA771C'],
  },
  VINTAGE: {
    label: 'VINTAGE',
    badgeColor: '#8B6914',
    textColor: '#D4A853',
    borderColor: '#8B6914',
    glowColor: '#D4A85388',
    gradientColors: ['#3d2b1f', '#6b4c2a', '#3d2b1f'],
  },
  COMMON: {
    label: 'COMMON',
    badgeColor: '#4361ee',
    textColor: '#a8b4ff',
    borderColor: '#4361ee',
    glowColor: '#4361ee55',
    gradientColors: ['#1a1a2e', '#16213e', '#0f3460'],
  },
};

export const LEGENDARY_COLLABS = [
  'travis scott', 'off-white', 'fragment', 'sacai', 'union', 'kaws',
  'supreme', 'cactus jack', 'dior', 'comme des garcons', 'cdg',
  'fear of god', 'fog', 'acronym', 'a-cold-wall', 'virgil abloh',
  'ben & jerry', 'concepts', 'atmos', 'patta', 'bodega', 'sean wotherspoon',
  'sean cliver', 'the ten', 'colette', 'nigo', 'pharrell', 'kanye',
  'drake', 'j balvin', 'eminem', 'grateful dead', 'doernbecher',
];
