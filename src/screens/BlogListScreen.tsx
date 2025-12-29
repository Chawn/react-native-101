import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Plus, Search } from 'lucide-react-native';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Input, Button, GradientText } from '../components/ui';
import { BlogCard } from '../components/blog/BlogCard';
import { useBlogStore } from '../store/blogStore';
import type { BlogPost, FilterType } from '../types';

export const BlogListScreen = () => {
  const navigation = useNavigation();
  const {
    searchQuery,
    filter,
    isLoading,
    setSearchQuery,
    setFilter,
    getFilteredPosts,
    deletePost,
    loadPosts
  } = useBlogStore();

  const [refreshing, setRefreshing] = useState(false);
  const posts = getFilteredPosts();

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Post',
      'Are you sure you want to delete this post?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deletePost(id),
        },
      ]
    );
  };

  const handleEdit = (post: BlogPost) => {
    navigation.navigate('BlogForm' as never, { post } as never);
  };

  const handleCreate = () => {
    navigation.navigate('BlogForm' as never);
  };

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Published', value: 'published' },
    { label: 'Draft', value: 'draft' },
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
              Blog Posts
            </GradientText>

            <TouchableOpacity
              onPress={handleCreate}
              className="bg-primary-500 rounded-full p-3"
            >
              <Plus size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View className="mb-4 relative">
            <Input
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search posts..."
              className="pl-10"
            />
            <View className="absolute left-3 top-3">
              <Search size={20} color="#6c757d" />
            </View>
          </View>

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

          {/* Blog Posts */}
          {posts.length === 0 ? (
            <View className="items-center justify-center py-12">
              <Text className="text-dark-400 text-lg">
                {searchQuery ? 'No posts found' : 'No posts yet'}
              </Text>
              <Text className="text-dark-500 text-sm mt-2">
                {searchQuery ? 'Try a different search' : 'Create your first post!'}
              </Text>
            </View>
          ) : (
            posts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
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
