import { store } from '@app/store/rootStore';
import axios from 'axios';
import { baseUrl } from './apiPaths';

export const api = axios.create({
  baseURL: baseUrl,
});

api.interceptors.request.use(config => {
  // получаем store *только в момент запроса*
  const token = store.getState()?.auth?.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config;
});