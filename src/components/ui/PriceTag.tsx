import React from 'react';
import { View, Text } from 'react-native';
import { formatCurrency } from '../../utils/formatCurrency';

interface Props {
  retail: number | null;
  current: number | null;
}

export function PriceTag({ retail, current }: Props) {
  const isGain = current != null && retail != null && current > retail;

  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
      <View>
        <Text style={{ color: '#888', fontSize: 9, fontWeight: '600', letterSpacing: 0.5 }}>
          RETAIL
        </Text>
        <Text style={{ color: '#ccc', fontSize: 13, fontWeight: '700' }}>
          {formatCurrency(retail)}
        </Text>
      </View>
      <View style={{ width: 1, height: 28, backgroundColor: '#333' }} />
      <View>
        <Text style={{ color: '#888', fontSize: 9, fontWeight: '600', letterSpacing: 0.5 }}>
          NOW
        </Text>
        <Text
          style={{
            color: isGain ? '#2ecc71' : '#e74c3c',
            fontSize: 15,
            fontWeight: '800',
          }}
        >
          {formatCurrency(current)}
        </Text>
      </View>
    </View>
  );
}
