import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch } from '../hooks';
import type { AuthStackParamList } from '../navigation/AuthStack';
import { PrimaryButton, TextInputField, ScreenWrapper } from '../components';
import { setUser } from '../store/authSlice';
import { persistAuth, loadPersistedAuth } from '../store/persistConfig';
import { validateEmail, validatePassword } from '../utils';
import { colors, spacing } from '../theme';

type LoginScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'LoginScreen'>;

const LoginScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleLogin = async () => {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({
        email: emailError ?? undefined,
        password: passwordError ?? undefined,
      });
      return;
    }

    const storedAuth = await loadPersistedAuth();
    if (
      storedAuth?.user &&
      storedAuth.user.email.toLowerCase() === email.trim().toLowerCase() &&
      storedAuth.user.password === password
    ) {
      setErrors({});
      try {
        await persistAuth({ user: storedAuth.user, isAuthenticated: true });
        dispatch(setUser(storedAuth.user));
      } catch (error) {
        setErrors({ password: 'Failed to save session. Please try again.' });
        if (__DEV__) {
          console.warn('Failed to persist auth:', error);
        }
      }
    } else {
      setErrors({
        password: 'Invalid email or password',
      });
    }
  };

  return (
    <ScreenWrapper scrollable withKeyboard>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>

        <TextInputField
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          error={errors.email}
        />

        <TextInputField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        <PrimaryButton title="Sign In" onPress={handleLogin} />

        <TouchableOpacity
          style={styles.link}
          onPress={() => navigation.navigate('SignupScreen')}
        >
          <Text style={styles.linkText}>
            Don't have an account? Sign Up
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: spacing.xxl,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  link: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
});


export default LoginScreen;