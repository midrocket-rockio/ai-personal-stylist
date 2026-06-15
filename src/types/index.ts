// Types for AI Personal Stylist App

export interface Outfit {
  id: string;
  name: string;
  occasion: Occasion;
  season: Season;
  weatherType: WeatherType;
  items: OutfitItem[];
  imageUrl?: string;
  aiGenerated: boolean;
  aiConfidence: number;
  createdAt: string;
  isFavorite: boolean;
  tags: string[];
  weatherTemp?: number;
  weatherCondition?: string;
}

export interface OutfitItem {
  id: string;
  type: ClothingType;
  name: string;
  color: string;
  category: FashionCategory;
  brand?: string;
  isOwned: boolean;
  imageUrl?: string;
}

export type Occasion = 'casual' | 'work' | 'formal' | 'date' | 'sport' | 'party' | 'travel' | 'beach' | 'business';
export type Season = 'spring' | 'summer' | 'fall' | 'winter' | 'all-season';
export type WeatherType = 'sunny' | 'rainy' | 'cloudy' | 'snowy' | 'windy' | 'hot' | 'cold' | 'mild';
export type ClothingType = 'top' | 'bottom' | 'shoes' | 'accessories' | 'outerwear' | 'underwear' | 'socks';
export type FashionCategory = 'tops' | 'bottoms' | 'dresses' | 'shoes' | 'accessories' | 'outerwear' | 'bags' | 'jewelry';

export interface WardrobeItem {
  id: string;
  name: string;
  type: ClothingType;
  category: FashionCategory;
  color: string;
  colors: string[];
  season: Season;
  brand?: string;
  price?: number;
  purchaseDate?: string;
  imageUrl?: string;
  isOwned: boolean;
  tags: string[];
  frequency: number; // how often worn
}

export interface StyleProfile {
  name: string;
  bodyType?: string;
  skinTone?: string;
  hairColor?: string;
  height?: string;
  stylePreferences: StylePreference[];
  favoriteBrands: string[];
  colorPalette: string[];
  budgetRange?: string;
  size?: string;
  lifestyle: string[]; // work, gym, home, etc.
  createdAt: string;
  updatedAt: string;
}

export interface StylePreference {
  category: FashionCategory;
  preferredStyles: string[]; // minimal, boho, vintage, streetwear, etc.
  avoidStyles: string[];
  comfortLevel: number; // 1-5
}

export interface AIRecommendation {
  id: string;
  outfit: Outfit;
  reason: string;
  confidence: number;
  factors: string[]; // weather, occasion, wardrobe availability, etc.
  createdAt: string;
}

export interface WeatherData {
  temp: number;
  condition: WeatherType;
  humidity: number;
  windSpeed: number;
  forecast: ForecastDay[];
}

export interface ForecastDay {
  date: string;
  tempHigh: number;
  tempLow: number;
  condition: WeatherType;
  precipitation: number;
}

export interface DailyOutfitLog {
  date: string;
  outfit: Outfit;
  mood: string;
  compliments: number;
  notes?: string;
  weather: WeatherData;
}

export type TabRoute = 'home' | 'wardrobe' | 'ai' | 'outfits' | 'profile';
