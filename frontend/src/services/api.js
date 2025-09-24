import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5001/api',
});

// Interceptor para adicionar o token automaticamente
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getWeather = (city) => {
  return apiClient.get(`/weather/${city}`);
};

export const getForecast = (city) => {
  return apiClient.get(`/weather/forecast/${city}`);
};

export const getCityByCoordinates = (lat, lon) => {
  return apiClient.get(`/geocoding/reverse?lat=${lat}&lon=${lon}`);
};

export const saveSearchHistory = (searchData) => {
  return apiClient.post('/search-history', searchData);
};

export const getSearchHistory = () => {
  return apiClient.get('/search-history');
};

export const clearSearchHistory = () => {
  return apiClient.delete('/search-history');
};
