import { create } from 'zustand';
import type { Outfit, WardrobeItem, StyleProfile, AIRecommendation } from '@/types';

interface StylistStore {
  outfits: Outfit[];
  wardrobe: WardrobeItem[];
  styleProfile: StyleProfile | null;
  recommendations: AIRecommendation[];
  dailyLog: string[];
  addOutfit: (outfit: Outfit) => void;
  toggleFavorite: (id: string) => void;
  removeOutfit: (id: string) => void;
  addWardrobeItem: (item: WardrobeItem) => void;
  removeWardrobeItem: (id: string) => void;
  updateStyleProfile: (profile: StyleProfile) => void;
  getOutfitsByOccasion: (occasion: string) => Outfit[];
  getOutfitsBySeason: (season: string) => Outfit[];
  getOwnedItems: () => WardrobeItem[];
  generateAIOutfit: (occasion: string, weather?: string) => Outfit;
  getRecommendations: () => AIRecommendation[];
  getTodayOutfit: () => Outfit | null;
  logTodayOutfit: (outfitId: string) => void;
}

const MOCK_WARDROBE: WardrobeItem[] = [
  { id: 'w1', name: 'White Cotton T-Shirt', type: 'top', category: 'tops', color: 'White', colors: ['White', 'Cream'], season: 'all-season', isOwned: true, tags: ['casual', 'basics'], frequency: 45 },
  { id: 'w2', name: 'Blue Jeans', type: 'bottom', category: 'bottoms', color: 'Blue', colors: ['Blue', 'Denim'], season: 'all-season', isOwned: true, tags: ['casual', 'classic'], frequency: 60 },
  { id: 'w3', name: 'Black Blazer', type: 'outerwear', category: 'outerwear', color: 'Black', colors: ['Black'], season: 'all-season', isOwned: true, tags: ['formal', 'work'], frequency: 20 },
  { id: 'w4', name: 'Navy Sneakers', type: 'shoes', category: 'shoes', color: 'Navy', colors: ['Navy', 'Blue'], season: 'all-season', isOwned: true, tags: ['casual', 'sport'], frequency: 50 },
  { id: 'w5', name: 'Beige Linen Shirt', type: 'top', category: 'tops', color: 'Beige', colors: ['Beige', 'Tan'], season: 'summer', isOwned: true, tags: ['casual', 'summer'], frequency: 15 },
  { id: 'w6', name: 'Gray Hoodie', type: 'outerwear', category: 'outerwear', color: 'Gray', colors: ['Gray'], season: 'fall', isOwned: true, tags: ['casual', 'comfort'], frequency: 35 },
  { id: 'w7', name: 'Black Dress', type: 'dresses', category: 'dresses', color: 'Black', colors: ['Black'], season: 'all-season', isOwned: true, tags: ['formal', 'party'], frequency: 10 },
  { id: 'w8', name: 'White Canvas Shoes', type: 'shoes', category: 'shoes', color: 'White', colors: ['White'], season: 'spring', isOwned: true, tags: ['casual', 'minimal'], frequency: 25 },
];

const MOCK_OUTFITS: Outfit[] = [
  {
    id: 'o1',
    name: 'Casual Weekend Look',
    occasion: 'casual',
    season: 'all-season',
    weatherType: 'sunny',
    items: [
      { id: 'i1', type: 'top', name: 'White T-Shirt', color: 'White', category: 'tops', isOwned: true },
      { id: 'i2', type: 'bottom', name: 'Blue Jeans', color: 'Blue', category: 'bottoms', isOwned: true },
      { id: 'i3', type: 'shoes', name: 'White Canvas Shoes', color: 'White', category: 'shoes', isOwned: true },
    ],
    aiGenerated: true,
    aiConfidence: 0.92,
    createdAt: '2026-06-15T08:00:00Z',
    isFavorite: true,
    tags: ['casual', 'weekend', 'minimal'],
    weatherTemp: 24,
    weatherCondition: 'sunny',
  },
  {
    id: 'o2',
    name: 'Business Meeting Outfit',
    occasion: 'work',
    season: 'all-season',
    weatherType: 'cloudy',
    items: [
      { id: 'i4', type: 'top', name: 'White T-Shirt', color: 'White', category: 'tops', isOwned: true },
      { id: 'i5', type: 'outerwear', name: 'Black Blazer', color: 'Black', category: 'outerwear', isOwned: true },
      { id: 'i6', type: 'bottom', name: 'Blue Jeans', color: 'Blue', category: 'bottoms', isOwned: true },
      { id: 'i7', type: 'shoes', name: 'Navy Sneakers', color: 'Navy', category: 'shoes', isOwned: true },
    ],
    aiGenerated: true,
    aiConfidence: 0.88,
    createdAt: '2026-06-15T07:00:00Z',
    isFavorite: false,
    tags: ['business-casual', 'work', 'professional'],
    weatherTemp: 18,
    weatherCondition: 'cloudy',
  },
  {
    id: 'o3',
    name: 'Summer Date Night',
    occasion: 'date',
    season: 'summer',
    weatherType: 'hot',
    items: [
      { id: 'i8', type: 'top', name: 'Beige Linen Shirt', color: 'Beige', category: 'tops', isOwned: true },
      { id: 'i9', type: 'bottom', name: 'Blue Jeans', color: 'Blue', category: 'bottoms', isOwned: true },
      { id: 'i10', type: 'shoes', name: 'White Canvas Shoes', color: 'White', category: 'shoes', isOwned: true },
    ],
    aiGenerated: true,
    aiConfidence: 0.95,
    createdAt: '2026-06-14T19:00:00Z',
    isFavorite: true,
    tags: ['date', 'summer', 'romantic'],
    weatherTemp: 28,
    weatherCondition: 'sunny',
  },
];

export const useStylistStore = create<StylistStore>((set, get) => ({
  outfits: MOCK_OUTFITS,
  wardrobe: MOCK_WARDROBE,
  styleProfile: null,
  recommendations: [],
  dailyLog: [],

  addOutfit: (outfit) => set((state) => ({ outfits: [outfit, ...state.outfits] })),
  toggleFavorite: (id) =>
    set((state) => ({
      outfits: state.outfits.map((o) => (o.id === id ? { ...o, isFavorite: !o.isFavorite } : o)),
    })),
  removeOutfit: (id) => set((state) => ({ outfits: state.outfits.filter((o) => o.id !== id) })),
  addWardrobeItem: (item) => set((state) => ({ wardrobe: [item, ...state.wardrobe] })),
  removeWardrobeItem: (id) => set((state) => ({ wardrobe: state.wardrobe.filter((w) => w.id !== id) })),
  updateStyleProfile: (profile) => set({ styleProfile: profile }),

  getOutfitsByOccasion: (occasion) => {
    const { outfits } = get();
    return outfits.filter((o) => o.occasion === occasion);
  },

  getOutfitsBySeason: (season) => {
    const { outfits } = get();
    return outfits.filter((o) => o.season === season || o.season === 'all-season');
  },

  getOwnedItems: () => {
    const { wardrobe } = get();
    return wardrobe.filter((w) => w.isOwned);
  },

  generateAIOutfit: (occasion, weather) => {
    const { wardrobe } = get();
    const owned = wardrobe.filter((w) => w.isOwned);
    const items: typeof owned = [];

    // Simple AI logic: pick one of each needed type
    const neededTypes: string[] = ['top', 'bottom', 'shoes'];
    for (const t of neededTypes) {
      const matches = owned.filter((w) => w.type === t);
      if (matches.length > 0) {
        items.push(matches[Math.floor(Math.random() * matches.length)]);
      }
    }

    const newOutfit: Outfit = {
      id: `ai-${Date.now()}`,
      name: `AI ${occasion.charAt(0).toUpperCase() + occasion.slice(1)} Outfit`,
      occasion: occasion as any,
      season: 'all-season',
      weatherType: weather as any || 'mild',
      items: items.map((w, i) => ({
        id: `ai-item-${i}`,
        type: w.type,
        name: w.name,
        color: w.color,
        category: w.category,
        isOwned: true,
      })),
      aiGenerated: true,
      aiConfidence: 0.85 + Math.random() * 0.14,
      createdAt: new Date().toISOString(),
      isFavorite: false,
      tags: [occasion, 'ai-generated'],
    };

    set((state) => ({ outfits: [newOutfit, ...state.outfits] }));
    return newOutfit;
  },

  getRecommendations: () => {
    const { outfits } = get();
    return outfits.filter((o) => o.aiGenerated).map((o) => ({
      id: o.id,
      outfit: o,
      reason: `AI recommended for ${o.occasion} occasion`,
      confidence: o.aiConfidence,
      factors: ['wardrobe-available', `weather-${o.weatherType}`, `occasion-${o.occasion}`],
      createdAt: o.createdAt,
    }));
  },

  getTodayOutfit: () => {
    const { outfits } = get();
    return outfits.find((o) => o.createdAt.startsWith(new Date().toISOString().split('T')[0])) || null;
  },

  logTodayOutfit: (outfitId) => {
    set((state) => ({ dailyLog: [outfitId, ...state.dailyLog] }));
  },
}));
