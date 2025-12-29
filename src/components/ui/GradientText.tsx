import React from 'react';
import { Text, TextProps } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';

interface GradientTextProps extends TextProps {
  children: React.ReactNode;
  gradient?: 'primary' | 'secondary';
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  gradient = 'primary',
  style,
  ...props
}) => {
  const colors = gradient === 'primary' ? gradients.primary : gradients.secondary;

  return (
    <MaskedView
      maskElement={
        <Text
          style={[{ backgroundColor: 'transparent' }, style]}
          {...props}
        >
          {children}
        </Text>
      }
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={[{ opacity: 0 }, style]} {...props}>
          {children}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
};
