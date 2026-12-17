// models/User.js
import mongoose from "mongoose";
import { isValidEmail, normalizeEmail } from "../utils/validate.js";

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: isValidEmail,
        message: "Please provide a valid email address.",
      },
    },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "user"], default: "user" },
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
  },
  { timestamps: true }
);

UserSchema.path("email").set(normalizeEmail);

export default mongoose.model("User", UserSchema);
