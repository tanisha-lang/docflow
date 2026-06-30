import Document from "../models/Document.js";

// Create Document
export const createDocument = async (req, res) => {
  try {
    console.log(req.body);

    const title = req.body?.title || "Untitled Document";

    const document = await Document.create({
      title,
      content: "",
      owner: null,
    });

    res.status(201).json(document);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Documents
export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find().sort({
      updatedAt: -1,
    });

    res.json(documents);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Document
export const getDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.json(document);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Document (Title / Content / Sharing)
export const updateDocument = async (req, res) => {
  try {
    const { title, content, sharedWith } = req.body;

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    if (title !== undefined) document.title = title;
    if (content !== undefined) document.content = content;
    if (sharedWith !== undefined) document.sharedWith = sharedWith;

    await document.save();

    res.json(document);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Document
export const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.json({
      success: true,
      message: "Document deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};