import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { IdentifiedSneaker } from '../../types';
import { SneakerCard } from './SneakerCard';
import { RarityBadge } from '../ui/RarityBadge';

interface Props {
  result: IdentifiedSneaker;
  onAddToCollection: () => void;
  onAddToWishlist: () => void;
  onDismiss: () => void;
}

export function CardPreview({ result, onAddToCollection, onAddToWishlist, onDismiss }: Props) {
  const mockSneaker = {
    id: 'preview',
    user_id: '',
    name: result.name,
    brand: result.brand,
    colorway: result.colorway,
    year: result.year,
    retail_price: result.retail_price,
    current_value: result.current_market_value,
    condition: result.condition_estimate,
    rarity: result.rarity_suggestion,
    image_url: result.image_url ?? null,
    notes: null,
    is_wishlist: false,
    key_facts: result.key_facts,
    sneakerdb_id: result.sneakerdb_id ?? null,
    collab_keywords: result.collab_keywords,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Identified!</Text>

      {/* Confidence */}
      {result.confidence < 0.85 && (
        <View style={styles.lowConfidence}>
          <Text style={styles.lowConfidenceText}>
            ⚠️ Low confidence ({Math.round(result.confidence * 100)}%) — verify details
          </Text>
        </View>
      )}

      {/* Card Preview */}
      <View style={styles.cardWrapper}>
        <SneakerCard sneaker={mockSneaker} />
      </View>

      {/* Key Facts */}
      {result.key_facts.length > 0 && (
        <View style={styles.factsSection}>
          <Text style={styles.factsTitle}>Key Facts</Text>
          {result.key_facts.map((fact, i) => (
            <View key={i} style={styles.factRow}>
              <Text style={styles.factBullet}>•</Text>
              <Text style={styles.factText}>{fact}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Actions */}
      <TouchableOpacity style={styles.primaryBtn} onPress={onAddToCollection}>
        <Text style={styles.primaryBtnText}>Add to My Collection</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={onAddToWishlist}>
        <Text style={styles.secondaryBtnText}>Add to Wishlist</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.dismissBtn} onPress={onDismiss}>
        <Text style={styles.dismissBtnText}>Not right? Try again</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  content: { padding: 20, paddingBottom: 40 },
  title: { color: '#fff', fontSize: 24, fontWeight: '800', marginBottom: 16, textAlign: 'center' },
  lowConfidence: {
    backgroundColor: '#f39c1222',
    borderWidth: 1,
    borderColor: '#f39c12',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
  lowConfidenceText: { color: '#f39c12', fontSize: 13, textAlign: 'center' },
  cardWrapper: { height: 320, marginBottom: 20 },
  factsSection: { marginBottom: 24 },
  factsTitle: { color: '#888', fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 10 },
  factRow: { flexDirection: 'row', marginBottom: 6 },
  factBullet: { color: '#4361ee', fontSize: 14, marginRight: 8, marginTop: 1 },
  factText: { color: '#ccc', fontSize: 13, lineHeight: 20, flex: 1 },
  primaryBtn: {
    backgroundColor: '#4361ee',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  secondaryBtn: {
    borderWidth: 1.5,
    borderColor: '#4361ee',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryBtnText: { color: '#4361ee', fontSize: 15, fontWeight: '600' },
  dismissBtn: { paddingVertical: 12, alignItems: 'center' },
  dismissBtnText: { color: '#666', fontSize: 14 },
});
