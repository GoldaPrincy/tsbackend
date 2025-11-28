// src/seed.ts
import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./config/db"; // adjust path if needed
import User from "./models/User";
import Student from "./models/Student";
import bcrypt from "bcryptjs";

const run = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentdb";
  await connectDB(uri);

  console.log("Dropping old data...");
  await User.collection.drop().catch(() => {});
  await Student.collection.drop().catch(() => {});
  // If you have Attendance model:
  await (await import("./models/Attendance")).default.collection.drop().catch(() => {});

  console.log("Seeding users...");

  const users = [
    { name: "Admin One", email: "admin1@example.com", password: "Admin@123", role: "admin" },
    { name: "Teacher One", email: "teacher1@example.com", password: "Teach@111", role: "teacher" },
    { name: "Teacher Two", email: "teacher2@example.com", password: "Teach@222", role: "teacher" },
    { name: "Student One", email: "student1@example.com", password: "Stud@101", role: "student" },
    { name: "Student Two", email: "student2@example.com", password: "Stud@202", role: "student" },
    { name: "Student Three", email: "student3@example.com", password: "Stud@303", role: "student" },
    { name: "Student Four", email: "student4@example.com", password: "Stud@404", role: "student" },
    { name: "Student Five", email: "student5@example.com", password: "Stud@505", role: "student" },
  ];

  for (const u of users) {
    const hashed = await bcrypt.hash(u.password, 10);
    await User.create({ name: u.name, email: u.email, password: hashed, role: u.role });
  }

  console.log("Seeding students...");

  const students = [
    { name: "Student One", rollNo: "R001", class: "10A" },
    { name: "Student Two", rollNo: "R002", class: "10A" },
    { name: "Student Three", rollNo: "R003", class: "10B" },
    { name: "Student Four", rollNo: "R004", class: "10B" },
    { name: "Student Five", rollNo: "R005", class: "10C" },
  ];

  await Student.insertMany(students);

  console.log("Seed complete. Test logins:");
  console.log("admin1@example.com / Admin@123");
  console.log("teacher1@example.com / Teach@111");
  console.log("teacher2@example.com / Teach@222");
  console.log("student1@example.com / Stud@101");
  process.exit(0);
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
