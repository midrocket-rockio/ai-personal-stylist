import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useStylistStore } from '@/stores/stylistStore';
import { useAppStore } from '@/stores/appStore';
import OutfitCard from '@/components/OutfitCard';
import type { Outfit } from '@/types';

const OCCASIONS = [
  { key: 'casual', icon: '☀️', label: 'Casual' },
  { key: 'work', icon: '💼', label: 'Work' },
  { key: 'formal', icon: '👔', label: 'Formal' },
  { key: 'date', icon: '💕', label: 'Date' },
  { key: 'sport', icon: '🏃', label: 'Sport' },
  { key: 'party', icon: '🎉', label: 'Party' },
  { key: 'travel', icon: '✈️', label: 'Travel' },
  { key: 'beach', icon: '🏖️', label: 'Beach' },
];

export default function HomeScreen() {
  const outfits = useStylistStore((s) => s.outfits);
  const generateAIOutfit = useStylistStore((s) => s.generateAIOutfit);
  const { setCurrentRoute } = useAppStore();
  const [selectedOccasion, setSelectedOccasion] = React.useState<string | null>(null);

  const handleGenerate = () => {
    const occasion = selectedOccasion || 'casual';
    generateAIOutfit(occasion);
  };

  const handleOutfitPress = (outfit: Outfit) => {
    console.log('Outfit selected:', outfit.name);
  };

  const filtered = selectedOccasion
    ? outfits.filter((o) => o.occasion === selectedOccasion)
    : outfits;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>✨ AI Personal Stylist</Text>
        <Text style={styles.subtitle}>Your smart wardrobe assistant</Text>
      </View>

      {/* Occasion Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.occasionScroll}>
        {OCCASIONS.map((occ) => (
          <TouchableOpacity
            key={occ.key}
            style={[
              styles.occasionChip,
              selectedOccasion === occ.key && styles.occasionChipActive,
            ]}
            onPress={() => setSelectedOccasion(selectedOccasion === occ.key ? null : occ.key)}
          >
            <Text style={styles.occasionIcon}>{occ.icon}</Text>
            <Text style={[
              styles.occasionLabel,
              selectedOccasion === occ.key && styles.occasionLabelActive,
            ]}>
              {occ.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Generate Button */}
      <TouchableOpacity style={styles.generateBtn} onPress={handleGenerate}>
        <Text style={styles.generateText}>🤖 Generate AI Outfit</Text>
      </TouchableOpacity>

      {/* Today's Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{outfits.length}</Text>
          <Text style={styles.statLabel}>Outfits</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{outfits.filter((o) => o.isFavorite).length}</Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{outfits.filter((o) => o.aiGenerated).length}</Text>
          <Text style={styles.statLabel}>AI Picks</Text>
        </View>
      </View>

      {/* Outfits List */}
      <Text style={styles.sectionTitle}>
        {selectedOccasion ? `${selectedOccasion.charAt(0).toUpperCase() + selectedOccasion.slice(1)} Outfits` : 'All Outfits'}
      </Text>

      {filtered.map((outfit) => (
        <OutfitCard key={outfit.id} outfit={outfit} onPress={handleOutfitPress} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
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
  occasionScroll: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  occasionChip: {
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  occasionChipActive: {
    backgroundColor: '#9C27B0',
    borderColor: '#9C27B0',
  },
  occasionIcon: {
    fontSize: 18,
  },
  occasionLabel: {
    fontSize: 11,
    color: '#555',
    fontWeight: '500',
    marginTop: 2,
  },
  occasionLabelActive: {
    color: '#fff',
  },
  generateBtn: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: 'linear-gradient(135deg, #9C27B0, #7B1FA2)',
    backgroundColor: '#9C27B0',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#9C27B0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  generateText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#9C27B0',
  },
  statLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
});
