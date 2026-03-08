import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { Sneaker, SneakerInsert, CollectionStats } from '../types';

export function useCollection() {
  const [sneakers, setSneakers] = useState<Sneaker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('sneakers')
      .select('*')
      .eq('is_wishlist', false)
      .order('created_at', { ascending: false });

    if (error) setError(error.message);
    else setSneakers(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const addSneaker = async (sneaker: SneakerInsert) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: 'Not authenticated' };

    const { error } = await supabase.from('sneakers').insert({
      ...sneaker,
      user_id: user.id,
      is_wishlist: false,
    });
    if (!error) {
      await fetch();
      await refreshSnapshot(user.id);
    }
    return { error: error?.message };
  };

  const deleteSneaker = async (id: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase.from('sneakers').delete().eq('id', id);
    if (!error) {
      await fetch();
      if (user) await refreshSnapshot(user.id);
    }
    return { error: error?.message };
  };

  const getStats = (): CollectionStats => ({
    total_value: sneakers.reduce((sum, s) => sum + (s.current_value ?? 0), 0),
    count: sneakers.length,
    legendary_count: sneakers.filter(s => s.rarity === 'LEGENDARY').length,
    vintage_count: sneakers.filter(s => s.rarity === 'VINTAGE').length,
    common_count: sneakers.filter(s => s.rarity === 'COMMON').length,
  });

  return { sneakers, loading, error, refetch: fetch, addSneaker, deleteSneaker, getStats };
}

async function refreshSnapshot(userId: string) {
  await supabase.rpc('refresh_collection_snapshot', { p_user_id: userId });
}
