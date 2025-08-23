import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppTheme } from '@/constants/Colors';

interface GradientBackgroundProps {
  children: React.ReactNode;
  colors?: string[];
  style?: any;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  colors = AppTheme.gradients.primaryVertical,
  style,
}) => {
  return (
    <LinearGradient
      colors={colors}
      style={[styles.container, style]}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});