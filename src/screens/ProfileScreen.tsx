import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth, useAppDispatch } from '../hooks';
import { PrimaryButton, ScreenWrapper } from '../components';
import { logout } from '../store/authSlice';
import { resetFavorites } from '../store/favoritesSlice';
import { persistAuth, PERSIST_KEYS } from '../store/persistConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing } from '../theme';

export const ProfileScreen: React.FC = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    if (user) {
      await persistAuth({ user, isAuthenticated: false });
    }
    dispatch(logout());
  };

  const handleResetFavorites = async () => {
    await AsyncStorage.removeItem(PERSIST_KEYS.FAVORITES);
    dispatch(resetFavorites());
  };

  if (!user) {
    return null;
  }

  return (
    <ScreenWrapper scrollable>
      <View style={styles.content}>
        <View style={styles.profileCard}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{user.name}</Text>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>
        </View>

        <PrimaryButton
          title="Reset Favorites"
          onPress={handleResetFavorites}
        />

        <View style={styles.spacer} />

        <PrimaryButton
          title="Logout"
          onPress={handleLogout}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: spacing.lg,
  },
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    marginTop: spacing.sm,
  },
  value: {
    fontSize: 18,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  spacer: {
    height: spacing.md,
  },
});
