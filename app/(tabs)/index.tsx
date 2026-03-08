import React, { useState } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { useCollection } from '../../src/hooks/useCollection';
import { CollectionGrid } from '../../src/components/collection/CollectionGrid';
import { WorthBadge } from '../../src/components/collection/WorthBadge';
import { FilterBar, Filter } from '../../src/components/collection/FilterBar';
import { Sneaker, Rarity } from '../../src/types';

export default function CollectionScreen() {
  const { sneakers, loading, refetch, getStats } = useCollection();
  const [filter, setFilter] = useState<Filter>('ALL');

  const stats = getStats();

  const filtered: Sneaker[] = filter === 'ALL'
    ? sneakers
    : sneakers.filter(s => s.rarity === (filter as Rarity));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
      {/* Header */}
      <View style={{ paddingHorizontal: 20, paddingTop: 12 }}>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: '900', letterSpacing: -0.5 }}>
          My Collection
        </Text>
      </View>

      {/* Worth badge */}
      <WorthBadge totalValue={stats.total_value} count={stats.count} />

      {/* Rarity stats row */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 16, paddingHorizontal: 20 }}>
        <StatChip label="👑 Legendary" count={stats.legendary_count} color="#BF953F" />
        <StatChip label="🏺 Vintage" count={stats.vintage_count} color="#8B6914" />
        <StatChip label="✦ Common" count={stats.common_count} color="#4361ee" />
      </View>

      {/* Filter */}
      <FilterBar active={filter} onChange={setFilter} />

      {/* Grid */}
      <View style={{ flex: 1 }}>
        <CollectionGrid
          sneakers={filtered}
          loading={loading}
          onRefresh={refetch}
          emptyIcon="👟"
          emptyTitle="No sneakers here"
          emptySubtitle={filter === 'ALL'
            ? 'Use the Dex tab to scan or search for sneakers to add.'
            : `No ${filter.toLowerCase()} sneakers in your collection.`
          }
        />
      </View>
    </SafeAreaView>
  );
}

function StatChip({ label, count, color }: { label: string; count: number; color: string }) {
  return (
    <View style={{
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 6,
      backgroundColor: color + '11',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: color + '44',
    }}>
      <Text style={{ color, fontSize: 11, fontWeight: '700' }}>{label}</Text>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}>{count}</Text>
    </View>
  );
}
