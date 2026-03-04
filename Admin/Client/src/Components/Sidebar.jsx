import { NavLink, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

export default function Sidebar() {
  const navigate = useNavigate();

  // 🔐 Get logged-in admin
  const admin =
    JSON.parse(localStorage.getItem("rituals_admin_user")) || null;

  const handleLogout = () => {
    localStorage.removeItem("rituals_admin_token");
    localStorage.removeItem("rituals_admin_user");
    navigate("/admin/login", { replace: true });
  };

  return (
    <aside className="w-64 bg-white/70 backdrop-blur-xl border-r border-amber-200/60 hidden md:flex flex-col min-h-screen">

      {/* Header */}
     <div className="px-6 py-6  border-amber-200/60 bg-gradient-to-r from-amber-50 via-white to-amber-50">
  
  <div className="flex items-center gap-3">
    {/* Icon */}
    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shadow-sm">
      <span className="text-amber-700 text-xl">ॐ</span>
    </div>

    {/* Text */}
    <div>
      <h1 className="text-lg font-semibold tracking-wide text-amber-800 leading-tight">
        Shree Annapurna
      </h1>
      <p className="text-xs font-medium tracking-wider text-slate-600 uppercase">
        Brahmana Seva Samstha
      </p>
    </div>
  </div>

  {/* Sub text */}
  <p className="text-[11px] text-slate-500 mt-3 pl-1 tracking-wide">
    Sacred Management Panel
  </p>
</div>


      {/* 👤 Admin Info */}
      {admin && (
        <div className="px-6 py-4 flex items-center gap-3 border-b border-amber-200/60">
          <FaUserCircle className="text-amber-600 text-3xl" />
          <div className="leading-tight">
            <p className="text-sm font-medium text-slate-800">
              {admin.username || "Admin"}
            </p>
            <p className="text-xs text-slate-500 truncate">
              {admin.email}
            </p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        <NavItem to="/admin/dashboard" label="Dashboard" />
        <NavItem to="/admin/gallery" label="Gallery" />
        <NavItem to="/admin/gallery/add" label="Add Gallery" />
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-amber-200/60">
        <button
          onClick={handleLogout}
          className="w-full text-sm text-rose-600 hover:text-rose-700 transition"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

/* ---------- Nav Item ---------- */

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-4 py-2 rounded-xl text-sm transition block
        ${
          isActive
            ? "bg-amber-100 text-amber-700 font-medium"
            : "text-slate-600 hover:bg-amber-50 hover:text-slate-800"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
