import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8080/api/',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Interceptor para agregar el token a las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores (ej. token expirado)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // Si el error es 401 y no hemos reintentado aún
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
           const response = await axios.post('http://127.0.0.1:8080/api/token/refresh/', {
              refresh: refreshToken
           });
           
           const newAccessToken = response.data.access;
           localStorage.setItem('access_token', newAccessToken);
           
           api.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
           return api(originalRequest);
        }
      } catch (refreshError) {
        // Si falla el refresh, redigir al login (lo manejaremos en el Contexto)
        console.error("Sesión expirada", refreshError);
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
