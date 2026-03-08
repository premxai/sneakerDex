import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { useIdentify } from '../../src/hooks/useIdentify';
import { useCollection } from '../../src/hooks/useCollection';
import { useWishlist } from '../../src/hooks/useWishlist';
import { CameraCapture } from '../../src/components/dex/CameraCapture';
import { SearchBar } from '../../src/components/dex/SearchBar';
import { CardPreview } from '../../src/components/cards/CardPreview';

type Mode = 'home' | 'camera' | 'search';

export default function DexScreen() {
  const [mode, setMode] = useState<Mode>('home');
  const { loading, result, error, identifyFromPhoto, searchByName, reset } = useIdentify();
  const { addSneaker } = useCollection();
  const { addToWishlist } = useWishlist();

  const handleCapture = async (base64: string) => {
    await identifyFromPhoto(base64);
  };

  const handleAddToCollection = async () => {
    if (!result) return;
    const { error } = await addSneaker({
      name: result.name,
      brand: result.brand,
      colorway: result.colorway,
      year: result.year,
      retail_price: result.retail_price,
      current_value: result.current_market_value,
      condition: result.condition_estimate,
      rarity: result.rarity_suggestion,
      image_url: result.image_url,
      key_facts: result.key_facts,
      sneakerdb_id: result.sneakerdb_id,
      collab_keywords: result.collab_keywords,
    });
    if (error) {
      Alert.alert('Error', error);
    } else {
      Alert.alert('Added!', `${result.name} added to your collection.`);
      reset();
      setMode('home');
    }
  };

  const handleAddToWishlist = async () => {
    if (!result) return;
    const { error } = await addToWishlist({
      name: result.name,
      brand: result.brand,
      colorway: result.colorway,
      year: result.year,
      retail_price: result.retail_price,
      current_value: result.current_market_value,
      condition: result.condition_estimate,
      rarity: result.rarity_suggestion,
      image_url: result.image_url,
      key_facts: result.key_facts,
      sneakerdb_id: result.sneakerdb_id,
      collab_keywords: result.collab_keywords,
    });
    if (error) {
      Alert.alert('Error', error);
    } else {
      Alert.alert('Added to Wishlist!', `${result.name} saved to your wishlist.`);
      reset();
      setMode('home');
    }
  };

  // Show result preview
  if (result) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
        <CardPreview
          result={result}
          onAddToCollection={handleAddToCollection}
          onAddToWishlist={handleAddToWishlist}
          onDismiss={() => { reset(); setMode('home'); }}
        />
      </SafeAreaView>
    );
  }

  // Show loading state
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#4361ee" />
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 20 }}>
          Identifying sneaker...
        </Text>
        <Text style={{ color: '#555', fontSize: 14, marginTop: 8 }}>
          Analyzing with AI
        </Text>
      </SafeAreaView>
    );
  }

  // Camera mode
  if (mode === 'camera') {
    return (
      <View style={{ flex: 1, backgroundColor: '#000' }}>
        <SafeAreaView style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
          <TouchableOpacity
            onPress={() => setMode('home')}
            style={{ padding: 16 }}
          >
            <Text style={{ color: '#fff', fontSize: 16 }}>✕ Cancel</Text>
          </TouchableOpacity>
        </SafeAreaView>
        <CameraCapture onCapture={handleCapture} loading={loading} />
      </View>
    );
  }

  // Search mode
  if (mode === 'search') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 16, paddingTop: 8 }}>
          <TouchableOpacity onPress={() => { reset(); setMode('home'); }} style={{ marginRight: 12 }}>
            <Text style={{ color: '#4361ee', fontSize: 16 }}>← Back</Text>
          </TouchableOpacity>
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>Search Sneakers</Text>
        </View>
        <SearchBar onSearch={searchByName} loading={loading} />
        {error && (
          <View style={{ padding: 20 }}>
            <Text style={{ color: '#e74c3c', textAlign: 'center', fontSize: 15 }}>{error}</Text>
          </View>
        )}
        {!error && (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 }}>
            <Text style={{ fontSize: 48, marginBottom: 16 }}>🔍</Text>
            <Text style={{ color: '#888', fontSize: 15, textAlign: 'center' }}>
              Search for any sneaker by name to get its card and details
            </Text>
          </View>
        )}
      </SafeAreaView>
    );
  }

  // Home / landing
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ padding: 24, paddingTop: 16 }}>
          <Text style={{ color: '#fff', fontSize: 28, fontWeight: '900', letterSpacing: -0.5 }}>
            Sneaker Dex
          </Text>
          <Text style={{ color: '#555', fontSize: 15, marginTop: 4 }}>
            Identify any sneaker instantly
          </Text>
        </View>

        <View style={{ flex: 1, padding: 24, gap: 16 }}>
          {/* Scan Button */}
          <TouchableOpacity
            onPress={() => setMode('camera')}
            style={{
              backgroundColor: '#141414',
              borderWidth: 2,
              borderColor: '#4361ee',
              borderRadius: 20,
              padding: 28,
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Text style={{ fontSize: 56 }}>📸</Text>
            <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>Scan a Sneaker</Text>
            <Text style={{ color: '#555', fontSize: 14, textAlign: 'center' }}>
              Point your camera at any sneaker and our AI will identify it
            </Text>
          </TouchableOpacity>

          {/* Search Button */}
          <TouchableOpacity
            onPress={() => setMode('search')}
            style={{
              backgroundColor: '#141414',
              borderWidth: 1,
              borderColor: '#333',
              borderRadius: 20,
              padding: 28,
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Text style={{ fontSize: 48 }}>🔍</Text>
            <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>Search by Name</Text>
            <Text style={{ color: '#555', fontSize: 14, textAlign: 'center' }}>
              Know the name? Search our database for instant details and pricing
            </Text>
          </TouchableOpacity>

          {/* Rarity guide */}
          <View style={{ marginTop: 8 }}>
            <Text style={{ color: '#555', fontSize: 12, fontWeight: '700', letterSpacing: 1.5, marginBottom: 12 }}>
              RARITY GUIDE
            </Text>
            <View style={{ gap: 8 }}>
              <RarityGuideRow emoji="👑" title="LEGENDARY" desc="Collabs, $500+ market value, limited editions" color="#BF953F" />
              <RarityGuideRow emoji="🏺" title="VINTAGE" desc="Pre-2000 releases, OG colorways, retro classics" color="#8B6914" />
              <RarityGuideRow emoji="✦" title="COMMON" desc="General releases, current season drops" color="#4361ee" />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function RarityGuideRow({ emoji, title, desc, color }: { emoji: string; title: string; desc: string; color: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, backgroundColor: '#111', borderRadius: 12 }}>
      <Text style={{ fontSize: 24 }}>{emoji}</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ color, fontSize: 12, fontWeight: '800', letterSpacing: 1 }}>{title}</Text>
        <Text style={{ color: '#666', fontSize: 12, marginTop: 2 }}>{desc}</Text>
      </View>
    </View>
  );
}
