"use client";

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

interface ProjectCardProps {
  title: string;
  type: string;
  description: string;
  contribution: string;
  tech: string[];
  live?: string;
  github?: string;
}

export default function ProjectCard({
  title,
  type,
  description,
  contribution,
  tech,
  live,
  github,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="rounded-2xl border border-gray-800 bg-gray-900/60 p-8"
    >
      <p className="text-blue-500">{type}</p>

      <h3 className="mt-2 text-3xl font-bold">{title}</h3>

      <p className="mt-5 text-gray-400">{description}</p>

      <p className="mt-5 text-sm text-gray-300">
        <span className="font-semibold text-white">
          My Contribution:
        </span>{" "}
        {contribution}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        {live && (
          <a
            href={live}
            target="_blank"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3"
          >
            <FiExternalLink />
            Live Demo
          </a>
        )}

        {github && (
          <a
            href={github}
            target="_blank"
            className="flex items-center gap-2 rounded-xl border border-gray-700 px-5 py-3"
          >
            <FiGithub />
            Repository
          </a>
        )}
      </div>
    </motion.div>
  );
}