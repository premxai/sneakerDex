import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
} from 'react-native-reanimated';

const AnimatedText = Animated.createAnimatedComponent(Text);

interface Props {
  totalValue: number;
  count: number;
}

export function WorthBadge({ totalValue, count }: Props) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 20 }}>
      <Text style={{ color: '#888', fontSize: 12, fontWeight: '600', letterSpacing: 2, marginBottom: 4 }}>
        COLLECTION WORTH
      </Text>
      <Text style={{ color: '#fff', fontSize: 42, fontWeight: '900', letterSpacing: -1 }}>
        ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 0 })}
      </Text>
      <Text style={{ color: '#555', fontSize: 13, marginTop: 4 }}>
        {count} {count === 1 ? 'sneaker' : 'sneakers'}
      </Text>
    </View>
  );
}
