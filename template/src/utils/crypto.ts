import CryptoJS from 'crypto-js';

// Default secret key (developers should change this or configure it via environment variables)
const DEFAULT_SECRET_KEY = 'ReactNativeApp-super-secret-api-key';

/**
 * Encrypts any data payload to an AES encrypted string.
 * @param data The data (object, array, string) to encrypt.
 * @param key The encryption secret key (optional).
 */
export const encryptData = (data: any, key: string = DEFAULT_SECRET_KEY): string => {
  const plainText = typeof data === 'string' ? data : JSON.stringify(data);
  return CryptoJS.AES.encrypt(plainText, key).toString();
};

/**
 * Decrypts an AES ciphertext string back to its original JSON structure or string.
 * @param ciphertext The encrypted string.
 * @param key The encryption secret key (optional).
 */
export const decryptData = (ciphertext: string, key: string = DEFAULT_SECRET_KEY): any => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, key);
  const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
  try {
    return JSON.parse(decryptedText);
  } catch {
    return decryptedText;
  }
};
