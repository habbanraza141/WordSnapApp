import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useFavoriteWords, useAppDispatch } from '../hooks';
import { WordCard, ScreenWrapper, EmptyState } from '../components';
import { toggleFavorite } from '../store/favoritesSlice';
import { spacing } from '../theme';

export const FavoritesScreen: React.FC = () => {
  const favoriteWords = useFavoriteWords();
  const dispatch = useAppDispatch();

  if (favoriteWords.length === 0) {
    return (
      <ScreenWrapper>
        <EmptyState
          icon="star-border"
          title="No Favorites Yet"
          message="Start swiping through words and tap the star to save your favorites here."
        />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <FlatList
        data={favoriteWords}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <WordCard
              word={item}
              isFavorite
              onToggleFavorite={() => dispatch(toggleFavorite(item.id))}
            />
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: spacing.xxl,
  },
  cardWrapper: {
    marginBottom: spacing.md,
  },
});
