import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Card } from '../ui';
import { Calendar, Edit2, Trash2, CheckCircle, Circle } from 'lucide-react-native';
import { PriorityBadge } from './PriorityBadge';
import type { Todo } from '../../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onEdit, onDelete }) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Card className="mb-3">
      <View className="flex-row items-start">
        <TouchableOpacity
          onPress={() => onToggle(todo.id)}
          className="mr-3 mt-1"
        >
          {todo.completed ? (
            <CheckCircle size={24} color="#10b981" />
          ) : (
            <Circle size={24} color="#6c757d" />
          )}
        </TouchableOpacity>

        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-2">
            <Text
              className={`text-lg font-semibold flex-1 ${todo.completed ? 'text-dark-500 line-through' : 'text-white'
                }`}
            >
              {todo.title}
            </Text>
            <PriorityBadge priority={todo.priority} />
          </View>

          {todo.description && (
            <Text className="text-dark-300 text-sm mb-2">
              {todo.description}
            </Text>
          )}

          {todo.dueDate && (
            <View className="flex-row items-center mb-2">
              <Calendar size={14} color="#6c757d" />
              <Text className="text-dark-400 text-xs ml-1">
                Due: {formatDate(todo.dueDate)}
              </Text>
            </View>
          )}

          <View className="flex-row gap-2 pt-2 border-t border-dark-700">
            <TouchableOpacity
              onPress={() => onEdit(todo)}
              className="p-2"
            >
              <Edit2 size={16} color="#6366f1" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onDelete(todo.id)}
              className="p-2"
            >
              <Trash2 size={16} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Card>
  );
};
