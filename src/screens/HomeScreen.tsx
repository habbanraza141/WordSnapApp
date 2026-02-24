import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import { useWords, useFavoriteIds, useAppDispatch } from '../hooks';
import { WordCard, ScreenWrapper } from '../components';
import { toggleFavorite } from '../store/favoritesSlice';
import { spacing } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - spacing.lg * 4;
const SWIPE_THRESHOLD = 80;

export const HomeScreen: React.FC = () => {
  const words = useWords();
  const favoriteIds = useFavoriteIds();
  const dispatch = useAppDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % words.length);
    translateX.setValue(0);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + words.length) % words.length);
    translateX.setValue(0);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        translateX.setValue(gestureState.dx);
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx, vx } = gestureState;
        const shouldSwipeRight = dx > SWIPE_THRESHOLD || vx > 0.5;
        const shouldSwipeLeft = dx < -SWIPE_THRESHOLD || vx < -0.5;

        if (shouldSwipeRight) {
          Animated.spring(translateX, {
            toValue: SCREEN_WIDTH,
            useNativeDriver: true,
            speed: 20,
            bounciness: 0,
          }).start(() => {
            goToPrevious();
          });
        } else if (shouldSwipeLeft) {
          Animated.spring(translateX, {
            toValue: -SCREEN_WIDTH,
            useNativeDriver: true,
            speed: 20,
            bounciness: 0,
          }).start(() => {
            goToNext();
          });
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
            friction: 8,
            tension: 80,
          }).start();
        }
      },
    })
  ).current;

  if (words.length === 0) {
    return null;
  }

  const currentWord = words[currentIndex];
  const isFavorite = favoriteIds.includes(currentWord.id);

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={[styles.cardContainer]} {...panResponder.panHandlers}>
          <Animated.View
            style={[
              styles.cardWrapper,
              {
                transform: [{ translateX }],
              },
            ]}
          >
            <WordCard
              word={currentWord}
              isFavorite={isFavorite}
              onToggleFavorite={() => dispatch(toggleFavorite(currentWord.id))}
            />
          </Animated.View>
        </View>
        <View style={styles.indicator}>
          {words.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex && styles.dotActive,
              ]}
            />
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    width: CARD_WIDTH,
    overflow: 'hidden',
  },
  cardWrapper: {
    width: CARD_WIDTH,
  },
  indicator: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E2E8F0',
  },
  dotActive: {
    backgroundColor: '#2563EB',
    width: 24,
  },
});
