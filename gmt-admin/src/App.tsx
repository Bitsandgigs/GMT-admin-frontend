import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Auth pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

// Admin Layout & Pages
import AdminLayout from "./layout/AdminLayout";
import UserManagement from "./pages/UserManagement";
import Category from "./pages/Category";
import AddCategory from "./category/AddCategory";
import AddUser from "./user/AddUser";
import UpdateUser from "./user/UpdateUser";
import EditCategory from "./category/EditCategory";

import PrivateRoute from "./components/PrivateRoute";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Public Auth Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <Navigate to="/admin/users" replace />
                </AdminLayout>
              </PrivateRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <UserManagement />
                </AdminLayout>
              </PrivateRoute>
            }
          />

          <Route
            path="/admin/category"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <Category />
                </AdminLayout>
              </PrivateRoute>
            }
          />

          <Route
            path="/admin/category/edit/:id"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <EditCategory />
                </AdminLayout>
              </PrivateRoute>
            }
          />

          <Route
            path="/admin/category/add"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <AddCategory />
                </AdminLayout>
              </PrivateRoute>
            }

          />

          <Route
            path="/admin/users/add"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <AddUser />
                </AdminLayout>
              </PrivateRoute>
            }

          />
          <Route
            path="/admin/users/update/:id"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <UpdateUser />
                </AdminLayout>
              </PrivateRoute>
            }

          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
