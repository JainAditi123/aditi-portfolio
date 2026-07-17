"use client";

import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Aditi Jain
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-white font-medium">

          <li>
            <a
              href="#home"
              className="transition-all duration-300 hover:text-cyan-400 hover:-translate-y-1"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="transition-all duration-300 hover:text-cyan-400 hover:-translate-y-1"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="transition-all duration-300 hover:text-cyan-400 hover:-translate-y-1"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="transition-all duration-300 hover:text-cyan-400 hover:-translate-y-1"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="transition-all duration-300 hover:text-cyan-400 hover:-translate-y-1"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-white">
          <Menu size={28} />
        </button>

      </div>
    </nav>
  );
}