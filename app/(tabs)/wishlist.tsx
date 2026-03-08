import React from 'react';
import { View, Text, SafeAreaView, Alert } from 'react-native';
import { useWishlist } from '../../src/hooks/useWishlist';
import { FlashList } from '@shopify/flash-list';
import { SneakerCard } from '../../src/components/cards/SneakerCard';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';

export default function WishlistScreen() {
  const { wishlist, loading, refetch, markAsOwned, removeFromWishlist } = useWishlist();
  const router = useRouter();

  const handleLongPress = (id: string, name: string) => {
    Alert.alert(name, 'What would you like to do?', [
      {
        text: '✅ Mark as Owned',
        onPress: async () => {
          const { error } = await markAsOwned(id);
          if (!error) Alert.alert('Moved to Collection!', `${name} is now in your collection.`);
        },
      },
      {
        text: '🗑 Remove from Wishlist',
        style: 'destructive',
        onPress: () => removeFromWishlist(id),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  if (!loading && wishlist.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
        <View style={{ padding: 20, paddingTop: 12 }}>
          <Text style={{ color: '#fff', fontSize: 28, fontWeight: '900', letterSpacing: -0.5 }}>Wishlist</Text>
        </View>
        <EmptyState
          icon="⭐"
          title="Nothing on your wishlist"
          subtitle="Find sneakers you want using the Dex tab and add them to your wishlist."
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
      <View style={{ padding: 20, paddingTop: 12, paddingBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: '900', letterSpacing: -0.5 }}>Wishlist</Text>
        <Text style={{ color: '#555', fontSize: 13 }}>{wishlist.length} items</Text>
      </View>
      <Text style={{ color: '#555', fontSize: 12, paddingHorizontal: 20, marginBottom: 12 }}>
        Long-press a card to mark as owned or remove
      </Text>

      <FlashList
        data={wishlist}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ flex: 1, padding: 6, height: 240 }}>
            <SneakerCard
              sneaker={item}
              onPress={() => router.push(`/sneaker/${item.id}`)}
              style={{ flex: 1 }}
            />
            <TouchableOpacity
              onPress={() => handleLongPress(item.id, item.name)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                backgroundColor: '#00000088',
                borderRadius: 12,
                padding: 6,
              }}
            >
              <Text style={{ fontSize: 14 }}>⋯</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ padding: 10 }}
        refreshing={loading}
        onRefresh={refetch}
      />
    </SafeAreaView>
  );
}
