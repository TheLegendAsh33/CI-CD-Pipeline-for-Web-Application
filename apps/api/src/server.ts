import { createServer } from "node:http";

import { app } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

const server = createServer(app);

server.listen(env.PORT, () => {
  logger.info({ port: env.PORT }, "API server is listening");
});

function shutdown(signal: string): void {
  logger.info({ signal }, "Graceful shutdown started");

  server.close((error) => {
    if (error) {
      logger.error({ err: error }, "Graceful shutdown failed");
      process.exit(1);
    }

    logger.info("HTTP server closed successfully");
    process.exit(0);
  });

  setTimeout(() => {
    logger.error("Shutdown timeout reached");
    process.exit(1);
  }, 10000).unref();
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => shutdown(signal));
}

