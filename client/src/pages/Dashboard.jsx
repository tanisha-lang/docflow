import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import FileUpload from "../components/FileUpload";
import api from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);

  const loadDocuments = async () => {
    try {
      const res = await api.get("/documents");
      setDocuments(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const createDocument = async () => {
    try {
      const res = await api.post("/documents", {
        title: "Untitled Document",
      });

      navigate(`/document/${res.data._id}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">

        <div className="flex gap-4 mb-8">

          <button
            onClick={createDocument}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            + New Document
          </button>

          <FileUpload />

        </div>

        {documents.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <h2 className="text-2xl font-bold">
              No Documents Found
            </h2>

            <p className="text-gray-500 mt-2">
              Create your first document.
            </p>
          </div>
        ) : (
          documents.map((doc) => (
            <div
              key={doc._id}
              onClick={() => navigate(`/document/${doc._id}`)}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-5 mb-4 cursor-pointer"
            >
              <h2 className="text-xl font-bold">
                {doc.title}
              </h2>

              <p className="text-gray-500 mt-2">
                {new Date(doc.updatedAt).toLocaleString()}
              </p>
            </div>
          ))
        )}

      </div>
    </>
  );
};

export default Dashboard;