import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { AppTheme } from '@/constants/Colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: keyof typeof AppTheme.spacing;
  borderRadius?: keyof typeof AppTheme.borderRadius;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = 'lg',
  borderRadius = 'lg',
}) => {
  return (
    <View style={[
      styles.card,
      {
        padding: AppTheme.spacing[padding],
        borderRadius: AppTheme.borderRadius[borderRadius],
      },
      style
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: AppTheme.colors.white,
    shadowColor: AppTheme.colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
});