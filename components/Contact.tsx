"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-28 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-white"
        >
          Let's <span className="text-blue-500">Connect</span>
        </motion.h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          I'm currently looking for internship opportunities and
          exciting projects. Feel free to connect with me.
        </p>

        <div className="flex justify-center gap-8 mt-12 text-4xl">

          <a
            href="mailto:jainaditi9846@gmail.com"
            className="hover:text-blue-500 transition"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://github.com/JainAditi123"
            target="_blank"
            className="hover:text-blue-500 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/aditi-jain-2888b333a/"
            target="_blank"
            className="hover:text-blue-500 transition"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>
    </section>
  );
}