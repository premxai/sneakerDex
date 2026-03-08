export interface SneakerDBResult {
  id: string;
  name: string;
  brand: string;
  colorway: string;
  releaseDate: string;
  retailPrice: number;
  estimatedMarketValue: number;
  image: { original: string; small: string; thumbnail: string };
  links: { stockX?: string; goat?: string };
}

const BASE_URL = 'https://api.thesneakerdatabase.com/v1';

export async function searchSneakers(query: string): Promise<SneakerDBResult[]> {
  try {
    const url = `${BASE_URL}/sneakers?limit=10&name=${encodeURIComponent(query)}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    return data.results ?? [];
  } catch {
    return [];
  }
}

export async function getSneakerById(id: string): Promise<SneakerDBResult | null> {
  try {
    const res = await fetch(`${BASE_URL}/sneakers/${id}`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
