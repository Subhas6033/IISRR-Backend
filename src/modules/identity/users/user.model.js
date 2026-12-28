import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: ["Fullname is required", true],
      trim: true,
      minlenght: [2, "Fullname must be atleast 2 Characters"],
      maxlength: [50, "Fullname can't be over 50 characters"],
    },
    email: {
        
    }
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
