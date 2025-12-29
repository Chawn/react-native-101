import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Todo, FilterType } from '../types';

interface TodoState {
	todos: Todo[];
	filter: FilterType;
	isLoading: boolean;
	loadTodos: () => Promise<void>;
	addTodo: (
		todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>
	) => Promise<void>;
	updateTodo: (id: string, todo: Partial<Todo>) => Promise<void>;
	deleteTodo: (id: string) => Promise<void>;
	toggleTodo: (id: string) => Promise<void>;
	setFilter: (filter: FilterType) => void;
	getFilteredTodos: () => Todo[];
	getStats: () => { total: number; active: number; completed: number };
}

const STORAGE_KEY = 'todos';

export const useTodoStore = create<TodoState>((set, get) => ({
	todos: [],
	filter: 'all',
	isLoading: false,

	loadTodos: async () => {
		set({ isLoading: true });
		try {
			const todosJson = await AsyncStorage.getItem(STORAGE_KEY);
			if (todosJson) {
				const todos = JSON.parse(todosJson);
				set({ todos, isLoading: false });
			} else {
				// Initialize with sample data
				const sampleTodos: Todo[] = [
					{
						id: '1',
						title: 'Complete project setup',
						description:
							'Set up the React Native project with all dependencies',
						completed: true,
						priority: 'high',
						createdAt: new Date().toISOString(),
						updatedAt: new Date().toISOString(),
					},
					{
						id: '2',
						title: 'Design UI components',
						description: 'Create reusable UI components',
						completed: false,
						priority: 'medium',
						dueDate: new Date(
							Date.now() + 7 * 24 * 60 * 60 * 1000
						).toISOString(),
						createdAt: new Date().toISOString(),
						updatedAt: new Date().toISOString(),
					},
				];
				await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sampleTodos));
				set({ todos: sampleTodos, isLoading: false });
			}
		} catch (error) {
			set({ isLoading: false });
		}
	},

	addTodo: async todoData => {
		const newTodo: Todo = {
			...todoData,
			id: Date.now().toString(),
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
		};

		const todos = [...get().todos, newTodo];
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
		set({ todos });
	},

	updateTodo: async (id, todoData) => {
		const todos = get().todos.map(todo =>
			todo.id === id
				? { ...todo, ...todoData, updatedAt: new Date().toISOString() }
				: todo
		);
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
		set({ todos });
	},

	deleteTodo: async id => {
		const todos = get().todos.filter(todo => todo.id !== id);
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
		set({ todos });
	},

	toggleTodo: async id => {
		const todos = get().todos.map(todo =>
			todo.id === id
				? {
						...todo,
						completed: !todo.completed,
						updatedAt: new Date().toISOString(),
				  }
				: todo
		);
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
		set({ todos });
	},

	setFilter: filter => set({ filter }),

	getFilteredTodos: () => {
		const { todos, filter } = get();

		if (filter === 'active') {
			return todos.filter(todo => !todo.completed);
		} else if (filter === 'completed') {
			return todos.filter(todo => todo.completed);
		}

		return todos;
	},

	getStats: () => {
		const todos = get().todos;
		return {
			total: todos.length,
			active: todos.filter(t => !t.completed).length,
			completed: todos.filter(t => t.completed).length,
		};
	},
}));
