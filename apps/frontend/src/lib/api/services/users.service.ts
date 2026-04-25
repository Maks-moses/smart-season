import { apiClient } from "../axios";
import type { User } from "../../types/api";

export async function getAgents() {
  try {
    const response = await apiClient.get<User[]>("/users/agents");
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}
