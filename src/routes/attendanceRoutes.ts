import { Router } from "express";
import * as attendanceController from "../controllers/attendanceController";
import { auth } from "../middleware/auth";
import { permit } from "../middleware/role";


const router = Router();

router.post("/", auth, permit("teacher", "admin"), attendanceController.markAttendance);

router.get("/by-date", auth, permit("teacher", "admin"), attendanceController.getAttendanceByDate);

router.get("/me", auth, attendanceController.getAttendanceByUserId);



router.get("/student/:id", auth, permit("admin"), attendanceController.getStudentAttendance);



export default router;
