import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Expense } from '../types';

interface ExpenseState {
	expenses: Expense[];
	isLoading: boolean;
	loadExpenses: () => Promise<void>;
	addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
	updateExpense: (id: string, expense: Partial<Expense>) => Promise<void>;
	deleteExpense: (id: string) => Promise<void>;
	getTotalAmount: () => number;
	getExpensesByCategory: () => Record<string, number>;
}

const STORAGE_KEY = 'expenses';

export const useExpenseStore = create<ExpenseState>((set, get) => ({
	expenses: [],
	isLoading: false,

	loadExpenses: async () => {
		set({ isLoading: true });
		try {
			const expensesJson = await AsyncStorage.getItem(STORAGE_KEY);
			if (expensesJson) {
				const expenses = JSON.parse(expensesJson);
				set({ expenses, isLoading: false });
			} else {
				// Initialize with sample data
				const sampleExpenses: Expense[] = [
					{
						id: '1',
						title: 'Office Supplies',
						amount: 150,
						category: 'Office',
						date: new Date().toISOString(),
						description: 'Pens, notebooks, and sticky notes',
					},
					{
						id: '2',
						title: 'Team Lunch',
						amount: 450,
						category: 'Food',
						date: new Date().toISOString(),
						description: 'Monthly team building lunch',
					},
				];
				await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sampleExpenses));
				set({ expenses: sampleExpenses, isLoading: false });
			}
		} catch (error) {
			set({ isLoading: false });
		}
	},

	addExpense: async expenseData => {
		const newExpense: Expense = {
			...expenseData,
			id: Date.now().toString(),
		};

		const expenses = [...get().expenses, newExpense];
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
		set({ expenses });
	},

	updateExpense: async (id, expenseData) => {
		const expenses = get().expenses.map(expense =>
			expense.id === id ? { ...expense, ...expenseData } : expense
		);
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
		set({ expenses });
	},

	deleteExpense: async id => {
		const expenses = get().expenses.filter(expense => expense.id !== id);
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
		set({ expenses });
	},

	getTotalAmount: () => {
		return get().expenses.reduce((total, expense) => total + expense.amount, 0);
	},

	getExpensesByCategory: () => {
		const expenses = get().expenses;
		return expenses.reduce((acc, expense) => {
			acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
			return acc;
		}, {} as Record<string, number>);
	},
}));
