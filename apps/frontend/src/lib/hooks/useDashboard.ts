"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getAdminDashboard,
  getAgentDashboard
} from "../api/services/dashboard.service";
import type {
  AdminDashboardResponse,
  AgentDashboardResponse,
  Role
} from "../types/api";
import { queryKeys } from "./query-keys";

type DashboardResponse = AdminDashboardResponse | AgentDashboardResponse;

export function useDashboard(role?: Role) {
  return useQuery<DashboardResponse>({
    queryKey: role ? queryKeys.dashboard(role) : ["dashboard", "anonymous"],
    queryFn: async () => {
      if (role === "ADMIN") {
        return getAdminDashboard();
      }

      if (role === "FIELD_AGENT") {
        return getAgentDashboard();
      }

      throw new Error("Role is required to load a dashboard.");
    },
    enabled: Boolean(role)
  });
}
