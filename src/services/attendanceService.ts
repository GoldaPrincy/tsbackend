
import Attendance from "../models/Attendance";
import Student from "../models/Student";
import mongoose from "mongoose";
import { ApiError } from "../utils/apiError";


export const markAttendanceService = async (studentId: string, status: string, date: string) => {
  const student = await Student.findById(studentId);
  if (!student) throw new ApiError(404, "Student not found");

  const normalizedDate = new Date(date).toISOString().slice(0, 10);

  const record = await Attendance.findOneAndUpdate(
    { student: studentId, date: normalizedDate },
    { student: studentId, status, date: normalizedDate },
    { upsert: true, new: true }
  );

  return record;
};

export const getAttendanceByDateService = async (date: string) => {
  if (!date) throw new ApiError(400, "Date is required");

  const normalizedDate = new Date(date).toISOString().slice(0, 10);

  const records = await Attendance.find({ date: normalizedDate })
    .populate("student", "_id name rollNo");

  return records;
};


export const getAttendanceByUserIdService = async (studentId?: string) => {
  if (!studentId) throw new ApiError(400, "No student mapped to this user");

  const id = new mongoose.Types.ObjectId(studentId);

  const attendance = await Attendance.find({ student: id }).sort({ date: -1 });
  return attendance;
};


export const getStudentAttendanceService = async (studentId: string) => {
  const attendance = await Attendance.find({ student: studentId }).sort({ date: -1 });
  return attendance;
};
