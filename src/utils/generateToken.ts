import jwt, { SignOptions, Secret } from "jsonwebtoken";

export const generateToken = (userId: string, role: string): string => {
  const secret: Secret | undefined = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET not set in .env");

  const payload = { id: userId, role };

  // Cast expiresIn to correct StringValue type
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN ?? "7d") as `${number}${"s" | "m" | "h" | "d" | "w"}`,
  };

  return jwt.sign(payload, secret, options);
};
