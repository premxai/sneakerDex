import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { Sneaker, SneakerInsert } from '../types';

export function useWishlist() {
  const [wishlist, setWishlist] = useState<Sneaker[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('sneakers')
      .select('*')
      .eq('is_wishlist', true)
      .order('created_at', { ascending: false });
    setWishlist(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const addToWishlist = async (sneaker: SneakerInsert) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: 'Not authenticated' };

    const { error } = await supabase.from('sneakers').insert({
      ...sneaker,
      user_id: user.id,
      is_wishlist: true,
    });
    if (!error) await fetch();
    return { error: error?.message };
  };

  const markAsOwned = async (id: string) => {
    const { error } = await supabase
      .from('sneakers')
      .update({ is_wishlist: false })
      .eq('id', id);
    if (!error) await fetch();
    return { error: error?.message };
  };

  const removeFromWishlist = async (id: string) => {
    const { error } = await supabase.from('sneakers').delete().eq('id', id);
    if (!error) await fetch();
    return { error: error?.message };
  };

  return { wishlist, loading, refetch: fetch, addToWishlist, markAsOwned, removeFromWishlist };
}
