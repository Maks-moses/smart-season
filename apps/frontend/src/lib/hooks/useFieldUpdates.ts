"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createFieldUpdate,
  getFieldUpdates
} from "../api/services/fields.service";
import type { CreateFieldUpdatePayload } from "../types/api";
import { queryKeys } from "./query-keys";

export function useFieldUpdates(fieldId: string) {
  return useQuery({
    queryKey: queryKeys.fields.updates(fieldId),
    queryFn: () => getFieldUpdates(fieldId),
    enabled: Boolean(fieldId)
  });
}

export function useCreateFieldUpdate(fieldId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateFieldUpdatePayload) => createFieldUpdate(fieldId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.updates(fieldId) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.detail(fieldId) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.all });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    }
  });
}
