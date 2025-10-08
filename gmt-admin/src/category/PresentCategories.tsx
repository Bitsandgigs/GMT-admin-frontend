import React from "react";
import emptyIllustration from "../../assets/images/empty-category.svg"; // replace with your image path

const CategoryEmptyState: React.FC = () => {
  return (
    <div className="p-6 font-Inter bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Categories</h1>

        <button className="flex items-center gap-2 bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-gray-800 transition">
          <span className="text-lg font-bold">+</span> Add new category
        </button>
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
          Organize your products with categories to help customers easily find what they need.
        </p>
      </div>
    </div>
  );
};

export default CategoryEmptyState;
