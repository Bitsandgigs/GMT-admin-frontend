import React, { useState, useContext, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

interface UploadedFile {
  name: string;
  file: File;
  url: string;
}

const AddCategory: React.FC = () => {
  const [categoryName, setCategoryName] = useState<string>("");
  const [categoryImage, setCategoryImage] = useState<UploadedFile | null>(null);
  const [pdfFile, setPdfFile] = useState<UploadedFile | null>(null);
  const [reminderCard, setReminderCard] = useState<UploadedFile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();
  const { getAuthHeaders } = useContext(AuthContext);

  // Handle file upload preview
  const handleFileUpload = (
    e: ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<UploadedFile | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setFile({ name: file.name, file, url: fileURL });
    }
  };

  // Handle submit to API
  const handleSubmit = async () => {
    if (!categoryName.trim()) {
      alert("Please enter a category name.");
      return;
    }

    if (!categoryImage) {
      alert("Please upload a category image.");
      return;
    }

    setLoading(true);

    try {
    const formData = new FormData();

    // ✅ Append name
    formData.append("name", categoryName);

    // ✅ Append category image file
    if (categoryImage?.file) {
      formData.append("image", categoryImage.file, categoryImage.name);
    }

    // ✅ Append optional PDF
    if (pdfFile?.file) {
      formData.append("add_pdf", pdfFile.file, pdfFile.name);
    }

    // ✅ Append optional reminder card
    if (reminderCard?.file) {
      formData.append("reminder_file", reminderCard.file, reminderCard.name);
    }


  // ✅ Get Authorization header only
    const headers = getAuthHeaders();
    // ⚠️ Remove "Content-Type" if present — this breaks FormData
    if ("Content-Type" in headers) {
      delete headers["Content-Type"];
    }
    

    const response = await fetch(
      "https://api.gmtherapeutics.com/category", {
        method: "POST",
        headers: headers,
        body: formData,
      }
    );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to add category");
      }

      const result = await response.json();
      console.log("✅ Category created successfully:", result);

      alert("Category created successfully!");
      navigate("/admin/category");
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Error creating category. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 font-Inter bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Create Category</h1>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`${
            loading ? "bg-gray-400" : "bg-black hover:bg-gray-800"
          } text-white px-6 py-2 rounded-md transition`}
        >
          {loading ? "Saving..." : "Save Category"}
        </button>
      </div>

      {/* Information Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Information</h2>

        {/* Category Image */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Category Image</label>
          <div className="flex items-center gap-4">
            <label className="flex flex-col items-center justify-center w-32 h-32 border-2 border-dashed border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
              {categoryImage ? (
                <img
                  src={categoryImage.url}
                  alt="Category"
                  className="w-full h-full object-cover rounded-md"
                />
              ) : (
                <span className="text-gray-500 text-sm">+ Upload</span>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e, setCategoryImage)}
              />
            </label>
          </div>
        </div>

        {/* Category Name */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Category Name</label>
          <input
            type="text"
            placeholder="Enter category name"
            maxLength={25}
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-gray-600"
          />
          <div className="text-right text-xs text-gray-500 mt-1">
            {categoryName.length}/25
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Documents</h2>

        {/* PDF Upload */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Add PDF</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => handleFileUpload(e, setPdfFile)}
          />
          {pdfFile && (
            <p className="text-sm text-gray-600 mt-2">Uploaded: {pdfFile.name}</p>
          )}
        </div>

        {/* Reminder Card Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Reminder Card</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileUpload(e, setReminderCard)}
          />
          {reminderCard && (
            <img
              src={reminderCard.url}
              alt="Reminder Card"
              className="w-40 mt-2 rounded-md border"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AddCategory;
