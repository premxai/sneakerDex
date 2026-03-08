import React from 'react';
import { ScrollView, TouchableOpacity, Text, View } from 'react-native';
import { Rarity } from '../../types';
import { RARITY_CONFIG } from '../../constants/rarityConfig';

type Filter = 'ALL' | Rarity;

interface Props {
  active: Filter;
  onChange: (filter: Filter) => void;
}

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'ALL', label: 'All' },
  { key: 'LEGENDARY', label: '👑 Legendary' },
  { key: 'VINTAGE', label: '🏺 Vintage' },
  { key: 'COMMON', label: '✦ Common' },
];

export function FilterBar({ active, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginBottom: 12 }}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
    >
      {FILTERS.map(({ key, label }) => {
        const isActive = active === key;
        const color = key === 'ALL' ? '#4361ee' : RARITY_CONFIG[key as Rarity]?.badgeColor ?? '#4361ee';

        return (
          <TouchableOpacity
            key={key}
            onPress={() => onChange(key)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 7,
              borderRadius: 20,
              backgroundColor: isActive ? color + '33' : '#1a1a1a',
              borderWidth: 1,
              borderColor: isActive ? color : '#333',
            }}
          >
            <Text style={{ color: isActive ? color : '#888', fontSize: 13, fontWeight: '600' }}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export type { Filter };
