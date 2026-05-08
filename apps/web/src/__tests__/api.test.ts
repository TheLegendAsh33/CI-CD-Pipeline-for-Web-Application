import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchStatus } from "../lib/api";

describe("fetchStatus", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns parsed API status data", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          status: "ok",
          readiness: "ready",
          environment: "development",
          version: "dev-1",
          uptimeSeconds: 12,
          timestamp: "2026-01-01T00:00:00.000Z",
          memoryUsageMb: 12.5,
          capabilities: ["health-checks"]
        })
      } as Response)
    );

    await expect(fetchStatus()).resolves.toMatchObject({
      status: "ok",
      environment: "development"
    });
  });

  it("throws when the API returns an error status", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503
      } as Response)
    );

    await expect(fetchStatus()).rejects.toThrow("Unable to load status: 503");
  });
});
