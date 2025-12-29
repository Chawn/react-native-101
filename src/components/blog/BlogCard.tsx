import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Card, Badge } from '../ui';
import { Calendar, User, Edit2, Trash2 } from 'lucide-react-native';
import type { BlogPost } from '../../types';

interface BlogCardProps {
  post: BlogPost;
  onEdit: (post: BlogPost) => void;
  onDelete: (id: string) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className="mb-4">
      <View className="flex-row items-center justify-between mb-3">
        <Badge variant={post.published ? 'success' : 'warning'}>
          {post.published ? 'Published' : 'Draft'}
        </Badge>

        <View className="flex-row items-center">
          <Calendar size={14} color="#6c757d" />
          <Text className="text-dark-400 text-xs ml-1">
            {formatDate(post.createdAt)}
          </Text>
        </View>
      </View>

      <Text className="text-white text-xl font-bold mb-2">
        {post.title}
      </Text>

      <Text className="text-dark-300 text-sm mb-3" numberOfLines={2}>
        {post.content}
      </Text>

      <View className="flex-row flex-wrap gap-2 mb-3">
        {post.tags.map((tag, index) => (
          <Badge key={index} variant="info" className="mr-1 mb-1">
            {tag}
          </Badge>
        ))}
      </View>

      <View className="flex-row items-center justify-between pt-3 border-t border-dark-700">
        <View className="flex-row items-center">
          <User size={14} color="#6c757d" />
          <Text className="text-dark-400 text-sm ml-1">
            {post.author}
          </Text>
        </View>

        <View className="flex-row gap-2">
          <TouchableOpacity
            onPress={() => onEdit(post)}
            className="p-2"
          >
            <Edit2 size={18} color="#6366f1" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onDelete(post.id)}
            className="p-2"
          >
            <Trash2 size={18} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );
};
