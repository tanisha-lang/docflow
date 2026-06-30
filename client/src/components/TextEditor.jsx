import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import api from "../services/api";

const TextEditor = ({ documentId, initialContent }) => {
  const editor = useEditor({
    extensions: [StarterKit, Underline],

    content: initialContent || "<p>Start Writing...</p>",

    onUpdate: ({ editor }) => {
      saveDocument(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && initialContent) {
      editor.commands.setContent(initialContent);
    }
  }, [editor, initialContent]);

  const saveDocument = async (content) => {
    try {
      await api.put(`/documents/${documentId}`, {
        content,
      });
    } catch (err) {
      console.log(err);
    }
  };

  if (!editor) return null;

  return (
    <div>

      <div className="sticky top-0 z-10 bg-white border rounded-lg p-3 flex gap-2 flex-wrap mb-6 shadow">

        <button
          className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200"
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <b>B</b>
        </button>

        <button
          className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200"
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <i>I</i>
        </button>

        <button
          className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <u>U</u>
        </button>

        <button
          className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          • List
        </button>

        <button
          className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          1. List
        </button>

      </div>

      <div className="bg-white rounded-xl shadow p-8 min-h-[600px]">

        <EditorContent editor={editor} />

      </div>

    </div>
  );
};

export default TextEditor;