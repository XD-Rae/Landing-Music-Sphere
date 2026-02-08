import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import LogoMusicSphere from "../assets/images/LogoMusicSphere.jpg";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-red-500"
        : "text-zinc-300 hover:text-white"
    }`;

  return (
    <nav
      className="
      fixed top-0 left-0 w-full z-50
      bg-black
      md:bg-black md:backdrop-blur
      border-b border-zinc-800
    "
  >

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* ================= LOGO ================= */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={LogoMusicSphere}
            alt="Music Sphere Logo"
            className="h-9 w-auto object-contain"
          />
          <span className="hidden sm:block text-lg font-bold tracking-wide text-white">
            MUSIC SPHERE
          </span>
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <div className="hidden md:flex items-center gap-10">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/program" className={navLinkClass}>
            Program
          </NavLink>
          <NavLink to="/mentor" className={navLinkClass}>
            Mentor
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Kontak
          </NavLink>
        </div>

        {/* ================= CTA DESKTOP ================= */}
        <Link
          to="/register"
          className="hidden md:inline-flex items-center px-5 py-2 rounded-xl
                     bg-red-600 hover:bg-red-700 transition
                     text-sm font-semibold shadow-md"
        >
          Daftar
        </Link>

        {/* ================= MOBILE BUTTON ================= */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-zinc-200 hover:text-white transition"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute top-0 right-0 w-72 h-full bg-black border-l border-zinc-800 p-6"
            >
              {/* HEADER */}
              <div className="flex items-center justify-between mb-10">
                <img
                  src={LogoMusicSphere}
                  alt="Music Sphere"
                  className="h-8"
                />
                <button
                  onClick={() => setOpen(false)}
                  className="text-zinc-400 hover:text-white transition"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* LINKS */}
              <div className="flex flex-col gap-6 text-lg">
                <NavLink
                  to="/"
                  onClick={() => setOpen(false)}
                  className={navLinkClass}
                >
                  Home
                </NavLink>
                <NavLink
                  to="/program"
                  onClick={() => setOpen(false)}
                  className={navLinkClass}
                >
                  Program
                </NavLink>
                <NavLink
                  to="/mentor"
                  onClick={() => setOpen(false)}
                  className={navLinkClass}
                >
                  Mentor
                </NavLink>
                <NavLink
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className={navLinkClass}
                >
                  Kontak
                </NavLink>

                {/* CTA MOBILE */}
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="mt-8 inline-flex justify-center px-6 py-3 rounded-xl
                             bg-red-600 hover:bg-red-700 transition
                             font-semibold text-white"
                >
                  Daftar Sekarang
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
