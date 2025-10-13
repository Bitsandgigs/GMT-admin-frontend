import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/context/AuthContext"; // adjust path if needed

const AddUser: React.FC = () => {
  const navigate = useNavigate();
  const { getAuthHeaders } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://api.gmtherapeutics.com/register", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          email: formData.email,
          name: formData.name,
          password: formData.password,
          status: formData.status,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error("Error Response:", errText);
        alert("❌ Failed to add user. Please check your input or try again.");
        setLoading(false);
        return;
      }

      const data = await response.json();
      console.log("✅ User Created:", data);

      alert("✅ User added successfully!");
      navigate("/admin/users");
    } catch (error) {
      console.error("Error adding user:", error);
      alert("❌ Something went wrong while adding the user.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 font-Inter bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Add New User</h1>
        <Button
          variant="outline"
          onClick={() => navigate("/admin/users")}
          className="font-medium"
        >
          ← Back
        </Button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-sm rounded-lg p-8 border max-w-2xl mx-auto"
      >
        <div className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            className="px-6 bg-indigo-600 text-white hover:bg-indigo-700"
          >
            {loading ? "Saving..." : "Save User"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddUser;
