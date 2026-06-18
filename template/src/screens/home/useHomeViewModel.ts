import { useState, useCallback } from 'react';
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

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const cachedPosts = await offlineCache.getOrFetch(
        'home_posts',
        async () => {
          const response = await apiClient.get<Post[]>(ENDPOINTS.POSTS);
          return response.data;
        },
        10
      );
      setPosts(cachedPosts.slice(0, 10));
    } catch (error: any) {
      setErrorMessage(error.message || 'Failed to fetch posts');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshPosts = useCallback(async () => {
    setIsRefreshing(true);
    setErrorMessage(null);

    try {
      const response = await apiClient.get<Post[]>(ENDPOINTS.POSTS);
      const data = response.data;
      offlineCache.set('home_posts', data, 10);
      setPosts(data.slice(0, 10));
    } catch (error: any) {
      setErrorMessage(error.message || 'Failed to refresh posts');
    } finally {
      setIsRefreshing(false);
    }
  }, []);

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
