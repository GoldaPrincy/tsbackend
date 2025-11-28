import { Request, Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import {
  loginService,
  refreshTokenService,
  getMeService,
} from "../services/authService";

//user login creates token
export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const { user, accessToken, refreshToken } = await loginService({ email, password });

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    message: "Login successful",
    user: { name: user.name, email: user.email, role: user.role },
  });
});

//after access token expires refresh token is used to generate a new access token
export const refreshToken = asyncHandler((req: Request, res: Response) => {
  const refreshTokenCookie = req.cookies.refreshToken;
  const newAccessToken = refreshTokenService(refreshTokenCookie);

  res.cookie("accessToken", newAccessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });

  res.json({ message: "Token refreshed" });
});

//in logout access and refreshtoken are automatically cleared
export const logout = asyncHandler((req: Request, res: Response) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out" });
});

//checks token and returns currently logged-in user
export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const token = req.cookies.accessToken;
  const user = await getMeService(token);

  res.json({
    user: { name: user.name, email: user.email, role: user.role },
  });
});

