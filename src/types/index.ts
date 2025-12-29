// Data Models
export interface User {
	id: string;
	username: string;
	name: string;
	email?: string;
}

export interface BlogPost {
	id: string;
	title: string;
	content: string;
	author: string;
	tags: string[];
	published: boolean;
	createdAt: string;
	updatedAt: string;
}

export interface Todo {
	id: string;
	title: string;
	description?: string;
	completed: boolean;
	priority: 'low' | 'medium' | 'high';
	dueDate?: string;
	createdAt: string;
	updatedAt: string;
}

export interface Expense {
	id: string;
	title: string;
	amount: number;
	category: string;
	date: string;
	description?: string;
}

// UI Component Props
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';
export type BadgeVariant =
	| 'success'
	| 'warning'
	| 'danger'
	| 'info'
	| 'default';
export type FilterType = 'all' | 'published' | 'draft' | 'active' | 'completed';
