import { Request, Response } from "express";
import User from "../models/User";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken";

// REGISTER
//export const register = async (req: Request, res: Response) => {
  //try {
    //const { name, email, password, role } = req.body;

    // Check existing user
    //const exists = await User.findOne({ email });
    //if (exists) {
      //return res.status(400).json({ message: "Email already exists" });
    //}

    // Hash password
    //const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    //const user = await User.create({
      //name,
     // email,
      //password: hashedPassword,
     // role,
   // });

    //res.status(201).json({ message: "User registered successfully", user });
  //} catch (error) {
    //res.status(500).json({ message: "Server error", error });
  //}
//};

// LOGIN
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Wrong password" });

  const token = generateToken(user._id.toString(), user.role);

  res.json({ user, token });
};
