import { Schema, model } from "mongoose";

const applicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userTechSkills: [{ type: String }],
    userSoftSkills: [{ type: String }],
    userResume: {
      url: {
        type: String,
        required: true,
      },
      id: {
        type: String,
        required: true,
      },
    }, // Assuming a public URL 
  },
  { timestamps: true }
);

export const Application = model("Application", applicationSchema);
