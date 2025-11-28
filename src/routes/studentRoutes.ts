import { Router } from "express";
import * as studentController from "../controllers/studentController";
import { auth } from "../middleware/auth";
import { permit } from "../middleware/role";
import { upload } from "../utils/upload"; 

const router = Router();


router.post("/login", studentController.studentLogin);
//all authenticated users can accesss
router.get("/", auth, studentController.getStudents);

router.get("/:id", auth, studentController.getStudentAttendance);

//permit-that roles only access 
router.post( "/",auth,permit("admin", "teacher"),upload.single("image"),studentController.createStudent);

router.put("/:id",auth,permit("admin", "teacher"),upload.single("image"),studentController.updateStudent);

router.delete("/:id",auth,permit("admin", "teacher"),studentController.deleteStudent);

export default router;
