import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sneaker } from '../../types';
import { CardFace } from './CardFace';

interface Props {
  sneaker: Sneaker | Partial<Sneaker>;
  compact?: boolean;
}

export function VintageCard({ sneaker, compact = false }: Props) {
  return (
    <LinearGradient
      colors={['#2a1a08', '#3d2b1f', '#2a1a08']}
      style={[styles.card, compact && styles.compact]}
    >
      {/* Sepia border */}
      <View style={styles.border}>
        <View style={styles.innerCard}>
          {/* Corner decorations */}
          <View style={[styles.corner, styles.topLeft]}>
            <Text style={styles.cornerText}>✦</Text>
          </View>
          <View style={[styles.corner, styles.topRight]}>
            <Text style={styles.cornerText}>✦</Text>
          </View>
          <View style={[styles.corner, styles.bottomLeft]}>
            <Text style={styles.cornerText}>✦</Text>
          </View>
          <View style={[styles.corner, styles.bottomRight]}>
            <Text style={styles.cornerText}>✦</Text>
          </View>

          {/* Aged overlay */}
          <View style={styles.agedOverlay} pointerEvents="none" />

          {/* Year stamp */}
          {sneaker.year && (
            <View style={styles.stampContainer}>
              <View style={styles.stamp}>
                <Text style={styles.stampText}>{sneaker.year}</Text>
              </View>
            </View>
          )}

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
    borderWidth: 2,
    borderColor: '#8B6914',
    borderStyle: 'solid',
    flex: 1,
  },
  innerCard: {
    backgroundColor: '#2a1a08',
    borderRadius: 14,
    padding: 12,
    overflow: 'hidden',
    flex: 1,
  },
  corner: {
    position: 'absolute',
    zIndex: 2,
  },
  topLeft: { top: 4, left: 6 },
  topRight: { top: 4, right: 6 },
  bottomLeft: { bottom: 4, left: 6 },
  bottomRight: { bottom: 4, right: 6 },
  cornerText: {
    color: '#8B6914',
    fontSize: 10,
  },
  agedOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: '#70421444',
    zIndex: 0,
    borderRadius: 14,
  },
  stampContainer: {
    position: 'absolute',
    right: -8,
    bottom: 30,
    zIndex: 3,
    transform: [{ rotate: '-15deg' }],
  },
  stamp: {
    borderWidth: 1.5,
    borderColor: '#8B6914',
    paddingHorizontal: 6,
    paddingVertical: 2,
    opacity: 0.5,
  },
  stampText: {
    color: '#D4A853',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
