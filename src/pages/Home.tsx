import { motion } from "framer-motion";
import {
  Music,
  Headphones,
  Users,
  Star,
  ChevronDown,
} from "lucide-react";

export default function Home() {
  return (
    <>

      {/* ================= MAIN CONTENT ================= */}
      <main className="bg-black text-white overflow-hidden">

        {/* ================= HERO ================= */}
        <section className="relative min-h-screen flex items-center pt-16">
          <div className="absolute inset-0 bg-gradient-to-b from-red-900/30 via-black to-black" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative max-w-7xl mx-auto px-6 text-center"
          >
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-extrabold leading-tight"
            >
              Wujudkan Impian <br />
              <span className="text-red-500">Bermusikmu</span> Bersama Kami
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 max-w-2xl mx-auto text-lg text-zinc-300"
            >
              Music Sphere adalah kursus musik modern dengan mentor profesional,
              metode interaktif, dan suasana belajar yang menyenangkan.
            </motion.p>

            <div className="mt-12 flex justify-center gap-4 flex-wrap">
              <button className="px-10 py-4 rounded-2xl bg-red-600 hover:bg-red-700 transition font-semibold shadow-xl">
                Gabung Sekarang
              </button>
              <button className="px-10 py-4 rounded-2xl border border-zinc-600 hover:bg-zinc-900 transition">
                Jelajahi Program
              </button>
            </div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mt-20 flex justify-center text-zinc-500"
            >
              <ChevronDown />
            </motion.div>
          </motion.div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="max-w-7xl mx-auto px-6 py-28">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Kenapa <span className="text-red-500">Music Sphere</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Music,
                title: "Instrumen Lengkap",
                desc: "Gitar, piano, drum, vokal, dan masih banyak lagi.",
              },
              {
                icon: Headphones,
                title: "Metode Modern",
                desc: "Belajar langsung praktik dengan pendekatan kekinian.",
              },
              {
                icon: Users,
                title: "Mentor Profesional",
                desc: "Pengajar berpengalaman dan tersertifikasi.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-zinc-900 rounded-3xl p-8 text-center shadow-lg border border-zinc-800"
              >
                <item.icon className="mx-auto h-12 w-12 text-red-500 mb-6" />
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= TESTIMONI ================= */}
        <section className="bg-zinc-950 py-28 px-6">
          <h2 className="text-3xl font-bold text-center mb-16">
            Testimoni Siswa
          </h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-5 w-5 text-red-500 fill-red-500"
                    />
                  ))}
                </div>

                <p className="text-zinc-300 mb-4">
                  “Belajar di Music Sphere sangat menyenangkan dan membuat saya
                  berkembang dengan cepat.”
                </p>

                <span className="text-zinc-400 text-sm">
                  — Siswa Music Sphere
                </span>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

    </>
  );
}
