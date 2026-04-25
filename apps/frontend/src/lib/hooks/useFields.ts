"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createField,
  deleteField,
  getFields
} from "../api/services/fields.service";
import type { CreateFieldPayload, FieldFilters } from "../types/api";
import { queryKeys } from "./query-keys";

export function useFields(filters: FieldFilters) {
  return useQuery({
    queryKey: queryKeys.fields.list(filters),
    queryFn: () => getFields(filters)
  });
}

export function useCreateField() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateFieldPayload) => createField(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.all });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    }
  });
}

export function useDeleteField() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fieldId: string) => deleteField(fieldId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.fields.all });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    }
  });
}
