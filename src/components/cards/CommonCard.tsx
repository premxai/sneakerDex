import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sneaker } from '../../types';
import { CardFace } from './CardFace';

interface Props {
  sneaker: Sneaker | Partial<Sneaker>;
  compact?: boolean;
}

export function CommonCard({ sneaker, compact = false }: Props) {
  return (
    <LinearGradient
      colors={['#0d0d1a', '#141428', '#0d0d1a']}
      style={[styles.card, compact && styles.compact]}
    >
      <View style={styles.border}>
        <View style={styles.innerCard}>
          {/* Subtle grid pattern overlay */}
          <View style={styles.gridOverlay} pointerEvents="none" />
          <CardFace sneaker={sneaker} compact={compact} />
        </View>
      </View>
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
  border: {
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#4361ee55',
    flex: 1,
  },
  innerCard: {
    backgroundColor: '#0d0d1a',
    borderRadius: 14,
    padding: 12,
    overflow: 'hidden',
    flex: 1,
  },
  gridOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    opacity: 0.03,
    backgroundColor: 'transparent',
    borderRadius: 14,
  },
});
