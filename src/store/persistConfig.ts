import AsyncStorage from '@react-native-async-storage/async-storage';

export const PERSIST_KEYS = {
  AUTH: 'persist:auth',
  FAVORITES: 'persist:favorites',
};

export const persistAuth = async (state: { user: unknown; isAuthenticated: boolean }) => {
  await AsyncStorage.setItem(PERSIST_KEYS.AUTH, JSON.stringify(state));
};

export const loadPersistedAuth = async () => {
  try {
    const stored = await AsyncStorage.getItem(PERSIST_KEYS.AUTH);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.warn('Failed to load persisted auth:', error);
  }
  return null;
};

export const persistFavorites = async (favoriteIds: number[]) => {
  try {
    await AsyncStorage.setItem(PERSIST_KEYS.FAVORITES, JSON.stringify({ favoriteIds }));
  } catch (error) {
    console.warn('Failed to persist favorites:', error);
  }
};

export const loadPersistedFavorites = async () => {
  try {
    const stored = await AsyncStorage.getItem(PERSIST_KEYS.FAVORITES);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.favoriteIds ?? [];
    }
  } catch (error) {
    console.warn('Failed to load persisted favorites:', error);
  }
  return [];
};
