"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#020617] py-28 px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >

        <h2 className="text-5xl font-bold text-center text-white">
          About <span className="text-blue-500">Me</span>
        </h2>

        <p className="text-center text-gray-400 mt-5 max-w-2xl mx-auto">
          A passionate Computer Science undergraduate with a
          strong interest in Software Development,
          Problem Solving and building modern web applications.
        </p>

        <div className="grid md:grid-cols-2 gap-14 mt-20">

          <div>

            <h3 className="text-3xl font-bold text-white">
              Who am I?
            </h3>

            <p className="mt-8 text-gray-400 leading-9">

              I'm Aditi Jain, currently pursuing B.Tech in
              Computer Science Engineering.

              <br /><br />

              I enjoy solving programming problems,
              building responsive web applications,
              and continuously improving my development
              skills.

              <br /><br />

              Currently, I'm focused on strengthening my
              knowledge in C++, SQL, JavaScript,
              React.js and modern web technologies while
              working on real-world projects.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

              <h2 className="text-5xl font-bold text-blue-500">
                3+
              </h2>

              <p className="text-gray-400 mt-4">
                Projects
              </p>

            </div>

            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

              <h2 className="text-5xl font-bold text-blue-500">
                3rd
              </h2>

              <p className="text-gray-400 mt-4">
                Year Student
              </p>

            </div>

            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

              <h2 className="text-5xl font-bold text-blue-500">
                8+
              </h2>

              <p className="text-gray-400 mt-4">
                Technical Skills
              </p>

            </div>

            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

              <h2 className="text-5xl font-bold text-blue-500">
                100%
              </h2>

              <p className="text-gray-400 mt-4">
                Learning Mindset
              </p>

            </div>

          </div>

        </div>

      </motion.div>
    </section>
  );
}