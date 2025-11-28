import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError";

interface User {
  id: string;
  role: "admin" | "teacher" | "student";
}


interface AuthenticatedRequest extends Request {
  user?: User;
}

export const permit = (...allowed: User["role"][]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const { user } = req;

    if (!user || !allowed.includes(user.role)) {
      return next(new ApiError(403, "Forbidden: You do not have permission"));
    }

    next();
  };
};
