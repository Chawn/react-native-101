import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { DashboardScreen } from '../screens/DashboardScreen';
import { BlogListScreen } from '../screens/BlogListScreen';
import { BlogFormScreen } from '../screens/BlogFormScreen';
import { TodoListScreen } from '../screens/TodoListScreen';
import { TodoFormScreen } from '../screens/TodoFormScreen';
import { ExpenseListScreen } from '../screens/ExpenseListScreen';
import { ExpenseFormScreen } from '../screens/ExpenseFormScreen';
import { Sidebar } from '../components/layout';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

const BlogStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="BlogList" component={BlogListScreen} />
    <Stack.Screen name="BlogForm" component={BlogFormScreen} />
  </Stack.Navigator>
);

const TodoStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="TodoList" component={TodoListScreen} />
    <Stack.Screen name="TodoForm" component={TodoFormScreen} />
  </Stack.Navigator>
);

const ExpenseStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ExpenseList" component={ExpenseListScreen} />
    <Stack.Screen name="ExpenseForm" component={ExpenseFormScreen} />
  </Stack.Navigator>
);

export const MainNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <Sidebar {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 280,
        },
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: 'Dashboard' }}
      />
      <Drawer.Screen
        name="Blog"
        component={BlogStack}
        options={{ title: 'Blog' }}
      />
      <Drawer.Screen
        name="Todo"
        component={TodoStack}
        options={{ title: 'Todo' }}
      />
      <Drawer.Screen
        name="Expenses"
        component={ExpenseStack}
        options={{ title: 'Expenses' }}
      />
    </Drawer.Navigator>
  );
};
