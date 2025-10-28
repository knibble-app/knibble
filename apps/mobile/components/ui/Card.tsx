import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { Theme } from '@/constants/Colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: keyof typeof Theme.spacing;
  borderRadius?: keyof typeof Theme.borderRadius;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = 'lg',
  borderRadius = 'lg',
}) => {
  const cardStyle = [
    styles.card,
    {
      padding: Theme.spacing[padding],
      borderRadius: Theme.borderRadius[borderRadius],
    },
    style,
  ];

  return (
    <View style={cardStyle}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.white,
    ...Theme.shadows.lg,
  },
});