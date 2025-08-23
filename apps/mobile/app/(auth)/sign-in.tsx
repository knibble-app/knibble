import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { AppTheme } from '@/constants/Colors';
import { GoogleIcon } from '@/components/ui/GoogleIcon';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signInWithGoogle } = useAuth();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const { error } = await signIn(email, password);
      if (error) {
        Alert.alert('Error', error.message);
      } else {
        router.replace('/(tabs)');
      }
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const { data, error } = await signInWithGoogle();
      if (error) {
        Alert.alert('Authentication Error', error.message);
      } else if (data) {
        // Success! The useAuth hook will detect the session change and redirect
        // Give it a moment to process
        setTimeout(() => {
          setLoading(false);
        }, 1000);
        return;
      } else {
        Alert.alert('Authentication Issue', 'Sign in completed but no session was established. Please try again.');
      }
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={AppTheme.gradients.primaryVertical}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue learning</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={AppTheme.colors.secondary[400]}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={AppTheme.colors.secondary[400]}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSignIn}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={AppTheme.colors.white} />
            ) : (
              <Text style={styles.buttonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.googleButton, loading && styles.buttonDisabled]}
            onPress={handleGoogleSignIn}
            disabled={loading}
          >
            <GoogleIcon size={18} />
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <View style={styles.links}>
            <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')}>
              <Text style={styles.linkText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: AppTheme.spacing.lg,
  },
  header: {
    marginBottom: AppTheme.spacing.xxl,
  },
  title: {
    fontSize: AppTheme.typography.sizes.heading,
    fontWeight: AppTheme.typography.weights.bold,
    textAlign: 'center',
    marginBottom: AppTheme.spacing.sm,
    color: AppTheme.colors.white,
  },
  subtitle: {
    fontSize: AppTheme.typography.sizes.md,
    textAlign: 'center',
    color: AppTheme.colors.white,
    opacity: 0.9,
  },
  form: {
    width: '100%',
  },
  input: {
    backgroundColor: AppTheme.colors.white,
    borderRadius: AppTheme.borderRadius.md,
    padding: AppTheme.spacing.md,
    marginBottom: AppTheme.spacing.md,
    fontSize: AppTheme.typography.sizes.md,
    color: AppTheme.colors.secondary[900],
    shadowColor: AppTheme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: AppTheme.colors.primary[800],
    borderRadius: AppTheme.borderRadius.md,
    padding: AppTheme.spacing.md,
    alignItems: 'center',
    marginBottom: AppTheme.spacing.md,
    marginTop: AppTheme.spacing.md,
    shadowColor: AppTheme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: AppTheme.colors.white,
    fontSize: AppTheme.typography.sizes.md,
    fontWeight: AppTheme.typography.weights.semibold,
  },
  googleButton: {
    backgroundColor: AppTheme.colors.white,
    borderWidth: 1,
    borderColor: AppTheme.colors.secondary[300],
    borderRadius: AppTheme.borderRadius.md,
    padding: AppTheme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: AppTheme.spacing.lg,
    shadowColor: AppTheme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  googleButtonText: {
    color: AppTheme.colors.secondary[700],
    fontSize: AppTheme.typography.sizes.md,
    fontWeight: AppTheme.typography.weights.medium,
    marginLeft: AppTheme.spacing.sm,
  },
  links: {
    alignItems: 'center',
    marginBottom: AppTheme.spacing.lg,
  },
  linkText: {
    color: AppTheme.colors.white,
    fontSize: AppTheme.typography.sizes.md,
    fontWeight: AppTheme.typography.weights.medium,
    opacity: 0.9,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signUpText: {
    color: AppTheme.colors.white,
    fontSize: AppTheme.typography.sizes.md,
    opacity: 0.8,
  },
  signUpLink: {
    color: AppTheme.colors.white,
    fontSize: AppTheme.typography.sizes.md,
    fontWeight: AppTheme.typography.weights.semibold,
  },
});

export default SignInScreen;