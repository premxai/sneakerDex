import React from 'react';
import { View, Text } from 'react-native';
import { Rarity } from '../../types';
import { RARITY_CONFIG } from '../../constants/rarityConfig';

interface Props {
  rarity: Rarity;
  size?: 'sm' | 'md' | 'lg';
}

export function RarityBadge({ rarity, size = 'md' }: Props) {
  const config = RARITY_CONFIG[rarity];
  const sizeStyles = {
    sm: { paddingHorizontal: 6, paddingVertical: 2, fontSize: 8, borderRadius: 4 },
    md: { paddingHorizontal: 8, paddingVertical: 3, fontSize: 9, borderRadius: 6 },
    lg: { paddingHorizontal: 12, paddingVertical: 5, fontSize: 11, borderRadius: 8 },
  }[size];

  return (
    <View
      style={{
        backgroundColor: config.badgeColor + '33',
        borderWidth: 1,
        borderColor: config.badgeColor,
        paddingHorizontal: sizeStyles.paddingHorizontal,
        paddingVertical: sizeStyles.paddingVertical,
        borderRadius: sizeStyles.borderRadius,
        alignSelf: 'flex-start',
      }}
    >
      <Text
        style={{
          color: config.textColor,
          fontSize: sizeStyles.fontSize,
          fontWeight: '800',
          letterSpacing: 1.5,
        }}
      >
        {config.label}
      </Text>
    </View>
  );
}
