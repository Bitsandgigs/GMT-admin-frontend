import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiBell } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";
import { Button } from "@/components/ui/button";
import { AuthContext } from "../context/AuthContext";
import profilePic from "../assets/images/profile.png";
import axios from "axios";
import toast from "react-hot-toast";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Topbar: React.FC = () => {
  const { logout, getAuthHeaders } = useContext(AuthContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = "https://api.gmtherapeutics.com";

  const handlePasswordChange = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("All fields are required!");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }

    setLoading(true);

    try {
    //   const token = localStorage.getItem("token"); // 👈 assumes token is stored after login
      
    //   if (!token) {
    //     toast.error("Unauthorized! Please login again.");
    //     // navigate("/login");
    //     return;
    //   }

      const response = await axios.patch(
        `${API_BASE_URL}/admin/password`,
        {
          current_password: currentPassword,
          new_password: newPassword,
          confirm_new_password: confirmPassword,
        },
        {
          headers: getAuthHeaders(),
        }
      );

      toast.success("Password updated successfully!");
      console.log("Password update response:", response.data);

      // Reset state
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setOpen(false);
    } catch (error: any) {
      console.error("Error updating password:", error);

      const message =
        error.response?.data?.detail ||
        "Failed to update password. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-between bg-white border-b px-6 py-3">
      {/* Left: Page Title */}
      <div className="w-1/3">
        <h4 className="text-lg font-semibold text-gray-800">
          User Management
        </h4>
      </div>

      {/* Right Section */}
      <div className="w-2/5 flex justify-between items-center gap-5">
        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="py-2 px-8 w-[250px] border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {/* Notifications + Profile */}
        <div className="flex items-center gap-4">
          <FiBell className="text-gray-500 text-lg cursor-pointer" />

          <img src={profilePic} alt="User Avatar" className="w-8 h-8" />

          {/* Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="border border-[#F0F0F0] cursor-pointer"
              >
                <IoMdArrowDropdown className="text-gray-500 text-lg" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem
                onClick={() => setOpen(true)}
                className="cursor-pointer"
              >
                🔐 Change Password
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="cursor-pointer text-red-600"
              >
                🚪 Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* 🔒 Change Password Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Enter your current and new password to update your admin account.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <Label className="p-2">Current Password</Label>
              <Input
                type="password"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div>
              <Label className="p-2">New Password</Label>
              <Input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div>
              <Label className="p-2">Confirm New Password</Label>
              <Input
                type="password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-gray-300"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePasswordChange}
              disabled={loading}
              className="bg-indigo-600 text-white hover:bg-indigo-700"
            >
              {loading ? "Updating..." : "Update Password"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Topbar;
