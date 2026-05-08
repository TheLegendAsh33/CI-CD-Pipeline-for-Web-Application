import request from "supertest";
import { describe, expect, it } from "vitest";

import { app } from "../app.js";

describe("API health routes", () => {
  it("returns a healthy status payload", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: "ok"
    });
    expect(response.body).toHaveProperty("version");
  });

  it("returns portfolio service details", async () => {
    const response = await request(app).get("/api/status");

    expect(response.status).toBe(200);
    expect(response.body.readiness).toBe("ready");
    expect(response.body.capabilities).toContain("structured-logging");
  });

  it("returns readiness information", async () => {
    const response = await request(app).get("/ready");

    expect(response.status).toBe(200);
    expect(response.body.readiness).toBe("ready");
  });

  it("serves the portfolio message endpoint", async () => {
    const response = await request(app).get("/api/message");

    expect(response.status).toBe(200);
    expect(response.body.title).toContain("CI/CD");
  });

  it("returns a typed 404 response for unknown routes", async () => {
    const response = await request(app).get("/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Route not found");
  });

  it("handles application errors consistently", async () => {
    const response = await request(app).get("/api/test/error");

    expect(response.status).toBe(500);
    expect(response.body.message).toBe("Internal server error");
    expect(response.body).toHaveProperty("requestId");
  });
});
