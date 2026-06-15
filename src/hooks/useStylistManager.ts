import { useState, useCallback } from 'react';
import { useStylistStore } from '../stores/stylistStore';
import { Outfit } from '../types';

export function useStylistManager() {
  const outfits = useStylistStore((s) => s.outfits);
  const addOutfit = useStylistStore((s) => s.addOutfit);
  const removeOutfit = useStylistStore((s) => s.removeOutfit);
  const generateSuggestion = useStylistStore((s) => s.generateSuggestion);

  const addWardrobeItem = useCallback(
    (name: string, category: string, color: string, season: string, occasion: string) => {
      const emojis: Record<string, string> = {
        shirt: '👕', pants: '👖', dress: '👗', jacket: '🧥', shoes: '👟',
        hat: '🧢', accessories: '💍', skirt: '🩱', shorts: '🩳',
      };
      addOutfit({
        name,
        category,
        color,
        season,
        occasion,
        emoji: emojis[category.toLowerCase()] || '👔',
      });
    },
    [addOutfit],
  );

  const getRandomOutfit = useCallback((): Outfit | undefined => {
    if (outfits.length === 0) return undefined;
    const shuffled = [...outfits].sort(() => Math.random() - 0.5);
    return shuffled[0];
  }, [outfits]);

  return {
    addWardrobeItem,
    removeOutfit,
    generateSuggestion,
    getRandomOutfit,
  };
}
