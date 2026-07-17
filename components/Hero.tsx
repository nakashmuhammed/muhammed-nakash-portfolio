"use client";

import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home"
     className="min-h-screen flex items-center pt-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 px-6 md:flex-row">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="max-w-2xl">
            <p className="mb-4 text-blue-400 font-medium">
              👋 Welcome to my portfolio
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Hi, I'm <br />
              <span className="text-blue-500">Muhammed Nakash</span>
            </h1>

            <h2 className="mt-6 text-2xl text-gray-300">
              Full Stack MERN Developer
            </h2>

            <p className="mt-8 max-w-xl leading-8 text-gray-400">
              React • Next.js • Node.js • Express.js • MongoDB • TypeScript
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold transition-all duration-300 hover:scale-105 hover:bg-blue-700">
                View Projects
                <FiArrowRight />
              </button>

              <button className="rounded-xl border border-gray-600 px-6 py-3 transition-all duration-300 hover:scale-105 hover:border-blue-500">
                <a
                  href="/Muhammed_Nakash_Resume.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2"
                >
                  <span>Download Resume</span>
                  <FiDownload className="h-5 w-5" />
                </a>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Side Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-4 border-blue-500 bg-gray-900 shadow-lg shadow-blue-500/20 md:h-80 md:w-80"
          whileHover={{ scale: 1.05 }}


      
        
        >
          <Image
            src="/profile.png"
            alt="Muhammed Nakash"
            width={320}
            height={320}
            className="h-full w-full rounded-full  object-[center_20%]"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
