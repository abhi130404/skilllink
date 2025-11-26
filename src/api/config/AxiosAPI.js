import axios from 'axios';
import { getTokenFromLocalStorage } from '../../utils/Storage';
import { ApiConstants } from './ApiConstants';
import { selectToken } from '../../redux/slice/authSlice';
import store from '../../redux/store';
const AxiosAPI = axios.create({
  baseURL:ApiConstants.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// attach JWT token
AxiosAPI.interceptors.request.use((config) => {
  // const token = getTokenFromLocalStorage();
   const token = selectToken(store.getState());
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default AxiosAPI;
