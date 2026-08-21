"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 px-6 md:flex-row">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl md:-ml-16"
        >
          <p className="mb-4 font-medium text-blue-400">Software Developer</p>

          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            Hi, I'm <br />
            <span className="text-blue-500">Muhammed Nakash</span>
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-gray-200">
            Full Stack MERN Developer
          </h2>

          <p className="mt-2 text-blue-400">
            BCA Graduate • 6-Month MERN Stack Internship
          </p>

          {/* <div className="mt-4 inline-flex rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400">
            ● Open to Opportunities
          </div> */}

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            Full Stack MERN Developer with hands-on experience building
            responsive web applications, REST APIs, and scalable backend systems
            using React, Next.js, Node.js, Express.js, MongoDB, and TypeScript.
          </p>

          {/* Skills */}
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "React",
              "Next.js",
              "Node.js",
              "MongoDB",
              "TypeScript",
              "REST APIs",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="rounded-xl border border-gray-600 px-6 py-3 text-white transition hover:border-blue-500 hover:text-blue-400"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          whileHover={{ scale: 1.05 }}
          className="flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-4 border-blue-500 bg-gray-900 shadow-2xl shadow-blue-500/30 md:h-72 md:w-72"
        >
          <Image
            src="/profile.png"
            alt="Muhammed Nakash"
            width={320}
            height={320}
            className="h-full w-full rounded-full object-cover"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
