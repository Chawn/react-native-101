import React from 'react';
import { TextInput, TextInputProps, View } from 'react-native';

interface InputProps extends TextInputProps {
  className?: string;
}

export const Input: React.FC<InputProps> = ({ className = '', ...props }) => {
  return (
    <TextInput
      className={`bg-dark-700 border border-dark-600 rounded-lg px-4 py-3 text-dark-100 text-base focus:border-primary-500 ${className}`}
      placeholderTextColor="#6c757d"
      {...props}
    />
  );
};
