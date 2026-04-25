import { renderHook } from "@testing-library/react";
import { act } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFieldUpdate, getFieldUpdates } from "@/lib/api/services/fields.service";
import { createTestQueryClient, TestQueryClientProvider } from "@/test/query-client";
import { queryKeys } from "./query-keys";
import { useCreateFieldUpdate } from "./useFieldUpdates";

vi.mock("@/lib/api/services/fields.service", () => ({
  createFieldUpdate: vi.fn(),
  getFieldUpdates: vi.fn()
}));

describe("useCreateFieldUpdate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("invalidates related field queries after a successful mutation", async () => {
    vi.mocked(createFieldUpdate).mockResolvedValue({
      id: "update-1",
      fieldId: "field-1",
      note: "Crop is progressing well",
      stage: "READY",
      createdAt: "2026-04-23T10:00:00.000Z",
      author: {
        id: "agent-1",
        fullName: "Field Agent",
        email: "agent@smartseason.dev"
      }
    });

    vi.mocked(getFieldUpdates).mockResolvedValue([]);

    const client = createTestQueryClient();
    const invalidateSpy = vi
      .spyOn(client, "invalidateQueries")
      .mockResolvedValue(undefined as never);

    const { result } = renderHook(() => useCreateFieldUpdate("field-1"), {
      wrapper: ({ children }) => (
        <TestQueryClientProvider client={client}>{children}</TestQueryClientProvider>
      )
    });

    await act(async () => {
      await result.current.mutateAsync({
        note: "Crop is progressing well",
        stage: "READY"
      });
    });

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: queryKeys.fields.updates("field-1")
    });
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: queryKeys.fields.detail("field-1")
    });
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: queryKeys.fields.all
    });
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["dashboard"]
    });
  });
});
