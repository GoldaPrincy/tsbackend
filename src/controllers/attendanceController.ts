
import { Request, Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { AuthRequest } from "../middleware/auth"; 
import * as attendanceService from "../services/attendanceService";

//teacher marking attendance
export const markAttendance = asyncHandler(async (req: Request, res: Response) => {
  const { studentId, status, date } = req.body;
  const record = await attendanceService.markAttendanceService(studentId, status, date);
  res.status(201).json({ message: "Attendance marked", record });
});

//admin gets student attendance by date
export const getAttendanceByDate = asyncHandler(async (req: Request, res: Response) => {
  const { date } = req.query;
  const records = await attendanceService.getAttendanceByDateService(date as string);
  res.json(records);
});

//student view their own attendance by their id
export const getAttendanceByUserId = asyncHandler(async (req: AuthRequest, res: Response) => {
  const attendance = await attendanceService.getAttendanceByUserIdService(req.user?.studentId);
  res.json(attendance);
});

//admin/teacher view any student attendance 
export const getStudentAttendance = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const attendance = await attendanceService.getStudentAttendanceService(id);
  res.json(attendance);
});
