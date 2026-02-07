import { apiClient } from "@/shared/api";
import type { AuthResponse } from "@/entities/user";

export interface LoginCredentials {
  username: string;
  password: string;
}

export const loginApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>("/auth/login", credentials);
    return data;
  },
};
