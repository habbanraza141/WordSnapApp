import { useAppSelector } from './useAppSelector';

export const useWords = () => {
  return useAppSelector((state) => state.words.words);
};
