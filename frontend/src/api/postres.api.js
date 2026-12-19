import axios from 'axios';
import { API_URL } from './config';

const postresApi = axios.create({
  baseURL: API_URL,
});

// INTERCEPTOR: Añade el token JWT automáticamente a los headers si el usuario está logueado
postresApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const getPostresReq = (config) => postresApi.get('/postres', config);
export const getPostreByIdReq = (id) => postresApi.get(`/postres/${id}`);

export const createPostreReq = (formData) => postresApi.post('/postres', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

export const updatePostreReq = (id, formData) => postresApi.put(`/postres/${id}`, formData);

export const deletePostreReq = (id) => postresApi.delete(`/postres/${id}`);

export const loginAdminReq = async (credentials) => {
  return await postresApi.post('/auth/login', credentials);
};