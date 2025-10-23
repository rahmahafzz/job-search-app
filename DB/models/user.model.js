import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    firstName: { type: String, min: 3, max: 20, required: true },
    lastName: { type: String, min: 3, max: 20, required: true },
    email: { type: String, required: true, unique: true },
    recoveryEmail: { type: String, required: true },
    password: { type: String, min: 8, max: 30, required: true },
    DOB: { type: Date, required: true },
    mobileNumber: { type: String, unique: true, required: true },
    role: { type: String, enum: ["User", "Company_HR"], default: "User" },
    status: { type: String, enum: ["online", "offline"], default: "offline" },
    isConfirmed: {
      type: Boolean,
      default: false,
    },
    forgetCode: { type: String },
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Adding a virtual field for the username
userSchema
  .virtual("userName", { ref: "User", localField:"_id", foreignField: "_id" })
  .get(function () {
    return this.firstName.toLowerCase() + "_" + this.lastName.toLowerCase();
  });

export const User = model("User", userSchema);
