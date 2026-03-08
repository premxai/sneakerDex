export type Rarity = 'LEGENDARY' | 'VINTAGE' | 'COMMON';
export type Condition = 'DS' | 'VNDS' | 'Used';

export interface Sneaker {
  id: string;
  user_id: string;
  name: string;
  brand: string;
  colorway: string | null;
  year: number | null;
  retail_price: number | null;
  current_value: number | null;
  condition: Condition;
  rarity: Rarity;
  image_url: string | null;
  notes: string | null;
  is_wishlist: boolean;
  key_facts: string[] | null;
  sneakerdb_id: string | null;
  collab_keywords: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface SneakerInsert {
  name: string;
  brand: string;
  colorway?: string;
  year?: number;
  retail_price?: number;
  current_value?: number;
  condition?: Condition;
  rarity: Rarity;
  image_url?: string;
  notes?: string;
  is_wishlist?: boolean;
  key_facts?: string[];
  sneakerdb_id?: string;
  collab_keywords?: string[];
}

export interface IdentifiedSneaker {
  name: string;
  brand: string;
  colorway: string;
  year: number;
  retail_price: number;
  current_market_value: number;
  condition_estimate: Condition;
  confidence: number;
  collab_keywords: string[];
  key_facts: string[];
  rarity_suggestion: Rarity;
  image_url?: string;
  sneakerdb_id?: string;
}

export interface CollectionStats {
  total_value: number;
  count: number;
  legendary_count: number;
  vintage_count: number;
  common_count: number;
}
