import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { ApiError } from "../utils/apiError";

export interface AuthRequest extends Request {
  user?: {
    _id: string;
    email: string;
    role: "admin" | "teacher" | "student";
    name: string;
    studentId?: string;
  };
}

//it verifies access token from cookies and attaches the logged-in user to req.user
export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      throw new ApiError(401, "Unauthorized: No token");
    }

    const payload = jwt.verify(
      token,
      process.env.ACCESS_SECRET!
    ) as { userId: string };

    const user = await User.findById(payload.userId).select("-password");

    if (!user) {
      throw new ApiError(401, "Unauthorized: Invalid user");
    }

    req.user = {
      _id: user._id.toString(),
      email: user.email,
      role: user.role as "admin" | "teacher" | "student",
      name: user.name,
      studentId: user.studentId?.toString(),
    };

    next();
  } catch (err) {
     next(err);
  }
};
