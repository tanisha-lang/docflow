import fs from "fs";
import Document from "../models/Document.js";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const content = fs.readFileSync(req.file.path, "utf8");

    const document = await Document.create({
      title: req.file.originalname,
      content,
      owner: null,
    });

    fs.unlinkSync(req.file.path);

    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};