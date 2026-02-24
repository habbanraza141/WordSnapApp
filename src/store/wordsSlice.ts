import { createSlice } from '@reduxjs/toolkit';
import type { Word } from '../types';
import wordsData from '../assets/data/words.json';

interface WordsState {
  words: Word[];
}

const initialState: WordsState = {
  words: wordsData as Word[],
};

const wordsSlice = createSlice({
  name: 'words',
  initialState,
  reducers: {},
});

export default wordsSlice.reducer;
