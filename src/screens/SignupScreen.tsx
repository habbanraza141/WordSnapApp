import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch } from '../hooks';
import type { AuthStackParamList } from '../navigation/AuthStack';
import { PrimaryButton, TextInputField, ScreenWrapper } from '../components';
import { setUser } from '../store/authSlice';
import { persistAuth } from '../store/persistConfig';
import { validateEmail, validatePassword, validateName } from '../utils';
import { colors, spacing } from '../theme';

type SignupScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'SignupScreen'>;

 const SignupScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const handleSignup = async () => {
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (nameError || emailError || passwordError) {
      setErrors({
        name: nameError ?? undefined,
        email: emailError ?? undefined,
        password: passwordError ?? undefined,
      });
      return;
    }

    setErrors({});
    const user = { name: name.trim(), email: email.trim(), password };
    try {
      await persistAuth({ user, isAuthenticated: true });
      dispatch(setUser(user));
    } catch (error) {
      setErrors({ password: 'Failed to save account. Please try again.' });
      if (__DEV__) {
        console.warn('Failed to persist auth:', error);
      }
    }
  };

  return (
    <ScreenWrapper scrollable withKeyboard>
      <View style={styles.content}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Sign up to get started</Text>

        <TextInputField
          label="Name"
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          error={errors.name}
        />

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

        <PrimaryButton title="Sign Up" onPress={handleSignup} />

        <TouchableOpacity
          style={styles.link}
          onPress={() => navigation.navigate('LoginScreen')}
        >
          <Text style={styles.linkText}>
            Already have an account? Sign In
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
export default SignupScreen;