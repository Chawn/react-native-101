import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Plus, CheckCircle, Circle, ListTodo } from 'lucide-react-native';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Input, Button, Card, GradientText } from '../components/ui';
import { TodoItem } from '../components/todo/TodoItem';
import { useTodoStore } from '../store/todoStore';
import type { Todo, FilterType } from '../types';

export const TodoListScreen = () => {
  const navigation = useNavigation();
  const {
    filter,
    isLoading,
    setFilter,
    getFilteredTodos,
    getStats,
    toggleTodo,
    deleteTodo,
    addTodo,
    loadTodos,
  } = useTodoStore();

  const [quickAddText, setQuickAddText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const todos = getFilteredTodos();
  const stats = getStats();

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTodos();
    setRefreshing(false);
  };

  const handleQuickAdd = async () => {
    if (!quickAddText.trim()) return;

    await addTodo({
      title: quickAddText.trim(),
      completed: false,
      priority: 'medium',
    });

    setQuickAddText('');
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Todo',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTodo(id),
        },
      ]
    );
  };

  const handleEdit = (todo: Todo) => {
    navigation.navigate('TodoForm' as never, { todo } as never);
  };

  const handleCreate = () => {
    navigation.navigate('TodoForm' as never);
  };

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <DashboardLayout>
      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#6366f1" />
        }
      >
        <View className="p-6">
          <View className="flex-row items-center justify-between mb-6">
            <GradientText className="text-3xl font-bold" gradient="primary">
              Todo List
            </GradientText>

            <TouchableOpacity
              onPress={handleCreate}
              className="bg-primary-500 rounded-full p-3"
            >
              <Plus size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Stats Cards */}
          <View className="flex-row gap-3 mb-6">
            <Card className="flex-1">
              <View className="items-center">
                <ListTodo size={24} color="#6366f1" />
                <Text className="text-2xl font-bold text-white mt-2">
                  {stats.total}
                </Text>
                <Text className="text-dark-400 text-sm">Total</Text>
              </View>
            </Card>

            <Card className="flex-1">
              <View className="items-center">
                <Circle size={24} color="#f59e0b" />
                <Text className="text-2xl font-bold text-white mt-2">
                  {stats.active}
                </Text>
                <Text className="text-dark-400 text-sm">Active</Text>
              </View>
            </Card>

            <Card className="flex-1">
              <View className="items-center">
                <CheckCircle size={24} color="#10b981" />
                <Text className="text-2xl font-bold text-white mt-2">
                  {stats.completed}
                </Text>
                <Text className="text-dark-400 text-sm">Done</Text>
              </View>
            </Card>
          </View>

          {/* Quick Add */}
          <Card className="mb-6">
            <Text className="text-white font-semibold mb-3">Quick Add</Text>
            <View className="flex-row gap-2">
              <View className="flex-1">
                <Input
                  value={quickAddText}
                  onChangeText={setQuickAddText}
                  placeholder="Add a new task..."
                  onSubmitEditing={handleQuickAdd}
                  returnKeyType="done"
                />
              </View>
              <Button
                variant="primary"
                onPress={handleQuickAdd}
                disabled={!quickAddText.trim()}
              >
                Add
              </Button>
            </View>
          </Card>

          {/* Filter Tabs */}
          <View className="flex-row gap-2 mb-6">
            {filters.map((f) => (
              <TouchableOpacity
                key={f.value}
                onPress={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-lg ${filter === f.value ? 'bg-primary-500' : 'bg-dark-800'
                  }`}
              >
                <Text
                  className={`font-medium ${filter === f.value ? 'text-white' : 'text-dark-300'
                    }`}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Todo List */}
          {todos.length === 0 ? (
            <View className="items-center justify-center py-12">
              <Text className="text-dark-400 text-lg">No tasks found</Text>
              <Text className="text-dark-500 text-sm mt-2">
                Add your first task to get started!
              </Text>
            </View>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </View>
      </ScrollView>
    </DashboardLayout>
  );
};
