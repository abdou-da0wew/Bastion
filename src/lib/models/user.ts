import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  name: string;
  role: "user" | "admin";
  apiKey: string;
  quota: {
    maxFiles: number;
    maxStorageBytes: number;
    maxRequestsPerDay: number;
  };
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    apiKey: { type: String, required: true, unique: true, index: true },
    quota: {
      maxFiles: { type: Number, default: 1000 },
      maxStorageBytes: { type: Number, default: 500 * 1024 * 1024 },
      maxRequestsPerDay: { type: Number, default: 10000 },
    },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
