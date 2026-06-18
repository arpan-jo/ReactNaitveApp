import React, { useState, useEffect } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, useTheme } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useHomeViewModel, Post } from './useHomeViewModel';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomCard } from '../../components/CustomCard';
import { CustomSearchbar } from '../../components/CustomSearchbar';
import { CustomFAB } from '../../components/CustomFAB';
import { CustomLoader } from '../../components/CustomLoader';
import { CustomDialog } from '../../components/CustomDialog';
import { fontFamilies } from '../../theme/typography';
import { DrawerParamList } from '../../navigation/DrawerNavigator';

export const HomeScreen = observer(() => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const viewModel = useHomeViewModel();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);

  useEffect(() => {
    viewModel.fetchPosts();
  }, [viewModel.fetchPosts]);

  // Filter posts based on search query
  const filteredPosts = viewModel.posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPostItem = ({ item }: { item: Post }) => (
    <CustomCard
      title={item.title}
      subtitle={`Post ID: ${item.id}`}
      content={item.body}
      style={styles.card}
    />
  );

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <CustomHeader
        title={t('home.title')}
        onMenuPress={() => navigation.openDrawer()}
      />
      
      <View style={styles.content}>
        <CustomSearchbar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search posts..."
        />

        <Text variant="titleLarge" style={[styles.heading, { color: theme.colors.onSurface }]}>
          {t('home.postsTitle')}
        </Text>

        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderPostItem}
          refreshing={viewModel.isRefreshing}
          onRefresh={() => viewModel.refreshPosts()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            !viewModel.isLoading ? (
              <View style={styles.emptyContainer}>
                <Text style={{ color: theme.colors.outline }}>No posts found</Text>
              </View>
            ) : null
          }
        />
      </View>

      <CustomFAB
        icon="plus"
        onPress={() => setShowAddDialog(true)}
        label={t('home.fabLabel')}
      />

      <CustomLoader visible={viewModel.isLoading} message={t('home.loading')} />

      <CustomDialog
        visible={showAddDialog}
        title={t('home.fabLabel')}
        message="This is a demonstration of opening a custom alert modal on Floating Action Button (FAB) pressed. Reusable components work instantly!"
        confirmText={t('common.ok')}
        onConfirm={() => setShowAddDialog(false)}
        onDismiss={() => setShowAddDialog(false)}
        showCancel={false}
      />
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  heading: {
    fontFamily: fontFamilies.bold,
    marginVertical: 12,
  },
  card: {
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 80, // Space for FAB
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 32,
  },
});
export default HomeScreen;
