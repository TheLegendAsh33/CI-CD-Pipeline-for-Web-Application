import type { NextFunction, Request, Response } from "express";

import { logger } from "../config/logger.js";

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    message: "Route not found",
    path: req.path
  });
}

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  void _next;

  logger.error(
    {
      err: error,
      requestId: req.id
    },
    "Unhandled application error"
  );

  res.status(500).json({
    message: "Internal server error",
    requestId: req.id
  });
}
