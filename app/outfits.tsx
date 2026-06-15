import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStylistStore } from '@/stores/stylistStore';
import OutfitCard from '@/components/OutfitCard';
import type { Outfit } from '@/types';

export default function OutfitsScreen() {
  const outfits = useStylistStore((s) => s.outfits);
  const toggleFavorite = useStylistStore((s) => s.toggleFavorite);

  const handleOutfitPress = (outfit: Outfit) => {
    toggleFavorite(outfit.id);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>📋 All Outfits</Text>
        <Text style={styles.subtitle}>{outfits.length} outfits in your collection</Text>
      </View>

      <FlatList
        data={outfits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OutfitCard outfit={item} onPress={handleOutfitPress} />
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 20,
  },
});
