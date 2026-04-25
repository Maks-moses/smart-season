export type Role = "ADMIN" | "FIELD_AGENT";

export type FieldStage = "PLANTED" | "GROWING" | "READY" | "HARVESTED";

export type FieldStatus = "ACTIVE" | "AT_RISK" | "COMPLETED";

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: Role;
}

export interface Field {
  id: string;
  name: string;
  location: string;
  cropType: string;
  plantedAt: string;
  expectedHarvestDate: string;
  currentStage: FieldStage;
  computedStatus: FieldStatus;
  lastActivityAt: string;
  createdAt: string;
  updatedAt: string;
  updatesCount: number;
  assignedAgent: Pick<User, "id" | "fullName" | "email"> | null;
}

export interface FieldUpdate {
  id: string;
  fieldId: string;
  note: string;
  stage: FieldStage | null;
  createdAt: string;
  author: Pick<User, "id" | "fullName" | "email">;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface CreateFieldPayload {
  name: string;
  location: string;
  cropType: string;
  plantedAt: string;
  expectedHarvestDate: string;
}

export interface UpdateFieldPayload {
  name?: string;
  location?: string;
  cropType?: string;
  plantedAt?: string;
  expectedHarvestDate?: string;
}

export interface AssignFieldPayload {
  assignedAgentId: string;
}

export interface CreateFieldUpdatePayload {
  note: string;
  stage?: FieldStage;
}

export interface FieldFilters {
  search?: string;
  stage?: FieldStage;
  status?: FieldStatus;
  assignedAgentId?: string;
}

export interface AdminDashboardResponse {
  totalFields: number;
  statusBreakdown: Record<FieldStatus, number>;
  recentUpdates: Array<{
    id: string;
    note: string;
    stage: FieldStage | null;
    createdAt: string;
    field: {
      id: string;
      name: string;
    };
    author: {
      id: string;
      fullName: string;
    };
  }>;
}

export interface AgentDashboardResponse {
  assignedFieldsCount: number;
  fieldsNeedingAttentionCount: number;
  statusBreakdown: Record<FieldStatus, number>;
  fieldsNeedingAttention: Array<{
    id: string;
    name: string;
    location: string;
    cropType: string;
    currentStage: FieldStage;
    computedStatus: FieldStatus;
    expectedHarvestDate: string;
    lastActivityAt: string;
  }>;
  recentAssignedUpdates: Array<{
    id: string;
    note: string;
    stage: FieldStage | null;
    createdAt: string;
    field: {
      id: string;
      name: string;
    };
  }>;
}
