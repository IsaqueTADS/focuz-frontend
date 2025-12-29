import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/",
  timeout: 1000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Berear ${token}`;
  }
  return config;
});
