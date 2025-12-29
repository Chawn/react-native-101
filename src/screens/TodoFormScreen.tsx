import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Input, Button, Card, GradientText } from '../components/ui';
import { useTodoStore } from '../store/todoStore';
import type { Todo } from '../types';

export const TodoFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as { todo?: Todo } | undefined;
  const editingTodo = params?.todo;

  const { addTodo, updateTodo } = useTodoStore();

  const [title, setTitle] = useState(editingTodo?.title || '');
  const [description, setDescription] = useState(editingTodo?.description || '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(
    editingTodo?.priority || 'medium'
  );
  const [dueDate, setDueDate] = useState<Date | undefined>(
    editingTodo?.dueDate ? new Date(editingTodo.dueDate) : undefined
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }

    setLoading(true);

    const todoData = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate?.toISOString(),
      completed: editingTodo?.completed || false,
    };

    try {
      if (editingTodo) {
        await updateTodo(editingTodo.id, todoData);
      } else {
        await addTodo(todoData);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  const priorities: Array<{ label: string; value: 'low' | 'medium' | 'high' }> = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' },
  ];

  return (
    <DashboardLayout>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1">
          <View className="p-6">
            <GradientText className="text-3xl font-bold mb-6" gradient="primary">
              {editingTodo ? 'Edit Task' : 'New Task'}
            </GradientText>

            <Card>
              <View className="space-y-4">
                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Title</Text>
                  <Input
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Enter task title"
                  />
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Description</Text>
                  <Input
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Add description (optional)"
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Priority</Text>
                  <View className="flex-row gap-2">
                    {priorities.map((p) => (
                      <TouchableOpacity
                        key={p.value}
                        onPress={() => setPriority(p.value)}
                        className={`flex-1 px-4 py-3 rounded-lg border ${priority === p.value
                            ? 'bg-primary-500 border-primary-500'
                            : 'bg-dark-700 border-dark-600'
                          }`}
                      >
                        <Text
                          className={`text-center font-medium ${priority === p.value ? 'text-white' : 'text-dark-300'
                            }`}
                        >
                          {p.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Due Date</Text>
                  <TouchableOpacity
                    onPress={() => setShowDatePicker(true)}
                    className="bg-dark-700 border border-dark-600 rounded-lg px-4 py-3"
                  >
                    <Text className="text-dark-100">
                      {dueDate
                        ? dueDate.toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })
                        : 'Select due date (optional)'}
                    </Text>
                  </TouchableOpacity>

                  {showDatePicker && (
                    <DateTimePicker
                      value={dueDate || new Date()}
                      mode="date"
                      display="default"
                      onChange={(event, selectedDate) => {
                        setShowDatePicker(false);
                        if (selectedDate) {
                          setDueDate(selectedDate);
                        }
                      }}
                    />
                  )}

                  {dueDate && (
                    <TouchableOpacity
                      onPress={() => setDueDate(undefined)}
                      className="mt-2"
                    >
                      <Text className="text-red-500 text-sm">Clear date</Text>
                    </TouchableOpacity>
                  )}
                </View>

                <View className="flex-row gap-3 pt-4">
                  <View className="flex-1">
                    <Button
                      variant="outline"
                      onPress={() => navigation.goBack()}
                      disabled={loading}
                    >
                      Cancel
                    </Button>
                  </View>

                  <View className="flex-1">
                    <Button
                      variant="primary"
                      onPress={handleSave}
                      loading={loading}
                    >
                      {editingTodo ? 'Update' : 'Create'}
                    </Button>
                  </View>
                </View>
              </View>
            </Card>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </DashboardLayout>
  );
};
