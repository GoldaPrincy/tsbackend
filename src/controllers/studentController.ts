import { Request, Response } from "express";
import Student, { IStudent } from "../models/Student";
import multer from "multer";
import path from "path";
import fs from "fs";



// ---------------- Multer setup ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "uploads"));

  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

export const upload = multer({ storage });

// ---------------- Extend Request type for Multer ----------------
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

// ---------------- Controller functions ----------------

export const createStudent = async (req: MulterRequest, res: Response) => {
  try {
    const { name, rollNo, className, image } = req.body;
    const file = req.file;
    const imagePath = file ? `uploads/${file.filename}` : image;

    // Check for duplicate rollNo
    const exists = await Student.findOne({ rollNo });
    if (exists) return res.status(400).json({ message: "Roll already exists" });

    // Create student
    const student = await Student.create({ name, rollNo, className, image: imagePath });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
    
  }
};
;

// Update a student
export const updateStudent = async (req: MulterRequest, res: Response) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    const file = req.file;
    if (file) {
      if (student.image) fs.unlink(path.join(__dirname, "..", student.image), () => {});
      student.image = `uploads/${file.filename}`;
    }

    student.name = req.body.name ?? student.name;
    student.rollNo = req.body.rollNo ?? student.rollNo;
    student.className = req.body.className ?? student.className;

    await student.save();
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all students
export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get one student
export const getStudentAttendance = async (req: Request, res: Response) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully", student });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

