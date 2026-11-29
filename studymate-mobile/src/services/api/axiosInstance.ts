import axios from 'axios';

export const DEFAULT_BASE_URL = 'http://127.0.0.1:8080';

export const axiosInstance = axios.create({
  baseURL: DEFAULT_BASE_URL,
  timeout: 45000, // Gemini/AI queries can take a few seconds
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/plain, */*',
  },
});

