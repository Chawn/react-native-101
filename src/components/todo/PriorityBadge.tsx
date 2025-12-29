import React from 'react';
import { View, Text } from 'react-native';
import { Badge } from '../ui';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const variants = {
    low: 'success' as const,
    medium: 'warning' as const,
    high: 'danger' as const,
  };

  const labels = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
  };

  return (
    <Badge variant={variants[priority]}>
      {labels[priority]}
    </Badge>
  );
};
