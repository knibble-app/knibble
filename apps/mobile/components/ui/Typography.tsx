import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { Theme } from '@/constants/Colors';

interface TypographyProps extends TextProps {
  variant?: 'heading' | 'title' | 'subtitle' | 'body' | 'caption';
  color?: 'primary' | 'secondary' | 'white' | 'muted';
  weight?: keyof typeof Theme.typography.weights;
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
    const dynamicStyles: TextStyle = {};

    // Base alignment
    dynamicStyles.textAlign = align;

    // Variant-based sizing and default weight
    switch (variant) {
      case 'heading':
        dynamicStyles.fontSize = Theme.typography.sizes.heading;
        dynamicStyles.fontWeight = weight ? Theme.typography.weights[weight] : Theme.typography.weights.bold;
        dynamicStyles.lineHeight = Theme.typography.sizes.heading * Theme.typography.lineHeights.tight;
        break;
      case 'title':
        dynamicStyles.fontSize = Theme.typography.sizes.title;
        dynamicStyles.fontWeight = weight ? Theme.typography.weights[weight] : Theme.typography.weights.semibold;
        dynamicStyles.lineHeight = Theme.typography.sizes.title * Theme.typography.lineHeights.tight;
        break;
      case 'subtitle':
        dynamicStyles.fontSize = Theme.typography.sizes.lg;
        dynamicStyles.fontWeight = weight ? Theme.typography.weights[weight] : Theme.typography.weights.medium;
        dynamicStyles.lineHeight = Theme.typography.sizes.lg * Theme.typography.lineHeights.normal;
        break;
      case 'body':
        dynamicStyles.fontSize = Theme.typography.sizes.md;
        dynamicStyles.fontWeight = weight ? Theme.typography.weights[weight] : Theme.typography.weights.regular;
        dynamicStyles.lineHeight = Theme.typography.sizes.md * Theme.typography.lineHeights.normal;
        break;
      case 'caption':
        dynamicStyles.fontSize = Theme.typography.sizes.sm;
        dynamicStyles.fontWeight = weight ? Theme.typography.weights[weight] : Theme.typography.weights.regular;
        dynamicStyles.lineHeight = Theme.typography.sizes.sm * Theme.typography.lineHeights.normal;
        break;
    }

    // Color styles
    switch (color) {
      case 'primary':
        dynamicStyles.color = Theme.colors.primary[600];
        break;
      case 'secondary':
        dynamicStyles.color = Theme.colors.secondary[900];
        break;
      case 'white':
        dynamicStyles.color = Theme.colors.white;
        break;
      case 'muted':
        dynamicStyles.color = Theme.colors.secondary[600];
        break;
    }

    return dynamicStyles;
  };

  return (
    <Text style={[getTextStyle(), style]} {...props}>
      {children}
    </Text>
  );
};