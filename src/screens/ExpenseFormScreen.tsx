import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Input, Button, Card, GradientText } from '../components/ui';
import { useExpenseStore } from '../store/expenseStore';
import type { Expense } from '../types';

const CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Bills',
  'Healthcare',
  'Office',
  'Other',
];

export const ExpenseFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as { expense?: Expense } | undefined;
  const editingExpense = params?.expense;

  const { addExpense, updateExpense } = useExpenseStore();

  const [title, setTitle] = useState(editingExpense?.title || '');
  const [amount, setAmount] = useState(editingExpense?.amount.toString() || '');
  const [category, setCategory] = useState(editingExpense?.category || 'Other');
  const [description, setDescription] = useState(editingExpense?.description || '');
  const [date, setDate] = useState<Date>(
    editingExpense?.date ? new Date(editingExpense.date) : new Date()
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    setLoading(true);

    const expenseData = {
      title: title.trim(),
      amount: amountNum,
      category,
      date: date.toISOString(),
      description: description.trim() || undefined,
    };

    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, expenseData);
      } else {
        await addExpense(expenseData);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save expense');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1">
          <View className="p-6">
            <GradientText className="text-3xl font-bold mb-6" gradient="primary">
              {editingExpense ? 'Edit Expense' : 'New Expense'}
            </GradientText>

            <Card>
              <View className="space-y-4">
                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Title</Text>
                  <Input
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Enter expense title"
                  />
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Amount (฿)</Text>
                  <Input
                    value={amount}
                    onChangeText={setAmount}
                    placeholder="0.00"
                    keyboardType="decimal-pad"
                  />
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Category</Text>
                  <View className="flex-row flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <TouchableOpacity
                        key={cat}
                        onPress={() => setCategory(cat)}
                        className={`px-4 py-2 rounded-lg ${category === cat
                            ? 'bg-primary-500'
                            : 'bg-dark-700'
                          }`}
                      >
                        <Text
                          className={`font-medium ${category === cat ? 'text-white' : 'text-dark-300'
                            }`}
                        >
                          {cat}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Date</Text>
                  <TouchableOpacity
                    onPress={() => setShowDatePicker(true)}
                    className="bg-dark-700 border border-dark-600 rounded-lg px-4 py-3"
                  >
                    <Text className="text-dark-100">
                      {date.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </Text>
                  </TouchableOpacity>

                  {showDatePicker && (
                    <DateTimePicker
                      value={date}
                      mode="date"
                      display="default"
                      onChange={(event, selectedDate) => {
                        setShowDatePicker(false);
                        if (selectedDate) {
                          setDate(selectedDate);
                        }
                      }}
                    />
                  )}
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">
                    Description (Optional)
                  </Text>
                  <Input
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Add notes..."
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                  />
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
                      {editingExpense ? 'Update' : 'Create'}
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
