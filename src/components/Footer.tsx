import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";

import LogoMusicSphere from "../assets/images/LogoMusicSphere.jpg";

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">

        {/* ================= BRAND ================= */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src={LogoMusicSphere}
              alt="Music Sphere Logo"
              className="h-10 w-auto"
            />
            <span className="text-lg font-bold text-white tracking-wide">
              MUSIC SPHERE
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Kursus musik modern untuk semua kalangan.  
            Belajar musik dengan mentor profesional dan metode interaktif.
          </p>
        </div>

        {/* ================= MENU ================= */}
        <div>
          <h4 className="text-white font-semibold mb-4">Menu</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/program" className="hover:text-white transition">
                Program
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition">
                Kontak
              </Link>
            </li>
          </ul>
        </div>

        {/* ================= PROGRAM ================= */}
        <div>
          <h4 className="text-white font-semibold mb-4">Program</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/program/vokal" className="hover:text-white">Kelas Vokal</Link></li>
            <li><Link to="/program/gitar" className="hover:text-white">Kelas Gitar</Link></li>
            <li><Link to="/program/piano" className="hover:text-white">Kelas Piano</Link></li>
            <li><Link to="/program/drum" className="hover:text-white">Kelas Drum</Link></li>
            <li><Link to="/program/ukulele" className="hover:text-white">Kelas Ukulele</Link></li>
          </ul>
        </div>

        {/* ================= SOSIAL ================= */}
        <div>
          <h4 className="text-white font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/music.sphere?igsh=YmhtNThpa3JvMHh3" className="hover:text-red-500 transition">
              <Instagram />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <Facebook />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <Youtube />
            </a>
          </div>
        </div>
      </div>

      {/* ================= COPYRIGHT ================= */}
      <div className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Music Sphere. All rights reserved.
      </div>
    </footer>
  );
}
