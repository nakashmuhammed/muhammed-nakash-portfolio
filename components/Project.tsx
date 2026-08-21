"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { projects } from "@/data/project";

export default function Projects() {
  const [current, setCurrent] = useState(0);

  const nextProject = () => {
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrent((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const project = projects[current];

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
      <AnimatePresence mode="wait">
        <motion.div
          key={project.title}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -80 }}
          transition={{ duration: 0.4 }}
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          {/* LEFT */}
          <div>
            <h2 className="text-7xl font-bold text-white/20">
              {String(current + 1).padStart(2, "0")}
            </h2>

            <h3 className="mt-4 text-5xl font-bold">{project.title}</h3>

            <p className="mt-6 text-gray-400">{project.description}</p>

            <p className="mt-6 text-gray-300">
              <span className="font-semibold text-white">My Contribution:</span>{" "}
              {project.contribution}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 flex gap-4">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3"
                >
                  <FiExternalLink />
                  Live Demo
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-gray-700 px-5 py-3"
                >
                  <FiGithub />
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/40 p-4">
            <img
              src={project.image}
              alt={project.title}
              className="w-full rounded-2xl"
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ARROWS */}
      <div className="mt-10 flex justify-end gap-3">
        <button
          onClick={prevProject}
          className="rounded-xl bg-blue-600 p-4 hover:bg-blue-700"
        >
          <FiChevronLeft size={24} />
        </button>

        <button
          onClick={nextProject}
          className="rounded-xl bg-blue-600 p-4 hover:bg-blue-700"
        >
          <FiChevronRight size={24} />
        </button>
      </div>

      {/* COUNTER */}
      <div className="mt-4 text-right text-gray-500">
        {String(current + 1).padStart(2, "0")} /{" "}
        {String(projects.length).padStart(2, "0")}
      </div>
    </section>
  );
}
