/**
 * Note on React Native Cryptography & Secure Random Numbers:
 * In a React Native environment, the native Node.js 'crypto' module is not available,
 * and the JavaScript engine (e.g. Hermes) does not expose 'global.crypto.getRandomValues()' by default.
 * Therefore, standard Math.random() is used under the hood by CryptoJS for generating salts if not polyfilled.
 *
 * If cryptographically secure random number generation (CSPRNG) is required for key/salt generation,
 * you MUST install 'react-native-get-random-values' and import it at the very top of your app entry point (index.js):
 *
 *   import 'react-native-get-random-values';
 */
import CryptoJS from 'crypto-js';
import { API_ENCRYPTION_KEY as DEFAULT_API_KEY } from '@env';

export let API_ENCRYPTION_KEY = DEFAULT_API_KEY || '';

export const setEncryptionKey = (key: string) => {
  API_ENCRYPTION_KEY = key;
};

export const encryptData = (data: any, key: string = API_ENCRYPTION_KEY): string => {
  if (!key) {
    throw new Error('Encryption key is not set. Call setEncryptionKey() before encrypting.');
  }
  const plainText = typeof data === 'string' ? data : JSON.stringify(data);
  return CryptoJS.AES.encrypt(plainText, key).toString();
};

export const decryptData = (ciphertext: string, key: string = API_ENCRYPTION_KEY): any => {
  if (!key) {
    throw new Error('Encryption key is not set. Call setEncryptionKey() before decrypting.');
  }
  const bytes = CryptoJS.AES.decrypt(ciphertext, key);
  const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
  try {
    return JSON.parse(decryptedText);
  } catch {
    return decryptedText;
  }
};
