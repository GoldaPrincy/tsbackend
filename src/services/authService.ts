import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { ApiError } from "../utils/apiError";

interface LoginInput {
  email: string;
  password: string;
}

interface JwtPayload {
  userId: string;
}


export const loginService = async ({ email, password }: LoginInput) => {
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(404, "User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new ApiError(400, "Wrong password");

  const accessToken = jwt.sign(
    { userId: user._id },
    process.env.ACCESS_SECRET!,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.REFRESH_SECRET!,
    { expiresIn: "7d" }
  );

  return { user, accessToken, refreshToken };
};

// Refresh token service
export const refreshTokenService = (token: string) => {
  if (!token) throw new ApiError(401, "No refresh token");

  const decoded = jwt.verify(token, process.env.REFRESH_SECRET!) as JwtPayload;

  const newAccessToken = jwt.sign(
    { userId: decoded.userId },
    process.env.ACCESS_SECRET!,
    { expiresIn: "15m" }
  );

  return newAccessToken;
};

// Get current user service
export const getMeService = async (token: string) => {
  if (!token) throw new ApiError(401, "No token");

  const decoded = jwt.verify(token, process.env.ACCESS_SECRET!) as JwtPayload;

  const user = await User.findById(decoded.userId).select("-password");
  if (!user) throw new ApiError(404, "User not found");

  return user;
};
