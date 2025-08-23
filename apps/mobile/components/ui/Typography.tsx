import React from 'react';
import { Text, StyleSheet, TextStyle, TextProps } from 'react-native';
import { AppTheme } from '@/constants/Colors';

interface TypographyProps extends TextProps {
  variant?: 'heading' | 'title' | 'subtitle' | 'body' | 'caption';
  color?: 'primary' | 'secondary' | 'white' | 'muted';
  weight?: keyof typeof AppTheme.typography.weights;
  align?: 'left' | 'center' | 'right';
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color = 'secondary',
  weight,
  align = 'left',
  style,
  ...props
}) => {
  const getTextStyle = (): TextStyle => {
    const styles: TextStyle = {
      textAlign: align,
    };

    // Variant styles
    switch (variant) {
      case 'heading':
        styles.fontSize = AppTheme.typography.sizes.heading;
        styles.fontWeight = weight || AppTheme.typography.weights.bold;
        break;
      case 'title':
        styles.fontSize = AppTheme.typography.sizes.title;
        styles.fontWeight = weight || AppTheme.typography.weights.semibold;
        break;
      case 'subtitle':
        styles.fontSize = AppTheme.typography.sizes.lg;
        styles.fontWeight = weight || AppTheme.typography.weights.medium;
        break;
      case 'body':
        styles.fontSize = AppTheme.typography.sizes.md;
        styles.fontWeight = weight || AppTheme.typography.weights.regular;
        break;
      case 'caption':
        styles.fontSize = AppTheme.typography.sizes.sm;
        styles.fontWeight = weight || AppTheme.typography.weights.regular;
        break;
    }

    // Color styles
    switch (color) {
      case 'primary':
        styles.color = AppTheme.colors.primary[600];
        break;
      case 'secondary':
        styles.color = AppTheme.colors.secondary[900];
        break;
      case 'white':
        styles.color = AppTheme.colors.white;
        break;
      case 'muted':
        styles.color = AppTheme.colors.secondary[600];
        break;
    }

    return styles;
  };

  return (
    <Text style={[getTextStyle(), style]} {...props}>
      {children}
    </Text>
  );
};