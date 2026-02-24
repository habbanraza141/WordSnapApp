import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Word } from '../types';

interface FavoritesState {
  favoriteIds: number[];
}

const initialState: FavoritesState = {
  favoriteIds: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const index = state.favoriteIds.indexOf(action.payload);
      if (index >= 0) {
        state.favoriteIds.splice(index, 1);
      } else {
        state.favoriteIds.push(action.payload);
      }
    },
    resetFavorites: (state) => {
      state.favoriteIds = [];
    },
    setFavorites: (state, action: PayloadAction<number[]>) => {
      state.favoriteIds = action.payload;
    },
  },
});

export const { toggleFavorite, resetFavorites, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
