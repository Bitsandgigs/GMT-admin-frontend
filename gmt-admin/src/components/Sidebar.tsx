import { useContext, useEffect } from "react";
import { FiUsers, FiGrid, FiLogOut } from "react-icons/fi";
import { NavLink, useNavigate} from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Sidebar = () => {
const { user, logout } = useContext(AuthContext);
const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  const menuItems = [
    { name: "User Management", icon: <FiUsers />, path: "/admin/users" },
    { name: "Category", icon: <FiGrid />, path: "/admin/category" },
  ];

  return (
    <div className="w-64 bg-white border-r h-screen flex flex-col justify-between fixed left-0 top-0">
      <div>
        <div className="p-6 border-b">
          <h1 className="text-xl font-semibold text-gray-800"><span className="text-indigo-600">GMT</span> Panel</h1>
        </div>
        <nav className="mt-6">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 hover:bg-gray-100 transition ${
                  isActive ? "bg-gray-100 font-medium text-indigo-600" : "text-gray-700"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* <button
        className="flex items-center gap-3 px-6 py-3 text-red-600 hover:bg-red-50 transition"
        onClick={() => {
            logout();
            navigate("/login");
        }}
      >
        <FiLogOut />
        Logout
      </button> */}
    </div>
  );
};

export default Sidebar;
