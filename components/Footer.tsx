"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6"
        >
          {/* Logo */}
          <h2 className="text-3xl font-bold tracking-wide">
            <span className="text-blue-500">M</span>N
          </h2>

          {/* Name */}
          <div className="text-center">
            <h3 className="text-xl font-semibold">
              Muhammed Nakash
            </h3>

            <p className="mt-2 text-gray-400">
            Full Stack Developer | MERN Stack Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-5">
            <a
              href="https://github.com/nakashmuhammed"
              target="_blank"
              className="rounded-full border border-gray-700 p-3 transition-all duration-300 hover:border-blue-500 hover:text-blue-500"
            >
              <FiGithub size={20} />
            </a>

            <a
              href="http://linkedin.com/in/muhammed-nakash-latheef-b61033355"
              target="_blank"
              className="rounded-full border border-gray-700 p-3 transition-all duration-300 hover:border-blue-500 hover:text-blue-500"
            >
              <FiLinkedin size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Muhammed Nakash. All Rights Reserved.
          </p>

          {/* Built With */}
          <p className="text-center text-sm text-gray-600">
            Built with ❤️ using Next.js, TypeScript & Tailwind CSS
          </p>

          {/* Scroll To Top */}
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="mt-4 rounded-full bg-blue-600 p-3 transition-all duration-300 hover:scale-110 hover:bg-blue-700"
            aria-label="Scroll to top"
          >
            <FiArrowUp />
          </button>
        </motion.div>

      </div>
    </footer>
  );
}