import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/models';

const USER_SESSION_KEY = '@studymate_user_session';

export const storageService = {
  saveUserSession: async (user: User): Promise<void> => {
    try {
      await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Failed to save user session', e);
    }
  },

  getUserSession: async (): Promise<User | null> => {
    try {
      const data = await AsyncStorage.getItem(USER_SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  clearUserSession: async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem(USER_SESSION_KEY);
    } catch (e) {
      console.error('Failed to clear user session', e);
    }
  },
};

