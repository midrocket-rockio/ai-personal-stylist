import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Outfit } from '@/types';

interface OutfitCardProps {
  outfit: Outfit;
  onPress: (outfit: Outfit) => void;
}

const OCCASION_ICONS: Record<string, string> = {
  casual: '☀️', work: '💼', formal: '👔', date: '💕',
  sport: '🏃', party: '🎉', travel: '✈️', beach: '🏖️', business: '📊',
};

export default function OutfitCard({ outfit, onPress }: OutfitCardProps) {
  const occasionIcon = OCCASION_ICONS[outfit.occasion] || '👕';

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(outfit)} activeOpacity={0.7}>
      <View style={styles.topRow}>
        <Text style={styles.occasionIcon}>{occasionIcon}</Text>
        <View style={styles.info}>
          <Text style={styles.title}>{outfit.name}</Text>
          <Text style={styles.meta}>
            {outfit.occasion} · {outfit.season}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.favBtn, !outfit.isFavorite && styles.favBtnInactive]}
          onPress={(e) => { e.stopPropagation(); onPress(outfit); }}
        >
          <Text style={styles.favText}>{outfit.isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.itemsRow}>
        {outfit.items.map((item, i) => (
          <View key={i} style={styles.itemBadge}>
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        ))}
      </View>

      <View style={styles.aiBadge}>
        <Text style={styles.aiText}>🤖 AI Generated</Text>
        <Text style={styles.confidence}>{Math.round(outfit.aiConfidence * 100)}% match</Text>
      </View>

      {outfit.weatherTemp && (
        <Text style={styles.weatherText}>
          🌡️ {outfit.weatherTemp}°C · {outfit.weatherCondition}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  occasionIcon: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  meta: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  favBtn: {
    padding: 4,
  },
  favBtnInactive: {
    opacity: 0.5,
  },
  favText: {
    fontSize: 20,
  },
  itemsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  itemBadge: {
    backgroundColor: '#F3E5F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  itemText: {
    fontSize: 11,
    color: '#7B1FA2',
    fontWeight: '500',
  },
  aiBadge: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  aiText: {
    fontSize: 12,
    color: '#9C27B0',
    fontWeight: '600',
  },
  confidence: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '700',
  },
  weatherText: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
});
