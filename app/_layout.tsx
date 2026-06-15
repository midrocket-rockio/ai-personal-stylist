import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomTab from '@/components/BottomTab';
import { useAppStore } from '@/stores/appStore';
import HomeScreen from './home';
import WardrobeScreen from './wardrobe';
import AIScreen from './ai';
import OutfitsScreen from './outfits';
import ProfileScreen from './profile';

const SCREENS: Record<string, React.ComponentType> = {
  home: HomeScreen,
  wardrobe: WardrobeScreen,
  ai: AIScreen,
  outfits: OutfitsScreen,
  profile: ProfileScreen,
};

export default function MainTabs() {
  const { currentRoute, setCurrentRoute } = useAppStore();
  const ScreenComponent = SCREENS[currentRoute] || HomeScreen;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScreenComponent />
      <BottomTab currentRoute={currentRoute} onTabPress={setCurrentRoute} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
