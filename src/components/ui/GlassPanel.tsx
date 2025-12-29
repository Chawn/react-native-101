import React from 'react';
import { View, ViewProps } from 'react-native';
import { BlurView } from 'expo-blur';

interface GlassPanelProps extends ViewProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  intensity = 50,
  className = '',
  ...props
}) => {
  return (
    <View className={className} {...props}>
      <BlurView
        intensity={intensity}
        tint="dark"
        className="overflow-hidden rounded-lg"
      >
        <View className="bg-dark-800/50 p-4">
          {children}
        </View>
      </BlurView>
    </View>
  );
};
