import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { GradientText } from '../components/ui';
import { DashboardLayout } from '../components/layout/DashboardLayout';

export const DashboardScreen = () => {
  return (
    <DashboardLayout>
      <ScrollView className="flex-1">
        <View className="p-6">
          <GradientText
            className="text-3xl font-bold mb-6"
            gradient="primary"
          >
            Dashboard
          </GradientText>

          <Text className="text-dark-300 text-lg">
            Welcome to your dashboard! Navigate using the menu to access different features.
          </Text>
        </View>
      </ScrollView>
    </DashboardLayout>
  );
};
