import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();   // ✅ ADD THIS

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Login failed");
        return;
      }

      toast.success("Welcome back 🌿");
      localStorage.setItem("rituals_admin_token", data.token);

      // ✅ Redirect to home/dashboard
      navigate("/admin/dashboard", { replace: true });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#fff7ed,_#fef3c7,_#e0e7ff)]
 from-amber-900/20 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23f59e0b%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />

     <div className="relative w-full max-w-md mx-4">
  <div className="bg-amber-50/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/20 border border-amber-200/60 p-10">

    {/* Header */}
    <div className="flex flex-col items-center mb-10">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-200/60 to-amber-300/40 flex items-center justify-center mb-6 border border-amber-300 shadow-lg shadow-amber-300/30">
        {/* <svg
          className="w-10 h-10 text-amber-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"
          />
        </svg> */}
               <span className="text-amber-700 text-4xl">ॐ</span>
      </div>

      <h1
        className="text-3xl font-light text-slate-800 tracking-wide text-center"
        style={{ fontFamily: "Georgia, serif" }}
      >
         Shree Annapurna Brahmana Seva Samstha
      </h1>

      <p className="text-slate-500 text-sm mt-2 tracking-widest uppercase">
        Admin Portal
      </p>
    </div>

    {/* Error */}
    {error && (
      <div className="mb-6 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 text-sm flex items-center gap-3">
        <svg
          className="w-4 h-4 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        {error}
      </div>
    )}

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Email */}
      <div>
        <label className="block text-xs font-medium text-amber-700 uppercase tracking-wider mb-2 ml-1">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full bg-white border border-amber-200 rounded-xl px-5 py-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300/40 transition-all duration-300"
          placeholder="admin@rituals.com"
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-xs font-medium text-amber-700 uppercase tracking-wider mb-2 ml-1">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full bg-white border border-amber-200 rounded-xl px-5 py-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300/40 transition-all duration-300"
          placeholder="••••••••"
        />
      </div>

      {/* Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-900 font-semibold py-4 rounded-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-amber-300/40 hover:shadow-amber-400/60 hover:-translate-y-0.5 relative overflow-hidden group"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Entering...</span>
            </>
          ) : (
            <span>Login</span>
          )}
        </span>

        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      </button>
    </form>

    {/* Footer */}
    <div className="mt-8 pt-6 border-t border-amber-200 text-center">
      <p className="text-xs text-slate-400">
        Internal access only. Unauthorized entry prohibited.
      </p>
    </div>

  </div>
</div>

    </div>
  );
}