import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function VerifyOTP() {
  const navigate = useNavigate();

  const email = sessionStorage.getItem("pending_email");
  const allowed = sessionStorage.getItem("pending_verification");

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔒 PROTEKSI ROUTE
  useEffect(() => {
    if (!allowed || !email) {
      navigate("/register");
    }
  }, [allowed, email, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/verify-otp", {
        email,
        otp,
      });

      // HAPUS SESSION
      sessionStorage.removeItem("pending_verification");
      sessionStorage.removeItem("pending_email");

      navigate("/login");
    } catch (err: any) {
      alert(err.response?.data?.message || "OTP salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-zinc-900 p-8 rounded-2xl border border-zinc-800"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          Verifikasi OTP
        </h1>

        <p className="text-sm text-zinc-400 mb-4 text-center">
          Kode OTP telah dikirim ke <br />
          <span className="text-red-500">{email}</span>
        </p>

        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Masukkan OTP"
          required
          className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        <button
          disabled={loading}
          className="w-full mt-6 py-3 bg-red-600 rounded-xl font-semibold hover:bg-red-700 transition disabled:opacity-50"
        >
          {loading ? "Memverifikasi..." : "Verifikasi"}
        </button>
      </form>
    </div>
  );
}
