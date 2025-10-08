import React from "react";
import { useNavigate } from "react-router-dom";
import emptyIllustration from "../assets/images/categoryImage.webp"; // replace with your image path
import { Button } from "@/components/ui/button";

const Category: React.FC = () => {
  const navigate = useNavigate();

  const handleAddCategory = () => {
    navigate("/admin/category/add");
  };

  return (
    <div className="p-6 font-Inter bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Categories</h1>

        <Button
          className="flex items-center gap-2"
          onClick={handleAddCategory}
        >
          <span className="text-lg font-bold">+</span> Add new category
        </Button>
      </div>

      {/* Empty state box */}
      <div className="flex flex-col items-center justify-center border border-red-300 rounded-md bg-white py-20">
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
    </div>
  );
};

export default Category;
