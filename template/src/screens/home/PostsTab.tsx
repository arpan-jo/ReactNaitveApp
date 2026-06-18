import React, { useEffect, useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { useHomeViewModel, Post } from './useHomeViewModel';
import { CustomCard } from '../../components/CustomCard';
import { CustomSearchbar } from '../../components/CustomSearchbar';
import { CustomLoader } from '../../components/CustomLoader';

export const PostsTab = observer(() => {
  const { t } = useTranslation();
  const theme = useTheme();
  const viewModel = useHomeViewModel();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    viewModel.fetchPosts();
  }, [viewModel.fetchPosts]);

  const filteredPosts = viewModel.posts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPostItem = ({ item }: { item: Post }) => (
    <CustomCard
      title={item.title}
      subtitle={`Post #${item.id}`}
      content={item.body}
      style={styles.card}
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.searchWrapper}>
        <CustomSearchbar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search posts..."
        />
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={item => item.id.toString()}
        renderItem={renderPostItem}
        refreshing={viewModel.isRefreshing}
        onRefresh={viewModel.refreshPosts}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          !viewModel.isLoading ? (
            <View style={styles.empty}>
              <Text style={{ color: theme.colors.outline }}>
                {viewModel.errorMessage ?? 'No posts found'}
              </Text>
            </View>
          ) : null
        }
      />

      <CustomLoader visible={viewModel.isLoading} message={t('home.loading')} />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  card: {
    marginBottom: 4,
  },
  empty: {
    alignItems: 'center',
    padding: 32,
  },
});

export default PostsTab;
