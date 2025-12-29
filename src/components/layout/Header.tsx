import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Menu } from 'lucide-react-native';
import { useAuthStore } from '../../store/authStore';
import { GlassPanel } from '../ui';

export const Header = () => {
  const navigation = useNavigation();
  const user = useAuthStore(state => state.user);

  return (
    <View className="bg-dark-900 border-b border-dark-800">
      <View className="flex-row items-center justify-between px-4 py-4">
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
          className="p-2"
        >
          <Menu size={24} color="#e9ecef" />
        </TouchableOpacity>

        <Text className="text-dark-100 text-lg font-medium">
          Welcome, {user?.name || 'User'}!
        </Text>

        <View className="w-10" />
      </View>
    </View>
  );
};
