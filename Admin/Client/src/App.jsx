import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./App.css";

import Login from "./Pages/auth/Login";
import Dashboard from "./Pages/Dashboard";
import Gallery from "./Pages/Gallery";
import GalleryView from "./Pages/GalleryView";
import AdminLayout from "./Components/AdminLayout";
import GalleryViewForntend from "./Pages/GalleryViewForntend";

/* 🔐 Protected Route Wrapper */
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("rituals_admin_token");
  return token ? children : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <>
      {/* 🔔 Global Toaster */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#fff",
            color: "#334155",
            borderRadius: "12px",
            border: "1px solid #fde68a",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          },
        }}
      />

      <Routes>
        {/* Default */}
        <Route path="/" element={<Navigate to="/admin/login" replace />} />

        {/* Auth */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
              <AdminLayout />
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="gallery" element={<GalleryView />} />
          <Route path="gallery/add" element={<Gallery />} />
          <Route path="galleryView" element={<GalleryViewForntend />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
