import dotenv from "dotenv";
dotenv.config(); 

import app from "./app";
import { connectDB } from "./config/db";
import { ApiError } from "./utils/apiError";

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI!; 

const startServer = async () => {
  try {
    await connectDB(MONGO_URI);

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {

    if (error instanceof ApiError) {
      console.error("❌ Startup Error:", error.message);
    } else {
      console.error("❌ Startup Error:", error);
    }

    process.exit(1);
  }
}

startServer();

