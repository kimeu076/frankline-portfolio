"use client";

import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/data/navigation";
import useScroll from "@/hooks/useScroll";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScroll();

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Mutwa<span className="text-slate-900">.</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="text-slate-700 hover:text-blue-600 transition"
            >
              {item.title}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex gap-4 items-center">
          {/* <button className="rounded-xl border px-4 py-2 hover:bg-slate-100 transition">
            🌙
          </button> */}

          {/* <a
            href="/resume/Frankline-Kimeu-Mutwa-CV.pdf"
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-xl flex items-center gap-2"
          >
            <Download size={18} />
            Resume
          </a> */}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white shadow-xl">
          {navigation.map((item) => (
            <a
              key={item.title}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 border-b hover:bg-slate-100"
            >
              {item.title}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}