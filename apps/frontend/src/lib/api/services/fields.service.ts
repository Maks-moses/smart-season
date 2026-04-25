import { apiClient } from "../axios";
import type {
  AssignFieldPayload,
  CreateFieldPayload,
  CreateFieldUpdatePayload,
  Field,
  FieldFilters,
  FieldUpdate,
  UpdateFieldPayload
} from "../../types/api";

export async function getFields(filters: FieldFilters = {}) {
  try {
    const response = await apiClient.get<Field[]>("/fields", {
    params: filters
    });
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}

export async function getField(id: string) {
  try {
    const response = await apiClient.get<Field>(`/fields/${id}`);
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}

export async function createField(payload: CreateFieldPayload) {
  try {
    const response = await apiClient.post<Field>("/fields", payload);
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}

export async function updateField(id: string, payload: UpdateFieldPayload) {
  try {
    const response = await apiClient.patch<Field>(`/fields/${id}`, payload);
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}

export async function deleteField(id: string) {
  try {
    await apiClient.delete(`/fields/${id}`);
  } catch (error: unknown) {
    throw error;
  }
}

export async function assignField(id: string, payload: AssignFieldPayload) {
  try {
    const response = await apiClient.post<Field>(`/fields/${id}/assign`, payload);
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}

export async function getFieldUpdates(fieldId: string) {
  try {
    const response = await apiClient.get<FieldUpdate[]>(`/fields/${fieldId}/updates`);
    return response.data;
  } catch (error: unknown) {
    throw error
  }
}

export async function createFieldUpdate(
  fieldId: string,
  payload: CreateFieldUpdatePayload
) {
  try {
    const response = await apiClient.post<FieldUpdate>(`/fields/${fieldId}/updates`, payload);
    return response.data;
  } catch (error: unknown) {
    throw error;
  }
}
