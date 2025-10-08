import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate, useParams } from "react-router-dom";

const UpdateUser: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // to fetch existing user data by ID

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    status: "active",
  });

  useEffect(() => {
    // Example: Fetch existing user by ID (replace with your API call)
    // You can prefill values here once you have API integration
    // For now, using dummy data:
    if (id) {
      setFormData({
        name: "John Doe",
        email: "john@example.com",
        password: "••••••••",
        status: "active",
      });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Updated user:", formData);
    // TODO: call your backend API to update user data
    navigate("/admin/users");
  };

  return (
    <div className="p-8 font-Inter bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Update User</h1>
        <Button
          variant="outline"
          className="text-gray-700 border border-gray-300"
          onClick={() => navigate("/admin/users")}
        >
          ← Back to Users
        </Button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md max-w-2xl"
      >
        {/* Name */}
        <div className="mb-6">
          <Label htmlFor="name" className="font-semibold text-gray-700">
            Name
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Enter user name"
            value={formData.name}
            onChange={handleChange}
            className="mt-2"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <Label htmlFor="email" className="font-semibold text-gray-700">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter user email"
            value={formData.email}
            onChange={handleChange}
            className="mt-2"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <Label htmlFor="password" className="font-semibold text-gray-700">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter new password"
            value={formData.password}
            onChange={handleChange}
            className="mt-2"
          />
        </div>

        {/* Status */}
        <div className="mb-6">
          <Label htmlFor="status" className="font-semibold text-gray-700">
            Status
          </Label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="mt-2 border border-gray-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            className="text-gray-700 border border-gray-300"
            onClick={() => navigate("/admin/users")}
          >
            Cancel
          </Button>
          <Button type="submit" className="bg-indigo-600 text-white hover:bg-indigo-700">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UpdateUser;
