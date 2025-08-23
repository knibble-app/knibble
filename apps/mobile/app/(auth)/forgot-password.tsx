import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { GradientBackground, Button, Input, Typography } from '@/components/ui';
import { AppTheme } from '@/constants/Colors';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    setLoading(true);
    try {
      const { error } = await resetPassword(email);
      if (error) {
        Alert.alert('Error', error.message);
      } else {
        Alert.alert(
          'Success',
          'Password reset email sent! Please check your email for instructions.',
          [{ text: 'OK', onPress: () => router.back() }]
        );
      }
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground>
      <View style={styles.content}>
        <View style={styles.header}>
          <Typography variant="heading" color="white" align="center">
            Reset Password
          </Typography>
          <Typography 
            variant="body" 
            color="white" 
            align="center"
            style={styles.subtitle}
          >
            Enter your email address and we'll send you a link to reset your password.
          </Typography>
        </View>

        <View style={styles.form}>
          <Input
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />

          <Button
            title="Send Reset Email"
            onPress={handleResetPassword}
            loading={loading}
            style={styles.button}
          />

          <TouchableOpacity onPress={() => router.back()}>
            <Typography 
              variant="body" 
              color="white" 
              align="center"
              weight="medium"
              style={styles.backText}
            >
              Back to Sign In
            </Typography>
          </TouchableOpacity>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: AppTheme.spacing.lg,
  },
  header: {
    marginBottom: AppTheme.spacing.xxl,
  },
  subtitle: {
    marginTop: AppTheme.spacing.sm,
    lineHeight: 22,
    opacity: 0.9,
  },
  form: {
    width: '100%',
  },
  input: {
    marginBottom: AppTheme.spacing.md,
  },
  button: {
    marginBottom: AppTheme.spacing.lg,
    marginTop: AppTheme.spacing.md,
  },
  backText: {
    opacity: 0.9,
  },
});

export default ForgotPasswordScreen;