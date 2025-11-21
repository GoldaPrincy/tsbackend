import { Router } from "express";
import * as attendanceController from "../controllers/attendanceController";
import { auth } from "../middleware/auth";
import { permit } from "../middleware/role";
import { validate } from "../middleware/validate";
import { createAttendanceSchema } from "../validation/attendanceValidation";

const router = Router();


router.post("/", auth, permit("teacher","admin"), validate(createAttendanceSchema), attendanceController.markAttendance);

router.get("/by-date", auth, permit("teacher","admin"), attendanceController.getAttendanceByDate);

router.get("/me", auth, attendanceController.getAttendanceByUserId);

export default router;
