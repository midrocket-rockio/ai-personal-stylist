import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface WeatherSelectorProps {
  onSelect: (weather: string) => void;
  current: string;
}

const WEATHER_OPTIONS = [
  { id: 'sunny', label: '☀️ Sunny', color: '#f59e0b' },
  { id: 'rainy', label: '🌧️ Rainy', color: '#3b82f6' },
  { id: 'cloudy', label: '☁️ Cloudy', color: '#6b7280' },
  { id: 'cold', label: '❄️ Cold', color: '#06b6d4' },
  { id: 'hot', label: '🔥 Hot', color: '#ef4444' },
];

export const WeatherSelector: React.FC<WeatherSelectorProps> = ({ onSelect, current }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather</Text>
      <View style={styles.options}>
        {WEATHER_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.id}
            style={[styles.option, current === opt.id && styles.optionActive]}
            onPress={() => onSelect(opt.id)}
          >
            <Text style={styles.optionText}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#1e1e2e',
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    backgroundColor: '#2a2a3e',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3a3a4e',
  },
  optionActive: {
    borderColor: '#4F46E5',
    backgroundColor: 'rgba(79, 70, 229, 0.2)',
  },
  optionText: {
    color: '#ccc',
    fontSize: 13,
  },
});
