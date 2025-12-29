import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <View
      className={`bg-dark-800 rounded-lg border border-dark-700 p-6 shadow-lg ${className}`}
      {...props}
    >
      {children}
    </View>
  );
};
