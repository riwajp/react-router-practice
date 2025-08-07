// src/routes/AppRouter.tsx
import { Routes, Route, Navigate } from "react-router";
import { lazy, Suspense, type JSX } from "react";
import { useAuth } from "../services/auth";
import FarmerLayout from "../layouts/FarmerLayout";
import AdminLayout from "../layouts/AdminLayout";
import AgronomistLayout from "../layouts/AgronomistLayout";

const Home = lazy(() => import("../components/Home"));
const Login = lazy(() => import("../components/Login"));
const Register = lazy(() => import("../components/Register"));
const FarmerDashboard = lazy(() => import("../components/FarmerDashboard"));
const CropDetails = lazy(() => import("../components/CropDetails"));
const AdminDashboard = lazy(() => import("../components/AdminDashboard"));
const AgronomistDashboard = lazy(
  () => import("../components/AgronomistDashboard")
);

function ProtectedRoute({
  children,
  roles,
}: {
  children: JSX.Element;
  roles: string[];
}) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (!roles.includes(user.role)) return <Navigate to="/" />;
  return children;
}

export default function AppRouter() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/farmer"
          element={
            <ProtectedRoute roles={["farmer"]}>
              <FarmerLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<FarmerDashboard />} />
          <Route path="crops/:cropId" element={<CropDetails />} />
        </Route>

        <Route
          path="/agronomist"
          element={
            <ProtectedRoute roles={["agronomist"]}>
              <AgronomistLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AgronomistDashboard />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
}
