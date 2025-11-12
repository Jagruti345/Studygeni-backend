import express from "express";
import {
  uploadFile,
  getAllFiles,
  getFileById,
} from "../controllers/file.controller.js";
import { upload } from "../middlewares/upload.middleware.js";
import { protectRoute } from "../middlewares/auth.middleware.js"; // no admin check needed, adjust if required

const router = express.Router();

// Upload a file
router.post(
  "/upload",
  protectRoute,
  upload.single("file"), // "file" is the field name in the form
  uploadFile
);

// Get all files
router.get("/", protectRoute, getAllFiles);

// Get file by ID
router.get("/:id", protectRoute, getFileById);

export default router;
