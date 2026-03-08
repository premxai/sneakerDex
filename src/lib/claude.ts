import { supabase } from './supabase';
import { IdentifiedSneaker } from '../types';

export async function identifySneakerFromImage(base64Image: string): Promise<IdentifiedSneaker> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Not authenticated');

  const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';

  const response = await fetch(`${supabaseUrl}/functions/v1/identify-sneaker`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.access_token}`,
    },
    body: JSON.stringify({ image: base64Image }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Identification failed: ${error}`);
  }

  const result = await response.json();
  if (result.error) throw new Error('Could not identify sneaker');

  return result as IdentifiedSneaker;
}
