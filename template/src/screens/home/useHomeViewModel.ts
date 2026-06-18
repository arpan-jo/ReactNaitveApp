import { useState } from 'react';
import apiClient from '../../network/apiClient';
import { ENDPOINTS } from '../../network/endpoints';
import offlineCache from '../../utils/offlineCache';

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export const useHomeViewModel = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchPosts = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      // Fetch from cache, or retrieve fresh data if expired/missing
      const cachedPosts = await offlineCache.getOrFetch(
        'home_posts',
        async () => {
          const response = await apiClient.get<Post[]>(ENDPOINTS.POSTS);
          return response.data;
        },
        10 // Cache for 10 minutes
      );
      setPosts(cachedPosts.slice(0, 10));
      setIsLoading(false);
    } catch (error: any) {
      setErrorMessage(error.message || 'Failed to fetch posts');
      setIsLoading(false);
    }
  };

  const refreshPosts = async () => {
    setIsRefreshing(true);
    setErrorMessage(null);

    try {
      const response = await apiClient.get<Post[]>(ENDPOINTS.POSTS);
      const data = response.data;
      // Force overwrite cache on manual pull-to-refresh
      offlineCache.set('home_posts', data, 10);
      setPosts(data.slice(0, 10));
      setIsRefreshing(false);
    } catch (error: any) {
      setErrorMessage(error.message || 'Failed to refresh posts');
      setIsRefreshing(false);
    }
  };

  return {
    posts,
    isLoading,
    isRefreshing,
    errorMessage,
    fetchPosts,
    refreshPosts,
  };
};
export default useHomeViewModel;
