import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User, { IUser } from "../models/User";
import dotenv from "dotenv";
dotenv.config();

// Define what user info will be attached to req
interface AuthUser {
  _id: string;
  email: string;
  role: "admin" | "teacher" | "student";
  name: string;
}

// Extend Express Request to include user
interface AuthRequest extends Request {
  user?: AuthUser;
}

export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer "))
      return res.status(401).json({ message: "Unauthorized" });

    const token = header.split(" ")[1];
    const secret = process.env.JWT_SECRET!;
    
    const payload = jwt.verify(token, secret) as { id: string };

    // Find user and exclude password
    const user = await User.findById(payload.id).select("-password");
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    // Attach typed user to req
    req.user = {
      _id: user._id.toString(),
      email: user.email,
      role: user.role as "admin" | "teacher" | "student",
      name: user.name
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
