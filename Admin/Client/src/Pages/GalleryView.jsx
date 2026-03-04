import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function GalleryView() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  const token = localStorage.getItem("rituals_admin_token");

  useEffect(() => {
    if (!token) {
      window.location.href = "/admin/login";
      return;
    }
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/gallery", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Fetch failed");

      setGallery(data.data || data);
    } catch (err) {
      toast.error(err.message || "Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    const toastId = toast.loading("Deleting item...");
    try {
      const res = await fetch(
        `http://localhost:3000/api/gallery/${deleteId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Delete failed");

      setGallery((prev) => prev.filter((item) => item._id !== deleteId));
      toast.success("Gallery item deleted", { id: toastId });
    } catch (err) {
      toast.error(err.message || "Delete failed", { id: toastId });
    } finally {
      setDeleteId(null);
    }
  };

  if (loading) return <SkeletonGrid />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-slate-50 to-indigo-50 p-6 md:p-10">

      <h1 className="text-2xl font-semibold text-amber-700 mb-6">
        Gallery Items
      </h1>

      {gallery.length === 0 ? (
        <p className="text-slate-500">No gallery items found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item, index) => (
            <GalleryCard
              key={item._id}
              item={item}
              onDelete={() => setDeleteId(item._id)}
              delay={index * 0.05}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteId && (
          <ConfirmModal
            onCancel={() => setDeleteId(null)}
            onConfirm={confirmDelete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Gallery Card ---------- */

function GalleryCard({ item, onDelete, delay }) {
  const thumbnail = item.images?.[0] || item.videoUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="group bg-white/90 border border-amber-200/60 rounded-2xl shadow-md shadow-amber-200/30 overflow-hidden relative"
    >
      <div className="h-48 overflow-hidden">
        {item.videoUrl ? (
          <video
            src={item.videoUrl}
            className="h-full w-full object-cover"
            muted
          />
        ) : (
          <img
            src={thumbnail}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
        <button
          onClick={() => window.open(thumbnail, "_blank")}
          className="bg-white/90 text-slate-800 px-4 py-2 rounded-lg text-sm"
        >
          View
        </button>
        <button
          onClick={onDelete}
          className="bg-rose-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          Delete
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-medium text-slate-800 mb-1">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-sm text-slate-500 line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

/* ---------- Confirm Modal ---------- */

function ConfirmModal({ onCancel, onConfirm }) {
  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-2">
          Delete Gallery Item
        </h3>
        <p className="text-sm text-slate-500 mb-6">
          Are you sure you want to delete this item? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700"
          >
            Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Skeleton Loader ---------- */

function SkeletonGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="h-72 bg-white/70 rounded-2xl animate-pulse border border-amber-200/60"
        />
      ))}
    </div>
  );
}
