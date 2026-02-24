import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import wordsReducer from './wordsSlice';
import favoritesReducer from './favoritesSlice';
import { persistFavorites } from './persistConfig';

const favoritesPersistMiddleware = (store: { getState: () => { favorites: { favoriteIds: number[] } } }) => (next: (action: { type: string }) => unknown) => (action: { type: string }) => {
  const result = next(action);
  if (action.type?.startsWith('favorites/')) {
    const { favoriteIds } = store.getState().favorites;
    persistFavorites(favoriteIds);
  }
  return result;
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    words: wordsReducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(favoritesPersistMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
