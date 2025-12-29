import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User } from '../types';

interface AuthState {
	user: User | null;
	isAuthenticated: boolean;
	isLoading: boolean;
	login: (username: string, password: string) => Promise<boolean>;
	logout: () => Promise<void>;
	checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>(set => ({
	user: null,
	isAuthenticated: false,
	isLoading: true,

	login: async (username: string, password: string) => {
		// Demo authentication
		if (username === 'admin' && password === 'admin') {
			const user: User = {
				id: '1',
				username: 'admin',
				name: 'Admin User',
				email: 'admin@example.com',
			};

			await AsyncStorage.setItem('user', JSON.stringify(user));
			set({ user, isAuthenticated: true });
			return true;
		}
		return false;
	},

	logout: async () => {
		await AsyncStorage.removeItem('user');
		set({ user: null, isAuthenticated: false });
	},

	checkAuth: async () => {
		try {
			const userJson = await AsyncStorage.getItem('user');
			if (userJson) {
				const user = JSON.parse(userJson);
				set({ user, isAuthenticated: true, isLoading: false });
			} else {
				set({ isLoading: false });
			}
		} catch (error) {
			set({ isLoading: false });
		}
	},
}));
