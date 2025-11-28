import { ApiError } from "../utils/apiError";
import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let status = 500;
  let message = "Internal Server Error";

  // Custom ApiError
  if (err instanceof ApiError) {
    status = err.statusCode;
    message = err.message;
  }

  // Joi validation error
  if (err.isJoi) {
    status = 400;
    message = err.details.map((d: any) => d.message).join(", ");
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid ID format";
  }

  // MongoDB duplicate key 
  if (err.code === 11000) {
    status = 409;
    const field = Object.keys(err.keyValue);
    message = `${field} already exists`;
  }

  // JWT invalid
  if (err.name === "JsonWebTokenError") {
    status = 401;
    message = "Invalid token";
  }

  // JWT expired
  if (err.name === "TokenExpiredError") {
    status = 401;
    message = "Token expired";
  }

  return res.status(status).json({
    success: false,
    message,
  });
};
