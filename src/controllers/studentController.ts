import { Request, Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";

import {
  createStudentService,
  updateStudentService,
  deleteStudentService,
  getAllStudentsService,
  getStudentByIdService,
  studentLoginService,
 
} from "../services/studentService";

//admin and teacher create student
export const createStudent = asyncHandler(async (req: Request, res: Response) => {
  const { name, rollNo, className, email, password } = req.body;
  let imageUrl;
  if (req.file) {
    imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  }

  const student = await createStudentService({ name, rollNo, className, email, password, imageUrl });
  res.status(201).json(student);
});

//admin edit student details by id
export const updateStudent = asyncHandler(async (req: Request, res: Response) => {
  let imageUrl;
  if (req.file) {
    imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  } else if (req.body.existingImage) {
    imageUrl = req.body.existingImage;
  }

  const student = await updateStudentService(req.params.id, { ...req.body, imageUrl });
  res.json(student);
});

//student deleted by the admin by id
export const deleteStudent = asyncHandler(async (req: Request, res: Response) => {
  const student = await deleteStudentService(req.params.id);
  res.json({ message: "Student & User deleted successfully", student });
});

//admin can see all students details
export const getStudents = asyncHandler(async (req: Request, res: Response) => {
  const students = await getAllStudentsService();
  res.json(students);
});

//admin/teacher can view students attendance
export const getStudentAttendance = asyncHandler(async (req: Request, res: Response) => {
  const student = await getStudentByIdService(req.params.id);
  res.json(student);
});

//login user as student
export const studentLogin = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const { token, student } = await studentLoginService(email, password);

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.json({
    message: "Login successful",
    token,
    student,
  });
});





