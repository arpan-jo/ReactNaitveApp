import { createMMKV } from 'react-native-mmkv';

// TODO: Replace with a value retrieved from the platform Keychain/Keystore at runtime
// (e.g. react-native-keychain) so the encryption key is never bundled in the JS.
// Using a hardcoded key still protects against unencrypted-backup and filesystem reads,
// but does not protect against an attacker who can inspect the JS bundle.
const MMKV_ENCRYPTION_KEY = 'change-me-before-shipping';

export const storage = createMMKV({
  id: 'app-storage',
  encryptionKey: MMKV_ENCRYPTION_KEY,
});

export const secureStorage = {
  setItem: (key: string, value: string) => {
    storage.set(key, value);
  },
  getItem: (key: string): string | undefined => {
    return storage.getString(key);
  },
  removeItem: (key: string) => {
    storage.remove(key);
  },
  clear: () => {
    storage.clearAll();
  },
};
