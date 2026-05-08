import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import type { IncomingMessage } from "node:http";
import { pinoHttp } from "pino-http";

import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { healthRouter } from "./routes/health.js";

export const app = express();

app.disable("x-powered-by");

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);
app.use(
  cors({
    origin: env.CORS_ORIGIN
  })
);
app.use(express.json());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 500,
    standardHeaders: true,
    legacyHeaders: false
  })
);
app.use(
  pinoHttp({
    logger,
    genReqId: (req: IncomingMessage) =>
      req.headers["x-request-id"]?.toString() ?? crypto.randomUUID()
  })
);

app.use(healthRouter);

app.get("/api/message", (_req, res) => {
  res.status(200).json({
    title: "Production-ready CI/CD demo",
    description:
      "This service is prepared for containerized deployment with GitHub Actions and AWS ECS."
  });
});

if (env.NODE_ENV === "test") {
  app.get("/api/test/error", () => {
    throw new Error("Synthetic test error");
  });
}

app.use(notFoundHandler);
app.use(errorHandler);
