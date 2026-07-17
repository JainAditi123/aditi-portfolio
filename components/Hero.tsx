"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section id = "home" className="relative min-h-screen flex items-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 -z-10">
  <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"></div>

  <div className="absolute right-10 bottom-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

  <div className="absolute left-1/2 top-1/3 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl"></div>
</div>

      {/* Background Glow */}
      <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-lg text-blue-400">Hello, I'm</p>

          <h1 className="mt-3 text-7xl font-extrabold tracking-tight text-white">
            Aditi <span className="text-blue-500">Jain</span>
          </h1>

          <h2 className="mt-5 text-3xl font-semibold text-gray-200">
  Full Stack Developer • C++ • SQL
</h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
  Computer Science undergraduate passionate about building
  responsive web applications, solving Data Structures &
  Algorithms problems in C++, and creating data-driven
  solutions using SQL. Currently seeking Software Development
  Internship opportunities.
</p>

          <div className="mt-8 flex gap-4">

            <a
  href="/resume.pdf"
  download
  className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105"
>
  Download Resume
</a>
            <button className="rounded-xl border border-blue-500 px-7 py-3 text-white transition-all duration-300 hover:scale-105 hover:bg-blue-600">
              View Projects
            </button>
          </div>

          <div className="mt-8 flex gap-6 text-3xl text-white">
  <FaGithub className="cursor-pointer transition hover:text-blue-500 hover:scale-110" />

  <FaLinkedin className="cursor-pointer transition hover:text-blue-500 hover:scale-110" />

  <FaEnvelope className="cursor-pointer transition hover:text-blue-500 hover:scale-110" />
</div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <Image
            src="/profile.png"
            alt="Aditi Jain"
            width={300}
            height={300}
            priority
           className="rounded-full border-4 border-blue-500 object-cover shadow-[0_0_80px_rgba(37,99,235,0.5)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_100px_rgba(59,130,246,0.7)]"
          />
        </motion.div>
      </div>
      <div className="mt-12 grid grid-cols-3 gap-5 max-w-lg">

  <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-5 text-center backdrop-blur-md">
    <h3 className="text-3xl font-bold text-blue-500">3</h3>
    <p className="mt-2 text-sm text-gray-400">
      Projects
    </p>
  </div>

  <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-5 text-center backdrop-blur-md">
    <h3 className="text-3xl font-bold text-blue-500">150+</h3>
    <p className="mt-2 text-sm text-gray-400">
      DSA Problems
    </p>
  </div>

  <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-5 text-center backdrop-blur-md">
    <h3 className="text-3xl font-bold text-blue-500">3rd</h3>
    <p className="mt-2 text-sm text-gray-400">
      Year B.Tech
    </p>
  </div>

</div>

 {/* 👇 Scroll Indicator YAHAN add karna hai */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-blue-500">
          <div className="mt-2 h-2 w-2 rounded-full bg-blue-500"></div>
        </div>
      </div>
    </section>
  );
}