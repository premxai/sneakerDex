import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Sneaker } from '../../types';
import { CardFace } from './CardFace';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface Props {
  sneaker: Sneaker | Partial<Sneaker>;
  compact?: boolean;
}

export function LegendaryCard({ sneaker, compact = false }: Props) {
  const shimmer = useSharedValue(-300);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(300, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmer.value }, { rotate: '25deg' }],
  }));

  return (
    <LinearGradient
      colors={['#1a1200', '#2d1e00', '#1a1200']}
      style={[styles.card, compact && styles.compact]}
    >
      {/* Gold border glow */}
      <LinearGradient
        colors={['#BF953F', '#FCF6BA', '#B38728', '#FBF5B7', '#AA771C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.borderGradient}
      >
        <View style={styles.innerCard}>
          {/* Crown watermark */}
          <View style={styles.watermark}>
            <Animated.Text style={{ fontSize: compact ? 50 : 70, opacity: 0.07 }}>
              👑
            </Animated.Text>
          </View>

          {/* Shimmer overlay */}
          <Animated.View style={[styles.shimmer, shimmerStyle]} pointerEvents="none">
            <LinearGradient
              colors={['transparent', '#FFD70033', '#FFD70066', '#FFD70033', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ width: 80, height: '100%' }}
            />
          </Animated.View>

          <CardFace sneaker={sneaker} compact={compact} />
        </View>
      </LinearGradient>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    flex: 1,
  },
  compact: {
    borderRadius: 14,
  },
  borderGradient: {
    borderRadius: 16,
    padding: 2,
  },
  innerCard: {
    backgroundColor: '#1a1200',
    borderRadius: 14,
    padding: 12,
    overflow: 'hidden',
    flex: 1,
  },
  watermark: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    zIndex: 0,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    pointerEvents: 'none',
  },
});
