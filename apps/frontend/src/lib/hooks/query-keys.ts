import type { FieldFilters, Role } from "../types/api";

export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    me: ["auth", "me"] as const
  },
  users: {
    all: ["users"] as const,
    agents: ["users", "agents"] as const
  },
  fields: {
    all: ["fields"] as const,
    list: (filters: FieldFilters) => ["fields", "list", filters] as const,
    detail: (id: string) => ["fields", "detail", id] as const,
    updates: (id: string) => ["fields", "updates", id] as const
  },
  dashboard: (role: Role) => ["dashboard", role] as const
};
