import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { getCurrentUser } from "@/lib/api/services/auth.service";
import { createTestQueryClient, TestQueryClientProvider } from "@/test/query-client";
import { useAuth } from "./useAuth";

vi.mock("@/lib/api/services/auth.service", () => ({
  getCurrentUser: vi.fn(),
  login: vi.fn(),
  logout: vi.fn()
}));

describe("useAuth", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("loads the current user from the auth service", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({
      id: "admin-1",
      fullName: "System Admin",
      email: "admin@smartseason.dev",
      role: "ADMIN"
    });

    const client = createTestQueryClient();

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => (
        <TestQueryClientProvider client={client}>{children}</TestQueryClientProvider>
      )
    });

    await waitFor(() => {
      expect(result.current.data?.email).toBe("admin@smartseason.dev");
    });
  });
});
