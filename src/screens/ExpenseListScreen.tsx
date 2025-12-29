import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Plus, DollarSign } from 'lucide-react-native';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card, Badge, GradientText } from '../components/ui';
import { useExpenseStore } from '../store/expenseStore';
import type { Expense } from '../types';

export const ExpenseListScreen = () => {
  const navigation = useNavigation();
  const { expenses, isLoading, deleteExpense, getTotalAmount, loadExpenses } = useExpenseStore();

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadExpenses();
    setRefreshing(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteExpense(id),
        },
      ]
    );
  };

  const handleEdit = (expense: Expense) => {
    navigation.navigate('ExpenseForm' as never, { expense } as never);
  };

  const handleCreate = () => {
    navigation.navigate('ExpenseForm' as never);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return `฿${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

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
              Expenses
            </GradientText>

            <TouchableOpacity
              onPress={handleCreate}
              className="bg-primary-500 rounded-full p-3"
            >
              <Plus size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Total Amount Card */}
          <Card className="mb-6 bg-gradient-to-r from-primary-500 to-primary-600">
            <View className="items-center">
              <DollarSign size={32} color="white" />
              <Text className="text-white text-sm mt-2 mb-1">Total Expenses</Text>
              <Text className="text-white text-3xl font-bold">
                {formatCurrency(getTotalAmount())}
              </Text>
            </View>
          </Card>

          {/* Expense List */}
          {expenses.length === 0 ? (
            <View className="items-center justify-center py-12">
              <Text className="text-dark-400 text-lg">No expenses yet</Text>
              <Text className="text-dark-500 text-sm mt-2">
                Add your first expense to start tracking!
              </Text>
            </View>
          ) : (
            expenses.map((expense) => (
              <Card key={expense.id} className="mb-3">
                <View className="flex-row items-start justify-between">
                  <View className="flex-1">
                    <View className="flex-row items-center mb-2">
                      <Text className="text-white text-lg font-semibold flex-1">
                        {expense.title}
                      </Text>
                      <Badge variant="info">{expense.category}</Badge>
                    </View>

                    {expense.description && (
                      <Text className="text-dark-300 text-sm mb-2">
                        {expense.description}
                      </Text>
                    )}

                    <Text className="text-dark-400 text-xs">
                      {formatDate(expense.date)}
                    </Text>
                  </View>

                  <View className="ml-4">
                    <Text className="text-primary-400 text-xl font-bold">
                      {formatCurrency(expense.amount)}
                    </Text>
                  </View>
                </View>

                <View className="flex-row gap-2 pt-3 mt-3 border-t border-dark-700">
                  <TouchableOpacity
                    onPress={() => handleEdit(expense)}
                    className="flex-1 bg-primary-500/20 py-2 rounded-lg"
                  >
                    <Text className="text-primary-400 text-center font-medium">
                      Edit
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleDelete(expense.id)}
                    className="flex-1 bg-red-500/20 py-2 rounded-lg"
                  >
                    <Text className="text-red-400 text-center font-medium">
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))
          )}
        </View>
      </ScrollView>
    </DashboardLayout>
  );
};
