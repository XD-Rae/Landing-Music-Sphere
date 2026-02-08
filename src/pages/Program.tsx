import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Mic,
  Guitar,
  Piano,
  Drum,
  ArrowRight,
} from "lucide-react";

export default function Program() {
  const navigate = useNavigate();

  const programs = [
    {
      title: "Kelas Vokal",
      icon: Mic,
      desc: "Latihan teknik pernapasan, intonasi, artikulasi, dan performance vokal untuk berbagai genre musik.",
    },
    {
      title: "Kelas Gitar (Electric & Acoustic)",
      icon: Guitar,
      desc: "Belajar chord, scale, fingerstyle, hingga improvisasi gitar dengan pendekatan modern.",
    },
    {
      title: "Kelas Ukulele",
      icon: Guitar,
      desc: "Kelas santai dan menyenangkan untuk menguasai ukulele dari dasar hingga mahir.",
    },
    {
      title: "Kelas Piano",
      icon: Piano,
      desc: "Mulai dari teknik dasar, membaca not, hingga memainkan lagu favorit dengan piano.",
    },
    {
      title: "Kelas Drum",
      icon: Drum,
      desc: "Pelajari rhythm, groove, serta koordinasi tangan dan kaki untuk menjadi drummer solid.",
    },
  ];

  return (
    <div className="bg-black text-white">
      {/* ================= HEADER ================= */}
      <section className="pt-32 pb-24 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold"
        >
          Program Kursus{" "}
          <span className="text-red-500">Music Sphere</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 max-w-2xl mx-auto text-lg text-zinc-400"
        >
          Pilih program kursus sesuai minatmu dan mulai perjalanan bermusik
          bersama mentor profesional kami.
        </motion.p>
      </section>

      {/* ================= PROGRAM LIST ================= */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="
                  group bg-zinc-900 rounded-3xl p-8
                  border border-zinc-800
                  hover:border-red-500
                  transition-all duration-300
                "
              >
                <Icon className="h-14 w-14 text-red-500 mb-6 group-hover:scale-110 transition" />

                <h3 className="text-2xl font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-zinc-400 mb-10 leading-relaxed">
                  {item.desc}
                </p>

                <button
                  onClick={() => navigate("/register")}
                  className="
                    inline-flex items-center gap-2
                    text-red-500 font-medium
                    group-hover:gap-3 transition-all
                  "
                >
                  Daftar Kelas
                  <ArrowRight className="h-5 w-5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-zinc-950 py-28 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Siap Mengembangkan{" "}
          <span className="text-red-500">Bakat Musikmu?</span>
        </motion.h2>

        <p className="text-zinc-400 max-w-xl mx-auto mb-10">
          Daftar sekarang dan temukan pengalaman belajar musik yang profesional,
          menyenangkan, dan penuh inspirasi.
        </p>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/register")}
          className="
            px-10 py-4 rounded-2xl
            bg-red-600 hover:bg-red-700
            transition font-semibold shadow-xl
          "
        >
          Daftar Sekarang
        </motion.button>
      </section>
    </div>
  );
}
