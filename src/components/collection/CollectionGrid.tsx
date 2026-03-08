import React, { useCallback, useEffect } from 'react';
import { View, Dimensions, RefreshControl } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Sneaker } from '../../types';
import { SneakerCard } from '../cards/SneakerCard';
import { EmptyState } from '../ui/EmptyState';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_HEIGHT = 240;

interface Props {
  sneakers: Sneaker[];
  loading: boolean;
  onRefresh: () => void;
  emptyIcon?: string;
  emptyTitle?: string;
  emptySubtitle?: string;
}

function AnimatedCard({ sneaker, index, onPress }: { sneaker: Sneaker; index: number; onPress: () => void }) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(24);

  useEffect(() => {
    const delay = (index % 10) * 50;
    opacity.value = withDelay(delay, withTiming(1, { duration: 350, easing: Easing.out(Easing.cubic) }));
    translateY.value = withDelay(delay, withTiming(0, { duration: 350, easing: Easing.out(Easing.cubic) }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
    flex: 1,
    height: CARD_HEIGHT,
  }));

  return (
    <Animated.View style={style}>
      <SneakerCard sneaker={sneaker} onPress={onPress} />
    </Animated.View>
  );
}

export function CollectionGrid({ sneakers, loading, onRefresh, emptyIcon = '👟', emptyTitle = 'No sneakers yet', emptySubtitle = 'Add your first sneaker using the Dex tab.' }: Props) {
  const router = useRouter();

  const renderItem = useCallback(({ item, index }: { item: Sneaker; index: number }) => (
    <View style={{ flex: 1, padding: 6 }}>
      <AnimatedCard
        sneaker={item}
        index={index}
        onPress={() => router.push(`/sneaker/${item.id}`)}
      />
    </View>
  ), [router]);

  if (!loading && sneakers.length === 0) {
    return <EmptyState icon={emptyIcon} title={emptyTitle} subtitle={emptySubtitle} />;
  }

  return (
    <FlashList
      data={sneakers}
      renderItem={renderItem}
      numColumns={2}
      keyExtractor={item => item.id}
      contentContainerStyle={{ padding: 10 }}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={onRefresh}
          tintColor="#4361ee"
          colors={['#4361ee']}
        />
      }
    />
  );
}
