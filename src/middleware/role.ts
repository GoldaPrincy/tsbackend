import { Request, Response, NextFunction } from "express";

// Define what a User object looks like
interface User {
  id: string;
  role: "admin" | "teacher" | "student";
}

// Extend Express Request to include `user`
interface AuthenticatedRequest extends Request {
  user?: User;
}

// Role-based permission middleware
export const permit = (...allowed: User["role"][]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const { user } = req;

    if (!user || !allowed.includes(user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
};
