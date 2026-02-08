import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="
          bg-zinc-900 border border-zinc-800
          rounded-3xl p-10
          w-full max-w-md text-center
        "
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-6"
        >
          <CheckCircle className="h-20 w-20 text-red-500" />
        </motion.div>

        <h1 className="text-3xl font-bold mb-4">
          Registrasi Berhasil 🎉
        </h1>

        <p className="text-zinc-400 mb-8 leading-relaxed">
          Akun Music Sphere kamu telah berhasil diverifikasi.
          <br />
          Sekarang kamu bisa masuk dan mulai perjalanan bermusikmu bersama kami.
        </p>

        <Link
          to="/login"
          className="
            inline-flex justify-center items-center
            w-full py-3 rounded-xl
            bg-red-600 hover:bg-red-700
            transition font-semibold shadow-lg
          "
        >
          Masuk ke Akun
        </Link>

        <Link
          to="/"
          className="block mt-4 text-sm text-zinc-400 hover:text-white transition"
        >
          Kembali ke Beranda
        </Link>
      </motion.div>
    </div>
  );
}
