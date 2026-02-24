import { useAppSelector } from './useAppSelector';
import { useWords } from './useWords';
import type { Word } from '../types';

export const useFavoriteIds = () => {
  return useAppSelector((state) => state.favorites.favoriteIds);
};

export const useFavoriteWords = (): Word[] => {
  const words = useWords();
  const favoriteIds = useFavoriteIds();
  return words.filter((word) => favoriteIds.includes(word.id));
};
