import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { AppTheme } from '@/constants/Colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[size]];
    
    if (variant === 'primary') {
      baseStyle.push(styles.primary);
    } else if (variant === 'secondary') {
      baseStyle.push(styles.secondary);
    } else if (variant === 'outline') {
      baseStyle.push(styles.outline);
    }
    
    if (disabled || loading) {
      baseStyle.push(styles.disabled);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseTextStyle = [styles.text, styles[`${size}Text`]];
    
    if (variant === 'primary') {
      baseTextStyle.push(styles.primaryText);
    } else if (variant === 'secondary') {
      baseTextStyle.push(styles.secondaryText);
    } else if (variant === 'outline') {
      baseTextStyle.push(styles.outlineText);
    }
    
    return baseTextStyle;
  };

  return (
    <TouchableOpacity
      style={[...getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'primary' ? AppTheme.colors.white : AppTheme.colors.primary[600]} 
        />
      ) : (
        <Text style={[...getTextStyle(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: AppTheme.borderRadius.md,
    shadowColor: AppTheme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    fontWeight: AppTheme.typography.weights.semibold,
  },
  
  // Sizes
  sm: {
    paddingVertical: AppTheme.spacing.sm,
    paddingHorizontal: AppTheme.spacing.md,
  },
  md: {
    paddingVertical: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  lg: {
    paddingVertical: AppTheme.spacing.lg,
    paddingHorizontal: AppTheme.spacing.xl,
  },
  
  // Size text styles
  smText: {
    fontSize: AppTheme.typography.sizes.sm,
  },
  mdText: {
    fontSize: AppTheme.typography.sizes.md,
  },
  lgText: {
    fontSize: AppTheme.typography.sizes.lg,
  },
  
  // Variants
  primary: {
    backgroundColor: AppTheme.colors.primary[600],
    shadowOpacity: 0.2,
  },
  secondary: {
    backgroundColor: AppTheme.colors.white,
    borderWidth: 1,
    borderColor: AppTheme.colors.secondary[300],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: AppTheme.colors.primary[600],
  },
  
  // Variant text styles
  primaryText: {
    color: AppTheme.colors.white,
  },
  secondaryText: {
    color: AppTheme.colors.secondary[900],
  },
  outlineText: {
    color: AppTheme.colors.primary[600],
  },
  
  disabled: {
    opacity: 0.6,
  },
});