import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import emptyIllustration from "../assets/images/categoryImage.webp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AuthContext } from "../context/AuthContext";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

interface CategoryItem {
  id: number;
  name: string;
  image?: string;
  add_pdf?: string | null;
  reminder_file?: string | null;
}

const Category: React.FC = () => {
  const navigate = useNavigate();
  const { getAuthHeaders } = useContext(AuthContext);

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<number | null>(null);

  // ✅ Fetch all categories
  const fetchCategories = async () => {
    setLoading(true);
    setError(null);

    try {
      const headers = getAuthHeaders();
      const response = await fetch(
        "https://api.gmtherapeutics.com/category?page=1&limit=10",
        { method: "GET", headers }
      );

      if (!response.ok) throw new Error("Failed to fetch categories");

      const result = await response.json();
      setCategories(result.data || []);
    } catch (err) {
      console.error("❌ Fetch error:", err);
      setError("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ✅ Handle Delete
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    setDeleting(id);
    try {
      const headers = getAuthHeaders();
      const response = await fetch(`https://api.gmtherapeutics.com/category/${id}`, {
        method: "DELETE",
        headers,
      });

      if (!response.ok) throw new Error("Failed to delete category");

      setCategories((prev) => prev.filter((cat) => cat.id !== id));
      alert("Category deleted successfully ✅");
    } catch (err) {
      console.error("❌ Delete error:", err);
      alert("Error deleting category. Try again later.");
    } finally {
      setDeleting(null);
    }
  };

  // ✅ Handle Edit
  const handleEdit = (id: number) => {
    navigate(`/admin/category/edit/${id}`);
  };

  const handleAddCategory = () => {
    navigate("/admin/category/add");
  };

  return (
    <div className="p-6 font-Inter bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Categories</h1>

  
          <Button className="flex items-center gap-2" onClick={handleAddCategory}>
            <span className="text-lg font-bold">+</span> Add new category
          </Button>

      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <p className="text-gray-500 text-lg">Loading categories...</p>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="text-center py-20">
          <p className="text-red-500 font-medium">{error}</p>
        </div>
      )}

      {/* Empty */}
      {!loading && !error && categories.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-md bg-white py-20">
          <img
            src={emptyIllustration}
            alt="Empty Categories"
            className="w-40 h-40 mb-6"
          />
          <h2 className="text-lg font-semibold text-gray-900">
            Create categories to organize your products
          </h2>
          <p className="text-gray-400 text-sm mt-2 max-w-md text-center">
            Organize your products with categories to help customers easily find
            what they need.
          </p>
        </div>
      )}

      {/* ✅ Category Grid */}
      {!loading && categories.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="hover:shadow-lg transition-shadow duration-200 relative"
            >
              <CardContent className="p-4 flex flex-col items-center">
                <img
                  src={category.image || emptyIllustration}
                  alt={category.name}
                  className="w-32 h-32 object-cover rounded-md mb-4 border"
                />
                <h3 className="text-lg font-semibold text-gray-800 text-center">
                  {category.name}
                </h3>

                {/* Links */}
                <div className="flex flex-col items-center gap-1 mt-3">
                  {category.add_pdf && (
                    <a
                      href={category.add_pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 underline"
                    >
                      📄 View PDF
                    </a>
                  )}
                  {category.reminder_file && (
                    <a
                      href={category.reminder_file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-600 underline"
                    >
                      🖼️ View Reminder
                    </a>
                  )}
                </div>

                {/* Admin Controls */}
               
                  <div className="flex gap-3 mt-5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(category.id)}
                      className="flex items-center gap-1"
                    >
                      <FiEdit2 className="text-blue-500" />
                      Edit
                    </Button>

                    <Button
                      variant="destructive"
                      size="sm"
                      disabled={deleting === category.id}
                      onClick={() => handleDelete(category.id)}
                      className="flex items-center gap-1"
                    >
                      <FiTrash2 />
                      {deleting === category.id ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
             
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;
