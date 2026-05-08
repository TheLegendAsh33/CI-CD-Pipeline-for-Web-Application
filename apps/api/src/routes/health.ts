import { Router } from "express";

import { getHealth, getStatus } from "../services/statusService.js";

export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  res.status(200).json(getHealth());
});

healthRouter.get("/ready", (_req, res) => {
  res.status(200).json({
    readiness: "ready",
    timestamp: new Date().toISOString()
  });
});

healthRouter.get("/api/status", (_req, res) => {
  res.status(200).json(getStatus());
});

