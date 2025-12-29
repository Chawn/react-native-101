import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';
import type { ButtonVariant } from '../../types';

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  loading = false,
  disabled,
  ...props
}) => {
  const isDisabled = disabled || loading;

  if (variant === 'primary' || variant === 'secondary') {
    const gradient = variant === 'primary' ? gradients.primary : gradients.secondary;

    return (
      <TouchableOpacity disabled={isDisabled} {...props}>
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className={`px-4 py-3 rounded-lg items-center justify-center ${isDisabled ? 'opacity-50' : ''}`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-semibold text-base">
              {children}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        className={`px-4 py-3 rounded-lg border-2 border-primary-500 items-center justify-center ${isDisabled ? 'opacity-50' : ''}`}
        disabled={isDisabled}
        {...props}
      >
        {loading ? (
          <ActivityIndicator color="#6366f1" />
        ) : (
          <Text className="text-primary-500 font-semibold text-base">
            {children}
          </Text>
        )}
      </TouchableOpacity>
    );
  }

  // danger variant
  return (
    <TouchableOpacity
      className={`px-4 py-3 rounded-lg items-center justify-center ${isDisabled ? 'opacity-50' : ''}`}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#ef4444" />
      ) : (
        <Text className="text-red-500 font-semibold text-base">
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};
