import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import logo from "../assets/images/LogoMusicSphere.jpg";

/* =========================
   RESPONSE TYPE
   (TOKEN TIDAK DIPAKAI DI FE)
========================= */
interface LoginResponse {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: "admin" | "siswa";
  };
}

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* =========================
     HANDLE LOGIN
  ========================= */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post<LoginResponse>(
        "/auth/login",
        {
          email,
          password,
        },
        {
          withCredentials: true, // 🔥 WAJIB (COOKIE)
        }
      );

      const { user } = res.data;

      console.log("LOGIN USER:", user);

      /* =========================
         REDIRECT SESUAI ROLE
      ========================= */
      if (user.role === "admin") {
        window.location.href = "http://localhost:5174/admin/dashboard";
      } else if (user.role === "siswa") {
        window.location.href = "http://localhost:5174/siswa/dashboard";
      } else {
        setError("Role tidak dikenali");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     UI (TIDAK DIUBAH)
  ========================= */
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center relative px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/30 via-black to-black" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-md bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-black border border-zinc-800 p-4 rounded-2xl shadow-xl">
            <img src={logo} alt="Music Sphere" className="h-16 w-auto" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mb-2">
          Login Music Sphere
        </h1>
        <p className="text-zinc-400 text-sm text-center mb-6">
          Masuk dan lanjutkan perjalanan musikmu 🎶
        </p>

        {error && (
          <div className="mb-4 text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 h-5 w-5" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 h-5 w-5" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-700 transition font-semibold shadow-xl flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Memproses...
              </>
            ) : (
              "Masuk"
            )}
          </motion.button>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-400">
          Belum punya akun?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-red-500 hover:underline cursor-pointer"
          >
            Daftar sekarang
          </span>
        </div>
      </motion.div>
    </main>
  );
};

export default Login;
