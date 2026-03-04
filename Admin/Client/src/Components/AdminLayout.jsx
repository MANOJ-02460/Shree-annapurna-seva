import Sidebar from "../Components/Sidebar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-slate-50 to-indigo-50 flex text-slate-800">
      <Sidebar />
      <main className="flex-1 ">
        <Outlet />
      </main>
    </div>
  );
}
