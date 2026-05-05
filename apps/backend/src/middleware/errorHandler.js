import { validationResult } from "express-validator";
import { env } from "../config/env.js";
import { ApiError } from "../utils/apiError.js";

export function validateRequest(req, _res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const message = errors
      .array()
      .map((error) => error.msg)
      .join(", ");

    throw new ApiError(422, message);
  }

  next();
}

export function notFound(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
}

export function errorHandler(error, _req, res, _next) {
  const isMongooseValidation = error.name === "ValidationError";
  const statusCode = error.statusCode || (isMongooseValidation ? 422 : 500);
  const message = isMongooseValidation
    ? Object.values(error.errors)
        .map((err) => err.message)
        .join(", ")
    : error.message || "Something went wrong";

  res.status(statusCode).json({
    message,
    ...(env.nodeEnv === "development" ? { stack: error.stack } : {})
  });
}
