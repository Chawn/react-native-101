import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, Alert, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../store/authStore';
import { Button, Input, Card } from '../components/ui';
import { gradients } from '../theme/colors';

export const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore(state => state.login);

  console.log('LoginScreen rendered');

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter both username and password');
      return;
    }

    setLoading(true);
    const success = await login(username, password);
    setLoading(false);

    if (!success) {
      Alert.alert('Login Failed', 'Invalid username or password');
    }
  };

  return (
    <LinearGradient
      colors={[...gradients.background, ...gradients.primary]}
      className="flex-1"
      style={{ flex: 1 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          className="flex-1"
        >
          <View className="flex-1 justify-center px-6">
            <Card className="mb-8">
              <Text className="text-3xl font-bold text-center mb-2 text-white">
                Welcome Back
              </Text>
              <Text className="text-dark-400 text-center mb-8">
                Sign in to continue to your dashboard
              </Text>

              <View className="space-y-4">
                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Username</Text>
                  <Input
                    value={username}
                    onChangeText={setUsername}
                    placeholder="Enter username"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Password</Text>
                  <Input
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter password"
                    secureTextEntry
                    autoCapitalize="none"
                  />
                </View>

                <View className="pt-4">
                  <Button
                    variant="primary"
                    onPress={handleLogin}
                    loading={loading}
                  >
                    Sign In
                  </Button>
                </View>
              </View>
            </Card>

            <Card className="bg-dark-800/50">
              <Text className="text-dark-300 text-center text-sm mb-2">
                Demo Credentials
              </Text>
              <Text className="text-primary-400 text-center font-mono">
                Username: admin
              </Text>
              <Text className="text-primary-400 text-center font-mono">
                Password: admin
              </Text>
            </Card>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};
