import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "https://mern-backend-1-rtte.onrender.com/api",
});

// Automatically inject JWT token into header if available
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;
