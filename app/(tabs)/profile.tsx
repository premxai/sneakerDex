import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../../src/hooks/useAuth';
import { useCollection } from '../../src/hooks/useCollection';
import { useWishlist } from '../../src/hooks/useWishlist';
import { formatCurrency } from '../../src/utils/formatCurrency';
import { RARITY_CONFIG } from '../../src/constants/rarityConfig';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { getStats } = useCollection();
  const { wishlist } = useWishlist();
  const stats = getStats();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  const username = user?.email?.split('@')[0] ?? 'Collector';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
      <ScrollView>
        {/* Header */}
        <View style={{ alignItems: 'center', padding: 28, paddingTop: 20 }}>
          <View style={{
            width: 80, height: 80, borderRadius: 40,
            backgroundColor: '#4361ee22',
            borderWidth: 2, borderColor: '#4361ee',
            alignItems: 'center', justifyContent: 'center',
            marginBottom: 12,
          }}>
            <Text style={{ fontSize: 36 }}>👤</Text>
          </View>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800' }}>{username}</Text>
          <Text style={{ color: '#555', fontSize: 13, marginTop: 4 }}>{user?.email}</Text>
        </View>

        {/* Total Worth */}
        <View style={{ marginHorizontal: 20, marginBottom: 20, backgroundColor: '#141414', borderRadius: 16, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#2a2a2a' }}>
          <Text style={{ color: '#888', fontSize: 12, fontWeight: '700', letterSpacing: 1.5 }}>TOTAL COLLECTION WORTH</Text>
          <Text style={{ color: '#fff', fontSize: 40, fontWeight: '900', letterSpacing: -1, marginTop: 8 }}>
            {formatCurrency(stats.total_value)}
          </Text>
        </View>

        {/* Stats Grid */}
        <View style={{ marginHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ color: '#555', fontSize: 12, fontWeight: '700', letterSpacing: 1.5, marginBottom: 12 }}>COLLECTION STATS</Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <StatCard label="Total Pairs" value={stats.count.toString()} icon="👟" />
            <StatCard label="Wishlisted" value={wishlist.length.toString()} icon="⭐" />
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <StatCard label="Legendary" value={stats.legendary_count.toString()} icon="👑" color={RARITY_CONFIG.LEGENDARY.textColor} />
            <StatCard label="Vintage" value={stats.vintage_count.toString()} icon="🏺" color={RARITY_CONFIG.VINTAGE.textColor} />
            <StatCard label="Common" value={stats.common_count.toString()} icon="✦" color={RARITY_CONFIG.COMMON.textColor} />
          </View>
        </View>

        {/* About */}
        <View style={{ marginHorizontal: 20, marginBottom: 20, backgroundColor: '#141414', borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#2a2a2a' }}>
          <MenuRow label="🎯 Rarity Guide" onPress={() => {}} />
          <View style={{ height: 1, backgroundColor: '#1e1e1e' }} />
          <MenuRow label="📋 About SneakerDex" onPress={() => {}} />
        </View>

        {/* Sign Out */}
        <TouchableOpacity
          onPress={handleSignOut}
          style={{
            marginHorizontal: 20,
            marginBottom: 40,
            backgroundColor: '#e74c3c11',
            borderWidth: 1,
            borderColor: '#e74c3c44',
            borderRadius: 14,
            paddingVertical: 16,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#e74c3c', fontSize: 15, fontWeight: '700' }}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ label, value, icon, color = '#fff' }: { label: string; value: string; icon: string; color?: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#141414', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#2a2a2a' }}>
      <Text style={{ fontSize: 22 }}>{icon}</Text>
      <Text style={{ color, fontSize: 22, fontWeight: '800', marginTop: 4 }}>{value}</Text>
      <Text style={{ color: '#666', fontSize: 11, marginTop: 2, textAlign: 'center' }}>{label}</Text>
    </View>
  );
}

function MenuRow({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 }}>
      <Text style={{ color: '#ccc', fontSize: 15 }}>{label}</Text>
      <Text style={{ color: '#555', fontSize: 16 }}>›</Text>
    </TouchableOpacity>
  );
}
