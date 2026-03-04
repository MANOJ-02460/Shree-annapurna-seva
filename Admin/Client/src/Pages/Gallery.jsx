import { useState } from "react";
import toast from "react-hot-toast";

export default function Gallery() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("rituals_admin_token");
  if (!token) window.location.href = "/admin/login";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return toast.error("Title is required");
    if (images.length === 0 && !video)
      return toast.error("Upload at least one image or a video");

    const toastId = toast.loading("Uploading gallery item...");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      images.forEach((img) => formData.append("images", img));
      if (video) formData.append("video", video);

      const res = await fetch("http://localhost:4000/api/gallery", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");

      toast.success("Gallery item added ✨", { id: toastId });
      setTitle("");
      setDescription("");
      setImages([]);
      setVideo(null);
    } catch (err) {
      toast.error(err.message || "Upload failed", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-slate-50 to-indigo-50 p-6 md:p-10 ">
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-xl border border-amber-200/60 rounded-3xl shadow-xl shadow-amber-200/40 p-8">

        {/* Header */}
        <h1 className="text-2xl font-semibold text-amber-700 mb-1">
          Add Gallery Item
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          Upload ritual images or videos for the client-facing gallery
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Title */}
          <Input
            label="Title"
            value={title}
            onChange={setTitle}
            placeholder="Ritual at Temple"
          />

          {/* Description */}
          <Textarea
            label="Description"
            value={description}
            onChange={setDescription}
            placeholder="Short description (optional)"
          />

          {/* Upload Area */}
          <div>
            <label className="block text-xs font-medium text-amber-700 uppercase mb-3">
              Upload Media
            </label>

            <div className="grid md:grid-cols-2 gap-6">

              {/* Images Upload */}
              <UploadBox
                label="Images"
                hint="JPG, PNG, WEBP · Max 10"
                accept="image/*"
                multiple
                onChange={(e) => setImages([...e.target.files])}
              />

              {/* Video Upload */}
              <UploadBox
                label="Video"
                hint="MP4 · Max 50MB"
                accept="video/mp4"
                onChange={(e) => setVideo(e.target.files[0])}
              />
            </div>
          </div>

          {/* Image Preview */}
          {images.length > 0 && (
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">
                Image Preview
              </p>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className="relative group rounded-xl overflow-hidden border"
                  >
                    <img
                      src={URL.createObjectURL(img)}
                      alt=""
                      className="h-28 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute inset-0 bg-black/50 text-white text-xs opacity-0 group-hover:opacity-100 transition"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video Preview */}
          {video && (
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">
                Video Preview
              </p>
              <video
                src={URL.createObjectURL(video)}
                controls
                className="w-full rounded-xl border"
              />
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-900 font-semibold py-4 rounded-xl shadow-lg shadow-amber-300/40 disabled:opacity-40"
          >
            {loading ? "Uploading..." : "Add to Gallery"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------- Reusable Components ---------- */

function Input({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-amber-700 uppercase mb-2">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-amber-200 rounded-xl px-5 py-3 focus:ring-2 focus:ring-amber-300/40"
        placeholder={placeholder}
      />
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-amber-700 uppercase mb-2">
        {label}
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-amber-200 rounded-xl px-5 py-3 focus:ring-2 focus:ring-amber-300/40"
        placeholder={placeholder}
      />
    </div>
  );
}

function UploadBox({ label, hint, ...props }) {
  return (
    <label className="flex flex-col items-center justify-center border-2 border-dashed border-amber-200 rounded-2xl p-6 text-center cursor-pointer hover:bg-amber-50 transition">
      <p className="font-medium text-slate-700">{label}</p>
      <p className="text-xs text-slate-500 mb-3">{hint}</p>
      <input type="file" className="hidden" {...props} />
      <span className="text-xs text-amber-700 underline">
        Click to upload
      </span>
    </label>
  );
}
