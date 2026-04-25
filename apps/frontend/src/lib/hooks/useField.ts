"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  assignField,
  getField,
  updateField
} from "../api/services/fields.service";
import type { AssignFieldPayload, UpdateFieldPayload } from "../types/api";
import { queryKeys } from "./query-keys";

export function useField(id: string) {
  return useQuery({
    queryKey: queryKeys.fields.detail(id),
    queryFn: () => getField(id),
    enabled: Boolean(id)
  });
}

export function useUpdateField(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateFieldPayload) => updateField(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.detail(id) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.all });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    }
  });
}

export function useAssignField(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AssignFieldPayload) => assignField(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.detail(id) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.all });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    }
  });
}
