import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'app-storage',
});

export const secureStorage = {
  setItem: (key: string, value: string) => {
    storage.set(key, value);
  },
  getItem: (key: string): string | undefined => {
    return storage.getString(key);
  },
  removeItem: (key: string) => {
    storage.delete(key);
  },
  clear: () => {
    storage.clearAll();
  }
};
