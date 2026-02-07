import axios, { type AxiosInstance } from "axios";
import { useAuthStore } from "@/features/auth/model/store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = useAuthStore.getState().token;
    if (token && token !== "undefined") {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
