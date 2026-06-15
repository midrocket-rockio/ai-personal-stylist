import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStylistStore } from '@/stores/stylistStore';

const OCCASIONS = [
  { key: 'casual', icon: '☀️', label: 'Casual' },
  { key: 'work', icon: '💼', label: 'Work' },
  { key: 'formal', icon: '👔', label: 'Formal' },
  { key: 'date', icon: '💕', label: 'Date Night' },
  { key: 'sport', icon: '🏃', label: 'Sport' },
  { key: 'party', icon: '🎉', label: 'Party' },
  { key: 'travel', icon: '✈️', label: 'Travel' },
  { key: 'beach', icon: '🏖️', label: 'Beach' },
  { key: 'business', icon: '📊', label: 'Business' },
];

const SEASONS = [
  { key: 'spring', icon: '🌸', label: 'Spring' },
  { key: 'summer', icon: '☀️', label: 'Summer' },
  { key: 'fall', icon: '🍂', label: 'Fall' },
  { key: 'winter', icon: '❄️', label: 'Winter' },
];

export default function AIScreen() {
  const generateAIOutfit = useStylistStore((s) => s.generateAIOutfit);
  const getRecommendations = useStylistStore((s) => s.getRecommendations);
  const recommendations = getRecommendations();
  const [selectedOccasion, setSelectedOccasion] = useState('casual');
  const [selectedSeason, setSelectedSeason] = useState('all-season');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const outfit = generateAIOutfit(selectedOccasion);
      Alert.alert(
        '✨ AI Outfit Generated!',
        `"${outfit.name}"\n${outfit.items.length} items · ${Math.round(outfit.aiConfidence * 100)}% match`,
        [{ text: 'Awesome!' }]
      );
      setGenerating(false);
    }, 800);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Ionicons name="sparkles" size={32} color="#9C27B0" />
          <Text style={styles.title}>AI Stylist</Text>
          <Text style={styles.subtitle}>Let AI build your perfect outfit</Text>
        </View>

        {/* Occasion Picker */}
        <Text style={styles.sectionLabel}>What's the occasion?</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerScroll}>
          {OCCASIONS.map((occ) => (
            <TouchableOpacity
              key={occ.key}
              style={[
                styles.pickerChip,
                selectedOccasion === occ.key && styles.pickerChipActive,
              ]}
              onPress={() => setSelectedOccasion(occ.key)}
            >
              <Text style={styles.pickerIcon}>{occ.icon}</Text>
              <Text style={[
                styles.pickerLabel,
                selectedOccasion === occ.key && styles.pickerLabelActive,
              ]}>
                {occ.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Season Picker */}
        <Text style={styles.sectionLabel}>Season</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerScroll}>
          {SEASONS.map((s) => (
            <TouchableOpacity
              key={s.key}
              style={[
                styles.pickerChip,
                selectedSeason === s.key && styles.pickerChipActive,
              ]}
              onPress={() => setSelectedSeason(s.key)}
            >
              <Text style={styles.pickerIcon}>{s.icon}</Text>
              <Text style={[
                styles.pickerLabel,
                selectedSeason === s.key && styles.pickerLabelActive,
              ]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Generate Button */}
        <TouchableOpacity
          style={[styles.generateBtn, generating && styles.generateBtnDisabled]}
          onPress={handleGenerate}
          disabled={generating}
        >
          <Ionicons name={generating ? 'hourglass' : 'sparkles'} size={20} color="#fff" />
          <Text style={styles.generateText}>{generating ? 'Generating...' : 'Generate Outfit'}</Text>
        </TouchableOpacity>

        {/* Recent Recommendations */}
        <Text style={styles.sectionTitle}>Recent AI Picks</Text>
        {recommendations.slice(0, 5).map((rec) => (
          <View key={rec.id} style={styles.recommendationCard}>
            <View style={styles.recLeft}>
              <Text style={styles.recTitle}>{rec.outfit.name}</Text>
              <Text style={styles.recReason}>{rec.reason}</Text>
            </View>
            <View style={[styles.confidenceBadge, { backgroundColor: rec.confidence > 0.9 ? '#E8F5E9' : '#FFF3E0' }]}>
              <Text style={[
                styles.confidenceText,
                { color: rec.confidence > 0.9 ? '#4CAF50' : '#FF9800' }
              ]}>
                {Math.round(rec.confidence * 100)}%
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1a1a1a',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  pickerScroll: {
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  pickerChip: {
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  pickerChipActive: {
    backgroundColor: '#9C27B0',
    borderColor: '#9C27B0',
  },
  pickerIcon: {
    fontSize: 18,
  },
  pickerLabel: {
    fontSize: 11,
    color: '#555',
    fontWeight: '500',
    marginTop: 2,
  },
  pickerLabelActive: {
    color: '#fff',
  },
  generateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginVertical: 20,
    backgroundColor: '#9C27B0',
    borderRadius: 14,
    paddingVertical: 16,
    shadowColor: '#9C27B0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  generateBtnDisabled: {
    opacity: 0.7,
  },
  generateText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  recommendationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  recLeft: {
    flex: 1,
  },
  recTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  recReason: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  confidenceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  confidenceText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
