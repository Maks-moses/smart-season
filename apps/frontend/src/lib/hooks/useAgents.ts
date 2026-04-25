"use client";

import { useQuery } from "@tanstack/react-query";
import { getAgents } from "../api/services/users.service";
import { queryKeys } from "./query-keys";

export function useAgents(enabled = true) {
  return useQuery({
    queryKey: queryKeys.users.agents,
    queryFn: getAgents,
    enabled
  });
}
