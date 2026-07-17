"use client";

import { motion } from "framer-motion";

const skills = [
  "C++",
  "SQL",
  "JavaScript",
  "React.js",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Git & GitHub",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-white"
        >
          My <span className="text-blue-500">Skills</span>
        </motion.h2>

        <p className="text-center text-gray-400 mt-5">
          Technologies I'm currently working with.
        </p>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8 mt-20">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-slate-700 bg-slate-900 p-10 text-center hover:border-blue-500 hover:-translate-y-3 transition-all duration-300 cursor-pointer"
            >

              <h3 className="text-2xl font-bold text-white">
                {skill}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}