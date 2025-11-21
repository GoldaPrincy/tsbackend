import { Request, Response } from "express";
import Attendance from "../models/Attendance";
import Student from "../models/Student";

interface AuthRequest extends Request {
  user?: { _id: string; role: string };
}

export const getAttendanceByUserId = async (req: AuthRequest, res: Response) => {
  try {
    // Get logged-in user ID
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    // Find the student record linked to this user
    const student = await Student.findOne({ user: userId });
    if (!student) return res.status(404).json({ message: "Student not found" });

    // Find attendance for this student
    const attendance = await Attendance.find({ student: student._id }).sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Teacher/Admin marks attendance
export const markAttendance = async (req: Request, res: Response) => {
  try {
    const { studentId, status, date } = req.body;
    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });

    // Create or update attendance
    const normalizedDate = date ? new Date(date).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
    const record = await Attendance.findOneAndUpdate(
      { student: studentId, date: normalizedDate },
      { status },
      { upsert: true, new: true }
    );

    res.status(201).json({ message: "Attendance marked", record });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get attendance for all students by date (Admin view)
export const getAttendanceByDate = async (req: Request, res: Response) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ message: "Date is required" });

    const normalizedDate = new Date(date as string).toISOString().slice(0, 10);
    const records = await Attendance.find({ date: normalizedDate }).populate("student", "_id name rollNo");
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Student view their own attendance
export const getStudentAttendance = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const records = await Attendance.find({ student: id }).sort({ date: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
