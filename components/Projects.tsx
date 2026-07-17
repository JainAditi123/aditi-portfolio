"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Student Placement Analysis System",
    description:
      "A web application for analyzing student placement data with interactive dashboards and authentication.",
    tech: "React • SQL • JavaScript",
  },
  {
    title: "Movie Ticket Reservation System",
    description:
      "A DBMS project to manage seat booking, customer records and ticket reservations.",
    tech: "SQL • DBMS",
  },
  {
    title: "Complaint Management System",
    description:
      "A platform where users can register and track complaints efficiently.",
    tech: "JavaScript • SQL",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#020617] py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-5xl text-center font-bold text-white"
        >
          Featured <span className="text-blue-500">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="rounded-3xl border border-slate-700 bg-slate-900 p-8"
            >

              <h3 className="text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mt-5 text-gray-400 leading-8">
                {project.description}
              </p>

              <div className="mt-6 text-blue-400">
                {project.tech}
              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}