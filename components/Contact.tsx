"use client";

import { motion } from "framer-motion";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiDownload,
} from "react-icons/fi";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold">
          Let's Work Together 🚀
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          I'm a passionate MERN Stack Developer focused on building modern,
          responsive and user-friendly web applications. I'm currently open to
          Frontend and Full Stack opportunities, especially in the UAE.
          Feel free to reach out if you'd like to work together.
        </p>
      </motion.div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {/* Email */}
        <motion.a
          whileHover={{ y: -5 }}
          href="mailto:muhammednakash23@gmail.com"
          className="flex items-center gap-4 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-blue-500"
        >
          <FiMail className="text-3xl text-blue-500" />

          <div>
            <h3 className="font-semibold">Email</h3>
            <p className="text-gray-400">
              muhammednakash23@gmail.com
            </p>
          </div>
        </motion.a>

        {/* LinkedIn */}
        <motion.a
          whileHover={{ y: -5 }}
          href="http://linkedin.com/in/muhammed-nakash-latheef-b61033355"
          target="_blank"
          className="flex items-center gap-4 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-blue-500"
        >
          <FiLinkedin className="text-3xl text-blue-500" />

          <div>
            <h3 className="font-semibold">LinkedIn</h3>
            <p className="text-gray-400">
              Connect with me
            </p>
          </div>
        </motion.a>

        {/* GitHub */}
        <motion.a
          whileHover={{ y: -5 }}
          href="https://github.com/nakashmuhammed"
          target="_blank"
          className="flex items-center gap-4 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-blue-500"
        >
          <FiGithub className="text-3xl text-blue-500" />

          <div>
            <h3 className="font-semibold">GitHub</h3>
            <p className="text-gray-400">
              View my repositories
            </p>
          </div>
        </motion.a>

        {/* Location */}
        <motion.div
          whileHover={{ y: -5 }}
          className="flex items-center gap-4 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-blue-500"
        >
          <FiMapPin className="text-3xl text-blue-500" />

          <div>
            <h3 className="font-semibold">Location</h3>
            <p className="text-gray-400">
              Kerala, India • Open to UAE Opportunities
            </p>
          </div>
        </motion.div>
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="resume\Muhammed_Nakash_Latheef_FlowCV_Resume_2026-06-24 (1).pdf"
          download
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 hover:bg-blue-700"
        >
          <FiDownload />
          Get Resume 
        </a>
      </div>
    </section>
  );
}