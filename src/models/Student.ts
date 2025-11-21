import mongoose, { Schema, Document } from "mongoose";

export interface IStudent extends Document {
  name: string;
  rollNo: string;
  className: string;
  image?: string;
  user: mongoose.Types.ObjectId;  

}

const StudentSchema = new Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    className: { type: String, required: true },
    image: { type: String },
    email: { type: String, required: true, unique: true },

    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" ,required: true  }

  },
  { timestamps: true }
);

export default mongoose.model<IStudent>("Student", StudentSchema);
