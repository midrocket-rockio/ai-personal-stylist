import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useStylistStore } from '../stores/stylistStore';
import { OutfitCard } from '../components/OutfitCard';
import { WeatherSelector } from '../components/WeatherSelector';
import { generateAIOutfit } from '../utils/helpers';

export const AIScreen: React.FC = () => {
  const suggestions = useStylistStore((s) => s.suggestions);
  const addSuggestion = useStylistStore((s) => s.addSuggestion);
  const [weather, setWeather] = React.useState('sunny');
  const [occasion, setOccasion] = React.useState('casual');
  const [loading, setLoading] = React.useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      const outfit = generateAIOutfit(weather, occasion);
      addSuggestion(outfit);
      setLoading(false);
    }, 800);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Stylist 🤖</Text>

      <WeatherSelector onSelect={setWeather} current={weather} />

      <View style={styles.section}>
        <Text style={styles.label}>Occasion</Text>
        <View style={styles.occasionRow}>
          {['casual', 'work', 'date', 'formal', 'sport'].map((o) => (
            <TouchableOpacity
              key={o}
              style={[styles.occasionChip, occasion === o && styles.occasionChipActive]}
              onPress={() => setOccasion(o)}
            >
              <Text style={[styles.occasionText, occasion === o && styles.occasionTextActive]}>
                {o.charAt(0).toUpperCase() + o.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.generateButton, loading && styles.generateButtonLoading]}
        onPress={handleGenerate}
        disabled={loading}
      >
        <Text style={styles.generateText}>
          {loading ? 'Generating...' : '✨ Generate Outfit'}
        </Text>
      </TouchableOpacity>

      {suggestions.length > 0 && (
        <View style={styles.results}>
          <Text style={styles.resultsTitle}>Suggestions</Text>
          {suggestions.map((s) => (
            <OutfitCard key={s.id} outfit={s} />
          ))}
        </View>
      )}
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
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  occasionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  occasionChip: {
    backgroundColor: '#2a2a3e',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3a3a4e',
  },
  occasionChipActive: {
    borderColor: '#4F46E5',
    backgroundColor: 'rgba(79, 70, 229, 0.2)',
  },
  occasionText: {
    color: '#aaa',
    fontSize: 13,
  },
  occasionTextActive: {
    color: '#ffffff',
  },
  generateButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  generateButtonLoading: {
    opacity: 0.6,
  },
  generateText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  results: {
    marginTop: 8,
  },
  resultsTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
});
