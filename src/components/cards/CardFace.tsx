import React from 'react';
import { View, Text, Image } from 'react-native';
import { Sneaker } from '../../types';
import { RarityBadge } from '../ui/RarityBadge';
import { PriceTag } from '../ui/PriceTag';
import { RARITY_CONFIG } from '../../constants/rarityConfig';

interface Props {
  sneaker: Sneaker | Partial<Sneaker>;
  compact?: boolean;
}

export function CardFace({ sneaker, compact = false }: Props) {
  const rarity = sneaker.rarity ?? 'COMMON';
  const config = RARITY_CONFIG[rarity];

  return (
    <View style={{ flex: 1 }}>
      {/* Top: name + rarity badge */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <View style={{ flex: 1, marginRight: 8 }}>
          <Text
            style={{ color: '#fff', fontSize: compact ? 11 : 14, fontWeight: '800', lineHeight: compact ? 14 : 18 }}
            numberOfLines={2}
          >
            {sneaker.name ?? 'Unknown Sneaker'}
          </Text>
          <Text style={{ color: config.textColor, fontSize: compact ? 9 : 11, fontWeight: '600', marginTop: 2 }}>
            {sneaker.brand ?? ''}
          </Text>
        </View>
        <RarityBadge rarity={rarity} size={compact ? 'sm' : 'md'} />
      </View>

      {/* Shoe Image */}
      <View
        style={{
          flex: 1,
          backgroundColor: '#ffffff08',
          borderRadius: 10,
          overflow: 'hidden',
          marginBottom: 8,
          minHeight: compact ? 80 : 110,
        }}
      >
        {sneaker.image_url ? (
          <Image
            source={{ uri: sneaker.image_url }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="contain"
          />
        ) : (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: compact ? 36 : 48 }}>👟</Text>
          </View>
        )}
      </View>

      {/* Colorway + Year */}
      {!compact && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text style={{ color: '#aaa', fontSize: 10 }} numberOfLines={1}>
            {sneaker.colorway ?? ''}
          </Text>
          <Text style={{ color: '#666', fontSize: 10 }}>
            {sneaker.year ?? ''}
          </Text>
        </View>
      )}

      {/* Price */}
      <PriceTag retail={sneaker.retail_price ?? null} current={sneaker.current_value ?? null} />

      {/* Condition chip */}
      {!compact && sneaker.condition && (
        <View
          style={{
            alignSelf: 'flex-start',
            marginTop: 8,
            paddingHorizontal: 8,
            paddingVertical: 3,
            backgroundColor: '#ffffff11',
            borderRadius: 4,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700', letterSpacing: 1 }}>
            {sneaker.condition}
          </Text>
        </View>
      )}
    </View>
  );
}
