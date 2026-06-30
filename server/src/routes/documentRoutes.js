import express from "express";
import {
  createDocument,
  getDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
} from "../controllers/documentController.js";

const router = express.Router();

// Create Document
router.post("/", createDocument);

// Get All Documents
router.get("/", getDocuments);

// Get Single Document
router.get("/:id", getDocument);

// Update Title / Content
router.put("/:id", updateDocument);

// Delete Document
router.delete("/:id", deleteDocument);

export default router;