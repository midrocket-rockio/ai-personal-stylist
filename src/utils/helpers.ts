import { Outfit } from '../types';

export function generateId(): string {
  return `outfit_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export function generateAIOutfit(weather: string, occasion: string): Outfit {
  const outfits: Record<string, Outfit[]> = {
    sunny: [
      { name: 'Light Cotton Tee + Shorts', category: 'casual', color: 'white', season: 'summer', occasion: 'casual', emoji: '👕' },
      { name: 'Linen Shirt + Sandals', category: 'smart-casual', color: 'beige', season: 'summer', occasion: 'casual', emoji: '👔' },
    ],
    rainy: [
      { name: 'Waterproof Jacket + Jeans', category: 'outerwear', color: 'navy', season: 'fall', occasion: 'casual', emoji: '🧥' },
      { name: 'Raincoat + Boots', category: 'outerwear', color: 'black', season: 'fall', occasion: 'casual', emoji: '👢' },
    ],
    cold: [
      { name: 'Wool Sweater + Scarf', category: 'winter', color: 'grey', season: 'winter', occasion: 'casual', emoji: '🧣' },
      { name: 'Puffer Jacket + Beanie', category: 'winter', color: 'black', season: 'winter', occasion: 'casual', emoji: '🧢' },
    ],
    cloudy: [
      { name: 'Denim Jacket + T-shirt', category: 'smart-casual', color: 'blue', season: 'spring', occasion: 'casual', emoji: '👕' },
      { name: 'Cardigan + Chinos', category: 'smart-casual', color: 'brown', season: 'spring', occasion: 'work', emoji: '👖' },
    ],
    hot: [
      { name: 'Tank Top + Shorts', category: 'casual', color: 'white', season: 'summer', occasion: 'casual', emoji: '👕' },
      { name: 'Linen Set', category: 'smart-casual', color: 'white', season: 'summer', occasion: 'casual', emoji: '👔' },
    ],
  };

  const options = outfits[weather] || outfits.sunny;
  return options[Math.floor(Math.random() * options.length)];
}

export function formatNumber(num: number): string {
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
