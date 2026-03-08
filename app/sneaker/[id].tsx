import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '../../src/lib/supabase';
import { Sneaker } from '../../src/types';
import { SneakerCard } from '../../src/components/cards/SneakerCard';
import { RarityBadge } from '../../src/components/ui/RarityBadge';
import { formatCurrencyFull } from '../../src/utils/formatCurrency';
import { RARITY_CONFIG } from '../../src/constants/rarityConfig';

export default function SneakerDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [sneaker, setSneaker] = useState<Sneaker | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    supabase
      .from('sneakers')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        setSneaker(data);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = () => {
    Alert.alert(
      'Remove Sneaker',
      `Remove ${sneaker?.name} from your ${sneaker?.is_wishlist ? 'wishlist' : 'collection'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await supabase.from('sneakers').delete().eq('id', id);
            router.back();
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#4361ee" size="large" />
      </View>
    );
  }

  if (!sneaker) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#888' }}>Sneaker not found</Text>
      </View>
    );
  }

  const config = RARITY_CONFIG[sneaker.rarity];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Card */}
      <View style={{ height: 300, marginBottom: 24 }}>
        <SneakerCard sneaker={sneaker} />
      </View>

      {/* Name + Rarity */}
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '900', lineHeight: 28 }}>{sneaker.name}</Text>
          <Text style={{ color: config.textColor, fontSize: 15, marginTop: 4, fontWeight: '600' }}>{sneaker.brand}</Text>
        </View>
        <RarityBadge rarity={sneaker.rarity} size="lg" />
      </View>

      {/* Details grid */}
      <View style={{ gap: 12, marginBottom: 24 }}>
        <DetailRow label="Colorway" value={sneaker.colorway ?? '—'} />
        <DetailRow label="Year" value={sneaker.year?.toString() ?? '—'} />
        <DetailRow label="Condition" value={sneaker.condition} />
        <DetailRow label="Retail Price" value={formatCurrencyFull(sneaker.retail_price)} />
        <DetailRow label="Current Value" value={formatCurrencyFull(sneaker.current_value)} highlight />
      </View>

      {/* Key facts */}
      {sneaker.key_facts && sneaker.key_facts.length > 0 && (
        <View style={styles.factsSection}>
          <Text style={styles.sectionLabel}>KEY FACTS</Text>
          {sneaker.key_facts.map((fact, i) => (
            <View key={i} style={styles.factRow}>
              <Text style={styles.factBullet}>•</Text>
              <Text style={styles.factText}>{fact}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Notes */}
      {sneaker.notes && (
        <View style={styles.factsSection}>
          <Text style={styles.sectionLabel}>NOTES</Text>
          <Text style={{ color: '#ccc', fontSize: 14, lineHeight: 22 }}>{sneaker.notes}</Text>
        </View>
      )}

      {/* Delete */}
      <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
        <Text style={styles.deleteBtnText}>Remove from {sneaker.is_wishlist ? 'Wishlist' : 'Collection'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function DetailRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#1e1e1e', paddingBottom: 10 }}>
      <Text style={{ color: '#666', fontSize: 14 }}>{label}</Text>
      <Text style={{ color: highlight ? '#2ecc71' : '#fff', fontSize: 14, fontWeight: '700' }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  content: { padding: 20, paddingBottom: 40 },
  center: { flex: 1, backgroundColor: '#0a0a0a', alignItems: 'center', justifyContent: 'center' },
  factsSection: { marginBottom: 20 },
  sectionLabel: { color: '#555', fontSize: 11, fontWeight: '700', letterSpacing: 1.5, marginBottom: 10 },
  factRow: { flexDirection: 'row', marginBottom: 6 },
  factBullet: { color: '#4361ee', fontSize: 14, marginRight: 8 },
  factText: { color: '#bbb', fontSize: 13, lineHeight: 20, flex: 1 },
  deleteBtn: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e74c3c44',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  deleteBtnText: { color: '#e74c3c', fontSize: 14, fontWeight: '600' },
});
