import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BottomTabProps {
  currentRoute: string;
  onTabPress: (route: string) => void;
}

const TABS = [
  { key: 'home', icon: 'home-outline', activeIcon: 'home', label: 'Home' },
  { key: 'wardrobe', icon: 'shirt-outline', activeIcon: 'shirt', label: 'Wardrobe' },
  { key: 'ai', icon: 'sparkles-outline', activeIcon: 'sparkles', label: 'AI' },
  { key: 'outfits', icon: 'list-outline', activeIcon: 'list', label: 'Outfits' },
  { key: 'profile', icon: 'person-outline', activeIcon: 'person', label: 'Profile' },
];

export default function BottomTab({ currentRoute, onTabPress }: BottomTabProps) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = currentRoute === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tab}
            onPress={() => onTabPress(tab.key)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isActive ? tab.activeIcon : tab.icon}
              size={24}
              color={isActive ? '#9C27B0' : '#999'}
            />
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingBottom: 8,
    paddingTop: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  label: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  labelActive: {
    color: '#9C27B0',
    fontWeight: '600',
  },
});
