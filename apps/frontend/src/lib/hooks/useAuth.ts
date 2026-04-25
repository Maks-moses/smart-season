"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCurrentUser, login, logout } from "../api/services/auth.service";
import type { LoginPayload } from "../types/api";
import { queryKeys } from "./query-keys";

export function useAuth() {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: getCurrentUser,
    retry: false
  });
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.auth.me, user);
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard("ADMIN") });
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard("FIELD_AGENT") });
    }
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: queryKeys.auth.all });
      queryClient.removeQueries({ queryKey: queryKeys.fields.all });
      queryClient.removeQueries({ queryKey: queryKeys.dashboard("ADMIN") });
      queryClient.removeQueries({ queryKey: queryKeys.dashboard("FIELD_AGENT") });
    }
  });
}
