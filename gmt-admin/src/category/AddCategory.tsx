import React, { useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";

interface UploadedFile {
  name: string;
  url: string;
}

const AddCategory: React.FC = () => {
  const [categoryName, setCategoryName] = useState<string>("");

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [categoryOrder, setCategoryOrder] = useState<string>("");
  const [categoryImage, setCategoryImage] = useState<UploadedFile | null>(null);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [bannerImage, setBannerImage] = useState<UploadedFile | null>(null);
  const [pdfFile, setPdfFile] = useState<UploadedFile | null>(null);
  const [reminderCard, setReminderCard] = useState<UploadedFile | null>(null);

  const navigate = useNavigate();

  // Generic file upload handler
  const handleFileUpload = (
    e: ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<UploadedFile | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setFile({ name: file.name, url: fileURL });
    }
  };

  const handleSubmit = () => {
    console.log({
      categoryName,
      categoryOrder,
      categoryImage,
      bannerImage,
      pdfFile,
      reminderCard,
    });
    // Redirect back to category list after saving
    navigate("/admin/category");
  };

  return (
    <div className="p-8 font-Inter bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Create Category</h1>
        <button
          onClick={handleSubmit}
          className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
        >
          Save Category
        </button>
      </div>

      {/* Info Section */}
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

        {/* Category Order */}
        {/* <div>
          <label className="block text-sm font-medium mb-2">Category Order</label>
          <select
            value={categoryOrder}
            onChange={(e) => setCategoryOrder(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-gray-600"
          >
            <option value="">Select your Category order</option>
            <option value="1">1 (Top)</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div> */}
      </div>

      {/* Banner Section */}
      {/* <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-lg font-semibold mb-2">Banner</h2>
        <p className="text-sm text-gray-500 mb-4">
          Add a banner at the top of the product listing
        </p>

        <label className="flex flex-col items-center justify-center w-full border-2 border-dashed border-gray-300 rounded-md py-12 cursor-pointer hover:bg-gray-50">
          {bannerImage ? (
            <img
              src={bannerImage.url}
              alt="Banner"
              className="max-h-48 object-cover rounded-md"
            />
          ) : (
            <>
              <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md mb-2">
                Add image
              </button>
              <p className="text-xs text-gray-500">
                Recommended size (1296px × 236px)
              </p>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileUpload(e, setBannerImage)}
          />
        </label>
      </div> */}

      {/* PDF and Reminder Card */}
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
