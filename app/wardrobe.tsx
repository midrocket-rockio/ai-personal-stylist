import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStylistStore } from '@/stores/stylistStore';
import type { WardrobeItem } from '@/types';

const CATEGORY_ICONS: Record<string, string> = {
  tops: '👕', bottoms: '👖', dresses: '👗', shoes: '👟',
  accessories: '🧣', outerwear: '🧥', bags: '👜', jewelry: '💎',
};

export default function WardrobeScreen() {
  const wardrobe = useStylistStore((s) => s.wardrobe);
  const getOwnedItems = useStylistStore((s) => s.getOwnedItems);
  const owned = getOwnedItems();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>👗 My Wardrobe</Text>
        <Text style={styles.subtitle}>{owned.length} items owned</Text>
      </View>

      <FlatList
        data={wardrobe}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={styles.itemLeft}>
              <View style={styles.itemIcon}>
                <Text style={styles.itemIconText}>
                  {CATEGORY_ICONS[item.category] || '👕'}
                </Text>
              </View>
              <View>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>
                  {item.color} · {item.season}
                </Text>
              </View>
            </View>
            <View style={styles.itemRight}>
              <View style={styles.freqBadge}>
                <Text style={styles.freqText}>Worn {item.frequency}x</Text>
              </View>
              {item.isOwned ? (
                <View style={styles.ownedBadge}>
                  <Text style={styles.ownedText}>✓ Owned</Text>
                </View>
              ) : (
                <View style={styles.wantBadge}>
                  <Text style={styles.wantText}>Want</Text>
                </View>
              )}
            </View>
          </View>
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
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  itemIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemIconText: {
    fontSize: 22,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  itemMeta: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  itemRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  freqBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  freqText: {
    fontSize: 11,
    color: '#666',
  },
  ownedBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ownedText: {
    fontSize: 11,
    color: '#4CAF50',
    fontWeight: '600',
  },
  wantBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  wantText: {
    fontSize: 11,
    color: '#FF9800',
    fontWeight: '600',
  },
});
