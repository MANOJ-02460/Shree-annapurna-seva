import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Image,
  Sparkles,
  Users,
  Server,
  ArrowRight,
} from "lucide-react";

/* ---------- Static Demo Data ---------- */

const stats = [
  {
    title: "Gallery Items",
    value: 42,
    icon: Image,
    accent: "amber",
  },
  {
    title: "Active Rituals",
    value: 18,
    icon: Sparkles,
    accent: "emerald",
  },
  {
    title: "Admins",
    value: 3,
    icon: Users,
    accent: "violet",
  },
  {
    title: "Storage Used",
    value: "2.1 GB",
    icon: Server,
    accent: "rose",
  },
];

/* ---------- Accent Styles (Tailwind-safe) ---------- */

const accentStyles = {
  amber: "bg-amber-100 text-amber-600",
  emerald: "bg-emerald-100 text-emerald-600",
  violet: "bg-violet-100 text-violet-600",
  rose: "bg-rose-100 text-rose-600",
};

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("rituals_admin_token");
    if (!token) navigate("/admin/login", { replace: true });
  }, [navigate]);

  return (
    <div className="flex-1 p-6 md:p-10 space-y-10">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-semibold text-slate-800">
          Rituals Admin 🌿
        </h2>
        <p className="text-slate-500 mt-1">
          Calm overview of your platform status
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={stat.title} {...stat} delay={i * 0.08} />
        ))}
      </div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <ActionCard
          title="Manage Rituals"
          description="Create, edit, and publish gallery rituals"
          onClick={() => navigate("/admin/rituals")}
        />
        <ActionCard
          title="Media Library"
          description="Upload and organize images and assets"
          onClick={() => navigate("/admin/media")}
        />
      </motion.div>

      {/* Overview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 border border-slate-200 rounded-2xl p-6 shadow-sm"
      >
        <h3 className="text-lg font-medium text-slate-800 mb-2">
          Platform Overview
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          This dashboard is intentionally minimal. It prioritizes clarity,
          ritual calm, and quick actions — analytics and real-time insights
          can be layered in later without disrupting the tone.
        </p>
      </motion.div>

    </div>
  );
}

/* ---------- Components ---------- */

function StatCard({ title, value, icon: Icon, accent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white/90 border border-slate-200 rounded-2xl p-5 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`p-2 rounded-xl ${accentStyles[accent]}`}
        >
          <Icon className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <p className="text-sm text-slate-500">{title}</p>
      </div>

      <p className="text-2xl font-semibold text-slate-800">
        {value}
      </p>
    </motion.div>
  );
}

function ActionCard({ title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group text-left bg-white/80 border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
    >
      <h4 className="text-lg font-medium text-slate-800 mb-1">
        {title}
      </h4>
      <p className="text-sm text-slate-600 mb-4">
        {description}
      </p>
      <div className="flex items-center text-amber-600 text-sm font-medium">
        Open
        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
      </div>
    </button>
  );
}
