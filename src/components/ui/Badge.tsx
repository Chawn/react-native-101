import React from 'react';
import { View, Text } from 'react-native';
import type { BadgeVariant } from '../../types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = ''
}) => {
  const variantStyles = {
    success: 'bg-green-500/20 border-green-500',
    warning: 'bg-yellow-500/20 border-yellow-500',
    danger: 'bg-red-500/20 border-red-500',
    info: 'bg-blue-500/20 border-blue-500',
    default: 'bg-dark-700 border-dark-600',
  };

  const textStyles = {
    success: 'text-green-400',
    warning: 'text-yellow-400',
    danger: 'text-red-400',
    info: 'text-blue-400',
    default: 'text-dark-300',
  };

  return (
    <View className={`px-3 py-1 rounded-full border ${variantStyles[variant]} ${className}`}>
      <Text className={`text-xs font-medium ${textStyles[variant]}`}>
        {children}
      </Text>
    </View>
  );
};
