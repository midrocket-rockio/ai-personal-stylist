import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useStylistStore } from '../stores/stylistStore';
import { OutfitCard } from '../components/OutfitCard';

export const HomeScreen: React.FC = () => {
  const outfits = useStylistStore((s) => s.outfits);
  const suggestions = useStylistStore((s) => s.suggestions);
  const generateSuggestion = useStylistStore((s) => s.generateSuggestion);

  const today = new Date();
  const weather = 'sunny'; // TODO: integrate weather API

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Style Check ✨</Text>
      <Text style={styles.date}>{today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>

      <TouchableOpacity style={styles.generateButton} onPress={() => generateSuggestion(weather)}>
        <Text style={styles.generateText}>🤖 Get AI Outfit Suggestion</Text>
      </TouchableOpacity>

      {suggestions.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Suggestion</Text>
          {suggestions.slice(0, 3).map((s) => (
            <OutfitCard key={s.id} outfit={s} />
          ))}
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Wardrobe</Text>
        {outfits.slice(0, 5).map((o) => (
          <OutfitCard key={o.id} outfit={o} />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  content: {
    padding: 16,
  },
  greeting: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  date: {
    color: '#888',
    fontSize: 14,
    marginBottom: 16,
  },
  generateButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  generateText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
});
