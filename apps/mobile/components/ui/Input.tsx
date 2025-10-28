import React from 'react';
import { TextInput, TextInputProps, ViewStyle, StyleSheet } from 'react-native';
import { Theme } from '@/constants/Colors';

interface InputProps extends TextInputProps {
  variant?: 'default' | 'transparent';
  size?: 'sm' | 'md' | 'lg';
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
  variant = 'default',
  size = 'md',
  containerStyle,
  style,
  placeholderTextColor = Theme.colors.secondary[400],
  ...props
}) => {
  const inputStyle = [
    styles.input,
    styles[size],
    styles[variant],
    style,
  ];

  return (
    <TextInput
      style={inputStyle}
      placeholderTextColor={placeholderTextColor}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderRadius: Theme.borderRadius.md,
    fontWeight: Theme.typography.weights.regular,
    color: Theme.colors.secondary[900],
  },
  
  // Size styles
  sm: {
    padding: Theme.spacing.sm,
    fontSize: Theme.typography.sizes.sm,
  },
  md: {
    padding: Theme.spacing.md,
    fontSize: Theme.typography.sizes.md,
  },
  lg: {
    padding: Theme.spacing.lg,
    fontSize: Theme.typography.sizes.lg,
  },
  
  // Variant styles
  default: {
    backgroundColor: Theme.colors.white,
    ...Theme.shadows.sm,
  },
  transparent: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    color: Theme.colors.white,
  },
});