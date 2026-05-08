import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { StatusCard } from "../components/StatusCard";

describe("StatusCard", () => {
  it("renders the service status details", () => {
    const onRefresh = vi.fn();

    render(
      <StatusCard
        error={null}
        isLoading={false}
        onRefresh={onRefresh}
        status={{
          status: "ok",
          readiness: "ready",
          environment: "production",
          version: "1.0.1",
          uptimeSeconds: 123,
          timestamp: "2026-01-01T00:00:00.000Z",
          memoryUsageMb: 42.5,
          capabilities: ["health-checks"]
        }}
      />
    );

    expect(screen.getByText("Application status")).toBeInTheDocument();
    expect(screen.getByText("production")).toBeInTheDocument();
    expect(screen.getByText("1.0.1")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });
});

