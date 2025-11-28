import Student from "../models/Student";
import User from "../models/User";
import bcrypt from "bcryptjs";
import { ApiError } from "../utils/apiError";
import { generateAccessToken } from "../utils/generateToken";

interface CreateStudentInput {
  name: string;
  rollNo: string;
  className: string;
  email: string;
  password: string;
  imageUrl?: string;
}

interface UpdateStudentInput {
  name?: string;
  rollNo?: string;
  className?: string;
  email?: string;
  password?: string;
  imageUrl?: string;
}




export const createStudentService = async (data: CreateStudentInput) => {
  const { name, rollNo, className, email, password, imageUrl } = data;

  //Check duplicate data
  const exists = await Student.findOne({ $or: [{ rollNo }, { email }] });
  if (exists) throw new ApiError(400, "Roll No or Email already exists");

  const student = await Student.create({ name, rollNo, className, email, password, imageUrl });

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hashedPassword,
    role: "student",
    studentId: student._id,
  });

  return student;
};

export const updateStudentService = async (id: string, data: UpdateStudentInput) => {
  const student = await Student.findById(id);
  if (!student) throw new ApiError(404, "Student not found");
   //update only the fields was changed
  student.name = data.name ?? student.name;
  student.rollNo = data.rollNo ?? student.rollNo;
  student.className = data.className ?? student.className;
  student.email = data.email ?? student.email;
  student.imageUrl = data.imageUrl ?? student.imageUrl;
  if (data.password) student.password = data.password;

  await student.save();

  // Update the User model
  const userUpdates: any = { name: student.name, email: student.email };
  if (data.password) userUpdates.password = await bcrypt.hash(data.password, 10);
  await User.findOneAndUpdate({ studentId: student._id }, userUpdates);

  return student;
};

//delete student by id 
export const deleteStudentService = async (id: string) => {
  const student = await Student.findByIdAndDelete(id);
  if (!student) throw new ApiError(404, "Student not found");

  await User.findOneAndDelete({ studentId: student._id });

  return student;
};

export const getAllStudentsService = async () => {
  return await Student.find().sort({ createdAt: -1 });
};

export const getStudentByIdService = async (id: string) => {
  const student = await Student.findById(id);
  if (!student) throw new ApiError(404, "Student not found");
  return student;
};

export const studentLoginService = async (email: string, password: string) => {
  const student = await Student.findOne({ email });
  if (!student) throw new ApiError(400, "Invalid email");

  const isMatch = await bcrypt.compare(password, student.password);
  if (!isMatch) throw new ApiError(400, "Invalid password");

  const token = generateAccessToken(student._id.toString());

  return { token, student };
};

