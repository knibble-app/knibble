import React from 'react';
import { TextInput, StyleSheet, TextInputProps, ViewStyle } from 'react-native';
import { AppTheme } from '@/constants/Colors';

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
  placeholderTextColor = AppTheme.colors.secondary[400],
  ...props
}) => {
  const getInputStyle = () => {
    const baseStyle = [styles.input, styles[size]];
    
    if (variant === 'default') {
      baseStyle.push(styles.default);
    } else if (variant === 'transparent') {
      baseStyle.push(styles.transparent);
    }
    
    return baseStyle;
  };

  return (
    <TextInput
      style={[...getInputStyle(), style]}
      placeholderTextColor={placeholderTextColor}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderRadius: AppTheme.borderRadius.md,
    fontWeight: AppTheme.typography.weights.regular,
    color: AppTheme.colors.secondary[900],
  },
  
  // Sizes
  sm: {
    padding: AppTheme.spacing.sm,
    fontSize: AppTheme.typography.sizes.sm,
  },
  md: {
    padding: AppTheme.spacing.md,
    fontSize: AppTheme.typography.sizes.md,
  },
  lg: {
    padding: AppTheme.spacing.lg,
    fontSize: AppTheme.typography.sizes.lg,
  },
  
  // Variants
  default: {
    backgroundColor: AppTheme.colors.white,
    shadowColor: AppTheme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  transparent: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    color: AppTheme.colors.white,
  },
});