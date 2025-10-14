import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";

const API_BASE_URL = "https://api.gmtherapeutics.com";

interface Category {
  id: number;
  name: string;
  image: string;
  add_pdf?: string | null;
  reminder_file?: string | null;
}

const EditCategory: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getAuthHeaders } = useContext(AuthContext);

  const [category, setCategory] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [pdf, setPdf] = useState<File | null>(null);
  const [reminderFile, setReminderFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch category data
useEffect(() => {
  const fetchCategory = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/category/${id}`, {
        headers: getAuthHeaders(),
      });
      setCategory(response.data);
      setName(response.data.name);
    } catch (error) {
      toast.error("Failed to load category data");
      console.error(error);
    }
  };

  fetchCategory();
}, [id]);


  // ✅ Handle update
const handleUpdate = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  const formData = new FormData();

  // ✅ Only append if the field has changed
  if (name && name !== category?.name) {
    formData.append("name", name);
  }

  if (image) formData.append("image", image);
  if (pdf) formData.append("add_pdf", pdf);
  if (reminderFile) formData.append("reminder_file", reminderFile);

  // ✅ Check if nothing was modified
  if (formData.entries().next().done) {
    toast("No changes detected!");
    setLoading(false);
    return;
  }

  try {
    await axios.patch(`${API_BASE_URL}/category/${id}`, formData, {
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "multipart/form-data",
      },
    });

    toast.success("Category updated successfully!");
    navigate("/admin/category");
  } catch (error) {
    toast.error("Error updating category");
    console.error(error);
  } finally {
    setLoading(false);
  }
};


  // ✅ Handle delete
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/category/${id}`, {
        headers: getAuthHeaders(),
      });
      toast.success("Category deleted successfully!");
      navigate("/admin/category");
    } catch (error) {
      toast.error("Failed to delete category");
      console.error(error);
    }
  };

  if (!category) return <div className="text-center mt-10">Loading category...</div>;

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Edit Category</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        {/* Category Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Current Image */}
        {category.image && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Image</label>
            <img src={category.image} alt="Category" className="w-32 h-32 object-cover rounded-md border" />
          </div>
        )}

        {/* Upload New Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Update Image</label>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        </div>

        {/* Add PDF */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Upload PDF</label>
          <input type="file" accept="application/pdf" onChange={(e) => setPdf(e.target.files?.[0] || null)} />
        </div>

        {/* Reminder File */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Upload Reminder File</label>
          <input type="file" accept="image/*" onChange={(e) => setReminderFile(e.target.files?.[0] || null)} />
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center mt-6">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            {loading ? "Updating..." : "Update Category"}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
          >
            Delete Category
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCategory;
