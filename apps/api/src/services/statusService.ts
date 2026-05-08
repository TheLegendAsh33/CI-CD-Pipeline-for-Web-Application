import { env } from "../config/env.js";

export type ServiceHealth = {
  status: "ok";
  environment: string;
  version: string;
  uptimeSeconds: number;
  timestamp: string;
};

export type ServiceStatus = ServiceHealth & {
  readiness: "ready";
  memoryUsageMb: number;
  capabilities: string[];
};

export function getHealth(): ServiceHealth {
  return {
    status: "ok",
    environment: env.NODE_ENV,
    version: env.APP_VERSION,
    uptimeSeconds: Number(process.uptime().toFixed(0)),
    timestamp: new Date().toISOString()
  };
}

export function getStatus(): ServiceStatus {
  const heapUsed = process.memoryUsage().heapUsed / 1024 / 1024;

  return {
    ...getHealth(),
    readiness: "ready",
    memoryUsageMb: Number(heapUsed.toFixed(2)),
    capabilities: [
      "health-checks",
      "structured-logging",
      "ecs-ready-container",
      "cicd-demo-api"
    ]
  };
}

