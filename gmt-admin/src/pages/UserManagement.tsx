import React, { useState, useEffect, useContext } from "react";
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
import { AuthContext } from "../context/AuthContext";

// 👁️ Password toggle cell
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
  const { getAuthHeaders } = useContext(AuthContext);

  const [users, setUsers] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🧠 Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://api.gmtherapeutics.com/users", {
          method: "GET",
          headers: getAuthHeaders(),
        });

        if (!response.ok) throw new Error("Failed to fetch users");

        const result = await response.json();
        setUsers(result);
      } catch (err: unknown) {
        console.error("Error fetching users:", err);
        setError("Failed to load users. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [getAuthHeaders]);

  // 🔧 Edit user
  const handleEditUser = (userId: string) => {
    navigate(`/admin/users/update/${userId}`);
  };

  // 🗑️ Delete user
  const handleDeleteUser = async (userId: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    try {
      const response = await fetch(`https://api.gmtherapeutics.com/users/${userId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      if (!response.ok) throw new Error("Delete failed");

      alert("User deleted successfully");
      setUsers(users.filter((u) => u.id !== userId));
    } catch (error) {
      console.error(error);
      alert("Error deleting user");
    }
  };

  // ➕ Add user
  const handleAddUser = () => {
    navigate("/admin/users/add");
  };

  return (
    <div>
      {/* Header */}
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
      <div className="bg-white shadow rounded-md overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading users...</div>
        ) : error ? (
          <div className="p-8 text-center text-red-500">{error}</div>
        ) : users.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No users found.</div>
        ) : (
          <Table>
            <TableHeader className="bg-[#FAFAFA] font-bold text-[#1C1C1E]">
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
                  <TableCell>{user.username || user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <PasswordCell password={user.password || "N/A"} />
                  </TableCell>
                  <TableCell>{user.status || "Active"}</TableCell>
                  <TableCell>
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
                          onClick={() => handleEditUser(user.id)}
                          className="cursor-pointer"
                        >
                          ✏️ Edit User
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteUser(user.id)}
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
        )}
      </div>
    </div>
  );
};

export default UserManagement;
