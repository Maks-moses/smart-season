import { apiClient } from "../axios";
import type { LoginPayload, User } from "../../types/api";

export async function login(payload: LoginPayload) {
  try {
    const response = await apiClient.post<{ user: User }>("/auth/login", payload);
    return response.data.user;
  } catch (error: unknown) {
    throw error;
  }
}

export async function logout() {
  try {
    await apiClient.post("/auth/logout");
  } catch (error: unknown) {
    throw error;
  }
}

export async function getCurrentUser() {
  try {
    const response = await apiClient.get<User>("/auth/me");
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}
