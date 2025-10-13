import React, { useState, useEffect, useContext } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const UpdateUser: React.FC = () => {
  const navigate = useNavigate();
  const { getAuthHeaders } = useContext(AuthContext);
  const { id } = useParams(); // user ID from route

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    status: "active",
  });



  // ✅ Fetch existing user details when page loads
  useEffect(() => {
    if (!id) return;
    setLoading(true);

    fetch(`https://api.gmtherapeutics.com/users/${id}`, {
      method: "GET",
      headers: getAuthHeaders()
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched user:", data);
        setFormData({
          name: data.name || "",
          email: data.email || "",
          password: "", // keep empty for security
          status: data.status || "Active",
        });
      })
      .catch((err) => console.error("Error fetching user:", err))
      .finally(() => setLoading(false));
  }, [id]);

  // ✅ Handle form field changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Submit form to update user
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setLoading(true);

    console.log("Updating user with data:", formData);

    try {
      const response = await fetch(`https://api.gmtherapeutics.com/users/${id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password || undefined,
          status: formData.status,
        }),
      });

      if (!response.ok) throw new Error("Failed to update user");

      alert("✅ User updated successfully!");
      navigate("/admin/users");
    } catch (error) {
      console.error("Error updating user:", error);
      alert("❌ Failed to update user. Please try again.");
    } finally {
      setLoading(false);
    }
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
        {loading ? (
          <p className="text-center text-gray-500">Loading user details...</p>
        ) : (
          <>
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
                required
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
                required
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <Label htmlFor="password" className="font-semibold text-gray-700">
                New Password (optional)
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter new password (leave blank to keep old)"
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
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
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
              <Button
                type="submit"
                className="bg-indigo-600 text-white hover:bg-indigo-700"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default UpdateUser;
