import 'react-native-gesture-handler';
import './global.css';
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppNavigator } from './src/navigation/AppNavigator';
import { useBlogStore } from './src/store/blogStore';
import { useTodoStore } from './src/store/todoStore';
import { useExpenseStore } from './src/store/expenseStore';

export default function App() {
  const loadBlogs = useBlogStore(state => state.loadPosts);
  const loadTodos = useTodoStore(state => state.loadTodos);
  const loadExpenses = useExpenseStore(state => state.loadExpenses);

  useEffect(() => {
    // Load all data on app start
    loadBlogs();
    loadTodos();
    loadExpenses();
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <AppNavigator />
    </>
  );
}
