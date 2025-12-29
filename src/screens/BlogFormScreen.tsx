import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert, KeyboardAvoidingView, Platform, Switch } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Input, Button, Card, GradientText } from '../components/ui';
import { useBlogStore } from '../store/blogStore';
import { useAuthStore } from '../store/authStore';
import type { BlogPost } from '../types';

export const BlogFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as { post?: BlogPost } | undefined;
  const editingPost = params?.post;

  const user = useAuthStore(state => state.user);
  const { addPost, updatePost } = useBlogStore();

  const [title, setTitle] = useState(editingPost?.title || '');
  const [content, setContent] = useState(editingPost?.content || '');
  const [tags, setTags] = useState(editingPost?.tags.join(', ') || '');
  const [published, setPublished] = useState(editingPost?.published || false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }

    if (!content.trim()) {
      Alert.alert('Error', 'Please enter content');
      return;
    }

    setLoading(true);

    const postData = {
      title: title.trim(),
      content: content.trim(),
      author: user?.name || 'Anonymous',
      tags: tags.split(',').map(t => t.trim()).filter(t => t),
      published,
    };

    try {
      if (editingPost) {
        await updatePost(editingPost.id, postData);
      } else {
        await addPost(postData);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save post');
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
              {editingPost ? 'Edit Post' : 'New Post'}
            </GradientText>

            <Card>
              <View className="space-y-4">
                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Title</Text>
                  <Input
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Enter post title"
                  />
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">Content</Text>
                  <Input
                    value={content}
                    onChangeText={setContent}
                    placeholder="Write your post content..."
                    multiline
                    numberOfLines={8}
                    textAlignVertical="top"
                    className="min-h-[200px]"
                  />
                </View>

                <View>
                  <Text className="text-dark-300 mb-2 font-medium">
                    Tags (comma separated)
                  </Text>
                  <Input
                    value={tags}
                    onChangeText={setTags}
                    placeholder="e.g. technology, tutorial, news"
                  />
                </View>

                <View className="flex-row items-center justify-between py-2">
                  <Text className="text-dark-300 font-medium">Published</Text>
                  <Switch
                    value={published}
                    onValueChange={setPublished}
                    trackColor={{ false: '#343a40', true: '#6366f1' }}
                    thumbColor={published ? '#ffffff' : '#adb5bd'}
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
                      {editingPost ? 'Update' : 'Create'}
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
