import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useStylistStore } from '../stores/stylistStore';
import { OutfitCard } from '../components/OutfitCard';

export const WardrobeScreen: React.FC = () => {
  const outfits = useStylistStore((s) => s.outfits);
  const categories = useStylistStore((s) => s.categories);

  const grouped = categories.map((cat) => ({
    category: cat,
    items: outfits.filter((o) => o.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Wardrobe 👗</Text>
      <Text style={styles.count}>{outfits.length} items</Text>

      <FlatList
        data={grouped}
        keyExtractor={(item) => item.category}
        renderItem={({ item }) => (
          <View style={styles.group}>
            <Text style={styles.groupTitle}>{item.category}</Text>
            {item.items.map((o) => (
              <OutfitCard key={o.id} outfit={o} />
            ))}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No items yet. Add some to your wardrobe!</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
    padding: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
  },
  count: {
    color: '#888',
    fontSize: 14,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  group: {
    marginBottom: 20,
  },
  groupTitle: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 14,
  },
});
