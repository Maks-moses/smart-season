import { apiClient } from "./axios";

describe("apiClient", () => {
  it("sends credentials with every request", () => {
    expect(apiClient.defaults.withCredentials).toBe(true);
  });

  it("uses JSON requests by default", () => {
    expect(apiClient.defaults.headers["Content-Type"]).toBe("application/json");
  });
});
