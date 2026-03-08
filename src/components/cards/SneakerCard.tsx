import React from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Sneaker } from '../../types';
import { LegendaryCard } from './LegendaryCard';
import { VintageCard } from './VintageCard';
import { CommonCard } from './CommonCard';

interface Props {
  sneaker: Sneaker | Partial<Sneaker>;
  onPress?: () => void;
  compact?: boolean;
  style?: object;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function SneakerCard({ sneaker, onPress, compact = false, style }: Props) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const onPressIn = () => { scale.value = withSpring(0.96, { damping: 15 }); };
  const onPressOut = () => { scale.value = withSpring(1.0, { damping: 15 }); };

  const CardComponent = {
    LEGENDARY: LegendaryCard,
    VINTAGE: VintageCard,
    COMMON: CommonCard,
  }[sneaker.rarity ?? 'COMMON'];

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[animatedStyle, { flex: 1 }, style]}
    >
      <CardComponent sneaker={sneaker} compact={compact} />
    </AnimatedPressable>
  );
}
