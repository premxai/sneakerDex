import { useState } from 'react';
import { identifySneakerFromImage } from '../lib/claude';
import { searchSneakers } from '../lib/sneakerdb';
import { determineRarity } from '../lib/rarity';
import { IdentifiedSneaker } from '../types';

export function useIdentify() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentifiedSneaker | null>(null);
  const [error, setError] = useState<string | null>(null);

  const identifyFromPhoto = async (base64Image: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Step 1: Claude Vision identification
      const claudeResult = await identifySneakerFromImage(base64Image);

      // Step 2: Enrich with SneakerDB
      const dbResults = await searchSneakers(`${claudeResult.name} ${claudeResult.brand}`);
      const bestMatch = dbResults[0];

      const enriched: IdentifiedSneaker = {
        ...claudeResult,
        retail_price: bestMatch?.retailPrice ?? claudeResult.retail_price,
        current_market_value: bestMatch?.estimatedMarketValue ?? claudeResult.current_market_value,
        image_url: bestMatch?.image?.original ?? undefined,
        sneakerdb_id: bestMatch?.id ?? undefined,
        rarity_suggestion: determineRarity({
          currentValue: bestMatch?.estimatedMarketValue ?? claudeResult.current_market_value,
          year: claudeResult.year,
          name: claudeResult.name,
          collabKeywords: claudeResult.collab_keywords,
        }),
      };

      setResult(enriched);
    } catch (e: any) {
      setError(e.message ?? 'Failed to identify sneaker');
    } finally {
      setLoading(false);
    }
  };

  const searchByName = async (query: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const dbResults = await searchSneakers(query);
      if (!dbResults.length) {
        setError('No sneakers found. Try a different name.');
        return;
      }

      const best = dbResults[0];
      const releaseYear = best.releaseDate
        ? new Date(best.releaseDate).getFullYear()
        : new Date().getFullYear();

      const identified: IdentifiedSneaker = {
        name: best.name,
        brand: best.brand,
        colorway: best.colorway,
        year: releaseYear,
        retail_price: best.retailPrice,
        current_market_value: best.estimatedMarketValue,
        condition_estimate: 'DS',
        confidence: 1,
        collab_keywords: [],
        key_facts: [],
        image_url: best.image?.original,
        sneakerdb_id: best.id,
        rarity_suggestion: determineRarity({
          currentValue: best.estimatedMarketValue,
          year: releaseYear,
          name: best.name,
          collabKeywords: [],
        }),
      };

      setResult(identified);
    } catch (e: any) {
      setError(e.message ?? 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setLoading(false);
  };

  return { loading, result, error, identifyFromPhoto, searchByName, reset };
}
