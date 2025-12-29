import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { BlogPost, FilterType } from '../types';

interface BlogState {
	posts: BlogPost[];
	searchQuery: string;
	filter: FilterType;
	isLoading: boolean;
	loadPosts: () => Promise<void>;
	addPost: (
		post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>
	) => Promise<void>;
	updatePost: (id: string, post: Partial<BlogPost>) => Promise<void>;
	deletePost: (id: string) => Promise<void>;
	setSearchQuery: (query: string) => void;
	setFilter: (filter: FilterType) => void;
	getFilteredPosts: () => BlogPost[];
}

const STORAGE_KEY = 'blog_posts';

export const useBlogStore = create<BlogState>((set, get) => ({
	posts: [],
	searchQuery: '',
	filter: 'all',
	isLoading: false,

	loadPosts: async () => {
		set({ isLoading: true });
		try {
			const postsJson = await AsyncStorage.getItem(STORAGE_KEY);
			if (postsJson) {
				const posts = JSON.parse(postsJson);
				set({ posts, isLoading: false });
			} else {
				// Initialize with sample data
				const samplePosts: BlogPost[] = [
					{
						id: '1',
						title: 'Welcome to Dashboard',
						content:
							'This is your first blog post. Start writing amazing content!',
						author: 'Admin User',
						tags: ['welcome', 'getting-started'],
						published: true,
						createdAt: new Date().toISOString(),
						updatedAt: new Date().toISOString(),
					},
				];
				await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(samplePosts));
				set({ posts: samplePosts, isLoading: false });
			}
		} catch (error) {
			set({ isLoading: false });
		}
	},

	addPost: async postData => {
		const newPost: BlogPost = {
			...postData,
			id: Date.now().toString(),
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
		};

		const posts = [...get().posts, newPost];
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
		set({ posts });
	},

	updatePost: async (id, postData) => {
		const posts = get().posts.map(post =>
			post.id === id
				? { ...post, ...postData, updatedAt: new Date().toISOString() }
				: post
		);
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
		set({ posts });
	},

	deletePost: async id => {
		const posts = get().posts.filter(post => post.id !== id);
		await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
		set({ posts });
	},

	setSearchQuery: query => set({ searchQuery: query }),

	setFilter: filter => set({ filter }),

	getFilteredPosts: () => {
		const { posts, searchQuery, filter } = get();

		let filtered = posts;

		// Apply status filter
		if (filter === 'published') {
			filtered = filtered.filter(post => post.published);
		} else if (filter === 'draft') {
			filtered = filtered.filter(post => !post.published);
		}

		// Apply search
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				post =>
					post.title.toLowerCase().includes(query) ||
					post.content.toLowerCase().includes(query) ||
					post.tags.some(tag => tag.toLowerCase().includes(query))
			);
		}

		return filtered;
	},
}));
