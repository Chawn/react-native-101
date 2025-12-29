import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { DrawerContentComponentProps } from '@react-navigation/drawer';
import { Home, FileText, CheckSquare, DollarSign, LogOut } from 'lucide-react-native';
import { useAuthStore } from '../../store/authStore';
import { GlassPanel } from '../ui';

export const Sidebar: React.FC<DrawerContentComponentProps> = ({ navigation, state }) => {
  const { user, logout } = useAuthStore();

  const menuItems = [
    { name: 'Dashboard', icon: Home, route: 'Dashboard' },
    { name: 'Blog', icon: FileText, route: 'Blog' },
    { name: 'Todo', icon: CheckSquare, route: 'Todo' },
    { name: 'Expenses', icon: DollarSign, route: 'Expenses' },
  ];

  const handleLogout = async () => {
    await logout();
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <View className="flex-1 bg-dark-950">
      <ScrollView className="flex-1">
        {/* User Profile Section */}
        <View className="p-6 border-b border-dark-800">
          <View className="items-center mb-4">
            <View className="w-16 h-16 rounded-full bg-primary-500 items-center justify-center mb-3">
              <Text className="text-white text-xl font-bold">
                {user ? getInitials(user.name) : 'U'}
              </Text>
            </View>
            <Text className="text-white font-semibold text-lg">
              {user?.name || 'User'}
            </Text>
            <Text className="text-dark-400 text-sm">
              {user?.email || user?.username}
            </Text>
          </View>
        </View>

        {/* Navigation Menu */}
        <View className="p-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = state.routeNames[state.index] === item.route;

            return (
              <TouchableOpacity
                key={item.name}
                onPress={() => navigation.navigate(item.route)}
                className={`flex-row items-center px-4 py-3 rounded-lg mb-2 ${isActive ? 'bg-primary-500/20' : ''
                  }`}
              >
                <Icon
                  size={20}
                  color={isActive ? '#6366f1' : '#adb5bd'}
                />
                <Text
                  className={`ml-3 text-base font-medium ${isActive ? 'text-primary-400' : 'text-dark-300'
                    }`}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Logout Button */}
      <View className="p-4 border-t border-dark-800">
        <TouchableOpacity
          onPress={handleLogout}
          className="flex-row items-center px-4 py-3 rounded-lg"
        >
          <LogOut size={20} color="#ef4444" />
          <Text className="ml-3 text-base font-medium text-red-500">
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
