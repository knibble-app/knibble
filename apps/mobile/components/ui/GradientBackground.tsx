import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet } from 'react-native';
import { Theme } from '@/constants/Colors';

interface GradientBackgroundProps {
  children: React.ReactNode;
  colors?: string[];
  style?: any;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  colors = Theme.gradients.primaryVertical,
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