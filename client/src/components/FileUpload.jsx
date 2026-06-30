import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const FileUpload = () => {
  const fileRef = useRef(null);
  const navigate = useNavigate();

  const [uploading, setUploading] = useState(false);

  const uploadFile = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [".txt", ".md"];
    const extension = file.name.substring(file.name.lastIndexOf("."));

    if (!allowedTypes.includes(extension.toLowerCase())) {
      alert("Only .txt and .md files are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);

      const res = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate(`/document/${res.data._id}`);
    } catch (err) {
      console.error(err);
      alert("File upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <>
      <input
        ref={fileRef}
        type="file"
        accept=".txt,.md"
        hidden
        onChange={uploadFile}
      />

      <button
        onClick={() => fileRef.current.click()}
        disabled={uploading}
        className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-5 py-3 rounded-lg font-semibold"
      >
        {uploading ? "Uploading..." : "Upload File"}
      </button>
    </>
  );
};

export default FileUpload;