import React, { useState } from "react";
import { FiSearch, FiEye, FiEyeOff } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

// 👁️ PasswordCell component (isolated from table state)
const PasswordCell: React.FC<{ password: string }> = ({ password }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <span className="font-mono min-w-[100px] inline-block text-gray-700">
        {visible ? password : "••••••••"}
      </span>
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className="text-gray-500 hover:text-gray-700 focus:outline-none"
      >
        {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
      </button>
    </div>
  );
};

const UserManagement: React.FC = () => {
  const navigate = useNavigate();

  const handleEditUser = (userId: string) => {
    navigate(`/admin/users/update/${userId}`);
  };

  const handleDeleteUser = (userId: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (confirmed) {
      console.log("Deleted user with ID:", userId);
      // TODO: API call to delete user
    }
  };

  const handleAddUser = () => {
    navigate("/admin/users/add");
  };

  // Example static user list (replace with API data)
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", password: "john123", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", password: "jane456", status: "Inactive" },
  ];

  return (
    <div>
      {/* Header Section */}
      <div className="flex justify-between items-center px-3 py-6">
        <h2 className="text-2xl font-semibold">User Management</h2>

        <div className="relative flex items-center gap-3">
          <FiSearch className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="py-2 px-8 w-[250px] border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <Button
            className="bg-[#FFFFFF] text-[#484C5E] border border-[#F0F0F0] cursor-pointer py-5 px-5"
            onClick={handleAddUser}
          >
            Add New User
          </Button>
          <Button className="bg-[#FFFFFF] text-[#484C5E] border border-[#F0F0F0] cursor-pointer py-5 px-5">
            Filter
            <IoMdArrowDropdown className="inline-block ml-2" />
          </Button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white shadow">
        <Table>
          <TableHeader className="bg-[#FAFAFA] shadow-sm font-bold text-[#1C1C1E]">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Password</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <PasswordCell password={user.password} />
                </TableCell>
                <TableCell>{user.status}</TableCell>
                <TableCell>
                  {/* Dropdown Menu for Actions */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="border border-[#F0F0F0] cursor-pointer"
                      >
                        <BsThreeDotsVertical />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem
                        onClick={() => handleEditUser("1")}
                        className="cursor-pointer"
                      >
                        ✏️ Edit User
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDeleteUser("1")}
                        className="cursor-pointer text-red-600"
                      >
                        🗑️ Delete User
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default UserManagement;
