import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import emptyIllustration from "../assets/images/categoryImage.webp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AuthContext } from "../context/AuthContext";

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

  // ✅ Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      setError(null);
      try {
        const headers = getAuthHeaders();

        const response = await fetch("https://api.gmtherapeutics.com/category?page=1&limit=10", {
          method: "GET",
          headers,
        });

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(errText || "Failed to fetch categories");
        }

        const result = await response.json();
        // ✅ Data is inside result.data (based on your provided structure)
        setCategories(result.data || []);
      } catch (err: any) {
        console.error("❌ Error fetching categories:", err);
        setError("Failed to load categories. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [getAuthHeaders]);

  const handleAddCategory = () => {
    navigate("/admin/category/add");
  };

  const handleViewCategory = (id: number) => {
    navigate(`/admin/category/${id}`);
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

      {/* Loading state */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <p className="text-gray-500 text-lg">Loading categories...</p>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="text-center py-20">
          <p className="text-red-500 font-medium">{error}</p>
        </div>
      )}

      {/* Empty state */}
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
              className="hover:shadow-lg transition-shadow duration-200 cursor-pointer"
              // onClick={() => handleViewCategory(category.id)}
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

                {/* ✅ Display PDF and Reminder Files */}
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

                {/* <Button
                  variant="outline"
                  className="mt-4 text-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewCategory(category.id);
                  }}
                >
                  View Details
                </Button> */}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;
