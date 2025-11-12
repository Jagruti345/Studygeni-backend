import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "File title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "File description is required"],
      trim: true,
    },
    subject: {
      type: String,
      required: [true, "File subject is required"],
      trim: true,
    },
    fileUrl: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: String,
    }
  },
  { timestamps: true }
);

const File = mongoose.model("File", fileSchema);

export default File;