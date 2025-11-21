import { Router } from "express";
import * as studentController from "../controllers/studentController";
import { auth } from "../middleware/auth";
import { permit } from "../middleware/role";
import { validate } from "../middleware/validate";

import { createStudentSchema } from "../validation/studentValidation";

const router = Router();

router.get("/", auth, studentController.getStudents);
router.get("/:id", auth, studentController.getStudentAttendance);


// Admin and teacher can create/update/delete
router.post("/", auth, permit("admin", "teacher"), studentController.upload.single("photo"), validate(createStudentSchema), studentController.createStudent);
router.put("/:id", auth, permit("admin", "teacher"), studentController.upload.single("photo"), validate(createStudentSchema),studentController.updateStudent);
router.delete("/:id", auth, permit("admin", "teacher"), studentController.deleteStudent);

export default router;
