import dotenv from "dotenv";
dotenv.config(); // MUST be first

import app from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI!; // from .env

connectDB(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
