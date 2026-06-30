import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import TextEditor from "../components/TextEditor";
import api from "../services/api";
import ExportButton from "../components/ExportButton";

const Editor = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [doc, setDoc] = useState(null);
    const [title, setTitle] = useState("");
    const [shareEmail, setShareEmail] = useState("");

    useEffect(() => {
        loadDocument();
    }, [id]);

    const loadDocument = async () => {
        try {
            const res = await api.get(`/documents/${id}`);
            setDoc(res.data);
            setTitle(res.data.title);
        } catch (err) {
            console.log(err);
        }
    };

    const updateTitle = async () => {
        try {
            await api.put(`/documents/${id}`, {
                title,
            });
        } catch (err) {
            console.log(err);
        }
    };

    const deleteDocument = async () => {
        if (!window.confirm("Delete this document?")) return;

        try {
            await api.delete(`/documents/${id}`);
            navigate("/");
        } catch (err) {
            console.log(err);
        }
    };

    const shareDocument = async () => {
        if (!shareEmail) return;

        try {
            await api.put(`/documents/${id}`, {
                sharedWith: [{ email: shareEmail }],
            });

            alert("Document Shared Successfully");
            setShareEmail("");
        } catch (err) {
            console.log(err);
        }
    };

    if (!doc) {
        return (
            <div className="h-screen flex items-center justify-center text-xl">
                Loading...
            </div>
        );
    }

    return (
        <>
            <Navbar />

            <div className="max-w-6xl mx-auto p-8">

                <div className="bg-white rounded-xl shadow p-6">

                    <div className="flex justify-between items-center mb-6 gap-4">

                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onBlur={updateTitle}
                            className="text-3xl font-bold w-full outline-none"
                        />

                        <div className="flex gap-2">
                            <ExportButton
                                title={title}
                                content={doc.content}
                            />

                            <button
                                onClick={deleteDocument}
                                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                            >
                                Delete
                            </button>
                        </div>

                    </div>

                    <div className="flex gap-3 mb-6">

                        <input
                            type="email"
                            placeholder="Share with email"
                            value={shareEmail}
                            onChange={(e) => setShareEmail(e.target.value)}
                            className="border px-4 py-2 rounded-lg w-80"
                        />

                        <button
                            onClick={shareDocument}
                            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                        >
                            Share
                        </button>

                    </div>

                    <TextEditor
                        documentId={id}
                        initialContent={doc.content}
                    />

                </div>

            </div>
        </>
    );
};

export default Editor;