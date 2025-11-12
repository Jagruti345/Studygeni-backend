import File from "../models/file.model.js";
import cloudinary from "../config/cloudinary.js";

// Upload file
export const uploadFile = async (req, res) => {
  try {
    const { title, description, subject } = req.body;
    const createdBy = req.user?._id;

    if (!title || !description || !subject) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // Upload to Cloudinary
    const base64File = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    const uploadResult = await cloudinary.uploader.upload(base64File, {
      folder: "files",
      resource_type: "auto",
    });

    const newFile = await File.create({
      title,
      description,
      subject,
      fileUrl: uploadResult.secure_url, // ✅ Cloudinary URL
      createdBy,
    });

    res.status(201).json({
      success: true,
      message: "File uploaded successfully",
      file: newFile,
    });
  } catch (error) {
    console.error("File Upload Error:", error);
    res.status(500).json({
      success: false,
      message: "File upload failed",
      error: error.message,
    });
  }
};

// Get all files
export const getAllFiles = async (req, res) => {
  try {
    const files = await File.find();
    res.status(200).json({
      success: true,
      files,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get file by ID
export const getFileById = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      return res.status(404).json({ success: false, message: "File not found" });
    }
    res.status(200).json({
      success: true,
      file,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
