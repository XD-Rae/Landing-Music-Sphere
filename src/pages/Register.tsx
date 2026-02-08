import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock, Loader2 } from "lucide-react";
import api from "../services/api";
import logo from "../assets/Images/LogoMusicSphere.jpg";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register", {
        ...form,
        email: form.email.toLowerCase(),
      });

      // SIMPAN STATE OTP
      sessionStorage.setItem("pending_verification", "true");
      sessionStorage.setItem("pending_email", form.email);

      navigate("/verify-otp");
    } catch (err: any) {
      alert(err.response?.data?.message || "Registrasi gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center relative px-4 overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/30 via-black to-black" />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-md bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl"
      >
        {/* LOGO */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-black border border-zinc-800 p-4 rounded-2xl shadow-xl">
            <img
              src={logo}
              alt="Music Sphere"
              className="h-16 w-auto object-contain"
            />
          </div>
        </motion.div>

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-center mb-2">
          Daftar Akun Music Sphere
        </h1>
        <p className="text-zinc-400 text-sm text-center mb-6">
          Bergabung dan mulai perjalanan musikmu 🎶
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* NAMA */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 h-5 w-5" />
            <input
              name="name"
              placeholder="Nama Lengkap"
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none transition"
            />
          </div>

          {/* EMAIL */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 h-5 w-5" />
            <input
              name="email"
              type="email"
              placeholder="Email"
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none transition"
            />
          </div>

          {/* PHONE */}
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 h-5 w-5" />
            <input
              name="phone"
              placeholder="No WhatsApp"
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none transition"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 h-5 w-5" />
            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none transition"
            />
          </div>

          {/* BUTTON */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-700 transition font-semibold shadow-xl flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Mengirim OTP...
              </>
            ) : (
              "Daftar"
            )}
          </motion.button>
        </form>

        {/* FOOTER */}
        <div className="mt-6 text-center text-sm text-zinc-400">
          Sudah punya akun?{" "}
          <span
            onClick={() => (window.location.href = "http://localhost:5174/login")}
            className="text-red-500 hover:underline cursor-pointer"
          >
            Login
          </span>
        </div>
      </motion.div>
    </main>
  );
}
