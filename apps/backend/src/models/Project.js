import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Project name is required"],
      trim: true,
      minlength: [2, "Project name must be at least 2 characters"],
      maxlength: [120, "Project name cannot exceed 120 characters"]
    },
    description: {
      type: String,
      trim: true,
      maxlength: [800, "Project description cannot exceed 800 characters"]
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  { timestamps: true }
);

projectSchema.index({ owner: 1, name: 1 });
projectSchema.index({ members: 1 });

export const Project = mongoose.model("Project", projectSchema);
