import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcryptjs";

export interface IStudent extends Document {
  name: string;
  rollNo: string;
  className: string;
  email: string;
  password: string;
  imageUrl?: string;  
}

const studentSchema = new Schema<IStudent>(
  {
    name: { type: String,index: true, required: true },
    rollNo: { type: String, required: true, index:true,unique: true },
    className: { type: String, required: true },
    email: { type: String, required: true, unique: true ,index: true},
    password: { type: String, required: true },
    imageUrl: { type: String },   
  },
  { timestamps: true }
);

// Hash password
studentSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

studentSchema.index({ email: 1, rollNo: 1 ,name: 1});

export default mongoose.model<IStudent>("Student", studentSchema);
