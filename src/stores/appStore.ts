import { create } from 'zustand';
import type { AppState, TabRoute } from '@/types';

export const useAppStore = create<AppState>((set) => ({
  currentRoute: 'home',
  setCurrentRoute: (route: TabRoute) => set({ currentRoute: route }),
}));
