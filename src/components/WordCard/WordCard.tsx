import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import type { Word } from '../../types';
import { colors, spacing } from '../../theme';

interface WordCardProps {
  word: Word;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const WordCard: React.FC<WordCardProps> = ({
  word,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.word}>{word.word}</Text>
        <TouchableOpacity
          onPress={onToggleFavorite}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialIcons
            name={isFavorite ? 'star' : 'star-border'}
            size={28}
            color={isFavorite ? '#F59E0B' : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.pronunciation}>{word.pronunciation}</Text>
      <Text style={styles.meaning}>{word.meaning}</Text>
      <View style={styles.exampleContainer}>
        <Text style={styles.exampleLabel}>Example:</Text>
        <Text style={styles.example}>{word.example}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  word: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
  },
  pronunciation: {
    fontSize: 16,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: spacing.md,
  },
  meaning: {
    fontSize: 18,
    color: colors.text,
    lineHeight: 26,
    marginBottom: spacing.md,
  },
  exampleContainer: {
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  exampleLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  example: {
    fontSize: 16,
    color: colors.text,
    fontStyle: 'italic',
    lineHeight: 24,
  },
});
