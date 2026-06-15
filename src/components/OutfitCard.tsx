import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Outfit } from '../types';

interface OutfitCardProps {
  outfit: Outfit;
  onPress?: () => void;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({ outfit, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imagePlaceholder}>
        <Text style={styles.emoji}>{outfit.emoji || '👔'}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{outfit.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {outfit.description || 'No description'}
        </Text>
        <View style={styles.tags}>
          {outfit.season && (
            <View style={[styles.tag, styles.tagSeason]}>
              <Text style={styles.tagText}>{outfit.season}</Text>
            </View>
          )}
          {outfit.occasion && (
            <View style={[styles.tag, styles.tagOccasion]}>
              <Text style={styles.tagText}>{outfit.occasion}</Text>
            </View>
          )}
          {outfit.color && (
            <View style={[styles.tag, styles.tagColor]}>
              <Text style={styles.tagText}>{outfit.color}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e1e2e',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  imagePlaceholder: {
    height: 120,
    backgroundColor: '#2a2a3e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
  },
  content: {
    padding: 12,
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    color: '#888',
    fontSize: 13,
    marginBottom: 8,
  },
  tags: {
    flexDirection: 'row',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  tagSeason: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
  },
  tagOccasion: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
  },
  tagColor: {
    backgroundColor: 'rgba(236, 72, 153, 0.2)',
  },
  tagText: {
    color: '#ccc',
    fontSize: 11,
  },
});
