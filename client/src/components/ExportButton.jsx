const ExportButton = ({ title, content }) => {
  const exportHTML = () => {
    const blob = new Blob([content], { type: "text/html" });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `${title || "document"}.html`;

    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={exportHTML}
      className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
    >
      Export HTML
    </button>
  );
};

export default ExportButton;