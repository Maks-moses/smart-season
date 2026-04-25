import { apiClient } from "../axios";
import type { AdminDashboardResponse, AgentDashboardResponse } from "../../types/api";

export async function getAdminDashboard() {
  try {
    const response = await apiClient.get<AdminDashboardResponse>("/dashboard/admin");
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}

export async function getAgentDashboard() {
  try {
    const response = await apiClient.get<AgentDashboardResponse>("/dashboard/agent");
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}
