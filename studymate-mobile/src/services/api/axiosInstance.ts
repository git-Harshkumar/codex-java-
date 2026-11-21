import axios from 'axios';
import { Platform } from 'react-native';

// In Android Emulator, localhost is reached via 10.0.2.2.
// For physical devices or production, set this to your host IP or live backend.
export const DEFAULT_BASE_URL = Platform.OS === 'android'
  ? 'http://10.0.2.2:8080'
  : 'http://localhost:8080';

export const axiosInstance = axios.create({
  baseURL: DEFAULT_BASE_URL,
  timeout: 45000, // Gemini/AI queries can take a few seconds
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/plain, */*',
  },
});

export const setBaseUrl = (newUrl: string) => {
  if (newUrl) {
    axiosInstance.defaults.baseURL = newUrl;
  }
};

