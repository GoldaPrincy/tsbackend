// import express from "express";
// import cors from "cors";
// import path from "path";
// import "express-async-errors";
// import authRoutes from "./routes/authRoutes";
// import studentRoutes from "./routes/studentRoutes";
// import attendanceRoutes from "./routes/attendanceRoutes";

// const app = express();
// app.use(cors());
// app.use(express.json());

// // serve uploads folder
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use("/api/auth", authRoutes);
// app.use("/api/students", studentRoutes);
// app.use("/api/attendance", attendanceRoutes);

// // basic error handler
// app.use((err: any, req: any, res: any, next: any) => {
//   console.error(err);
//   res.status(err.status || 500).json({ message: err.message || "Server error" });
// });

// export default app;

import express from "express";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes";
import authRoutes from "./routes/authRoutes";
import attendanceRoutes from "./routes/attendanceRoutes";
import path from "path";
import cookieParser from "cookie-parser";
import  { errorHandler }   from "./middleware/errorHandler";

const app = express();

app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/attendance", attendanceRoutes);

app.get("/", (req, res) => res.send("API is running 🚀"));


app.use(errorHandler);

export default app;
