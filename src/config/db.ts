import mongoose from "mongoose";
import { ApiError } from "../utils/apiError";

export const connectDB = async (uri: string) => {
  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected");
  } catch (error: any) {
    
    throw new ApiError(500, `MongoDB connection error: ${error.message}`);
  }
};
