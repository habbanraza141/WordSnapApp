import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { loadPersistedAuth, loadPersistedFavorites } from '../store/persistConfig';
import { store } from '../store';
import { setUser } from '../store/authSlice';
import { setFavorites } from '../store/favoritesSlice';
import { useAppSelector } from '../hooks';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    const init = async () => {
      try {
        const [authState, favoriteIds] = await Promise.all([
          loadPersistedAuth(),
          loadPersistedFavorites(),
        ]);

        if (authState?.isAuthenticated && authState?.user) {
          store.dispatch(setUser(authState.user));
        }

        if (favoriteIds?.length > 0) {
          store.dispatch(setFavorites(favoriteIds));
        }
      } catch (error) {
        console.warn('Init error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  if (isLoading) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen name="Main" component={MainTabs} />
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};
