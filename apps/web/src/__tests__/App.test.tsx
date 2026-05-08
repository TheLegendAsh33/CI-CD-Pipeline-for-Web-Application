import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import App from "../App";

const fetchMock = vi.fn();

describe("App", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "ok",
        readiness: "ready",
        environment: "production",
        version: "1.2.3",
        uptimeSeconds: 321,
        timestamp: "2026-01-01T00:00:00.000Z",
        memoryUsageMb: 55.1,
        capabilities: ["structured-logging", "ecs-ready-container"]
      })
    } as Response);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    fetchMock.mockReset();
  });

  it("renders the portfolio dashboard with API data", async () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /ship a web application through a complete ci\/cd pipeline/i
      })
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("production")).toBeInTheDocument();
    });

    expect(screen.getByText("1.2.3")).toBeInTheDocument();
    expect(screen.getByText("structured-logging")).toBeInTheDocument();
  });

  it("recovers from a failed refresh", async () => {
    fetchMock
      .mockRejectedValueOnce(new Error("Unable to load status: 503"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          status: "ok",
          readiness: "ready",
          environment: "development",
          version: "2.0.0",
          uptimeSeconds: 22,
          timestamp: "2026-01-01T00:00:00.000Z",
          memoryUsageMb: 18.5,
          capabilities: ["health-checks"]
        })
      } as Response);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Unable to load status: 503")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));

    await waitFor(() => {
      expect(screen.getByText("development")).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
