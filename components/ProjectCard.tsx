"use client";

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  type: string;
  description: string;
  contribution: string;
  tech: string[];
  image: string;
  live?: string;
  github?: string;
  frontend?: string;
backend?: string;
}

export default function ProjectCard({
  title,
  type,
  description,
  contribution,
  tech,
  image,
  live,
  github,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/60 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
    >
      {/* Project Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-sm font-medium text-blue-500">
          {type}
        </p>

        <h3 className="mt-2 text-2xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-4 text-gray-400">
          {description}
        </p>

        <p className="mt-4 text-sm text-gray-300">
          <span className="font-semibold text-white">
            My Contribution:
          </span>{" "}
          {contribution}
        </p>

        {/* Tech Stack */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-white transition hover:bg-blue-700"
            >
              <FiExternalLink />
              Live Demo
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-gray-700 px-4 py-3 text-white transition hover:border-gray-500"
            >
              <FiGithub />
              Repository
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}