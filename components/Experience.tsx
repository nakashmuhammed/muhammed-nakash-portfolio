"use client";

import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBriefcase,
  FaLaptopCode,
} from "react-icons/fa";

const timeline = [
  {
    icon: <FaGraduationCap />,
    title: "BCA Graduate",
    subtitle: "Bangalore North University",
    period: "2022 – 2025",
    description:
      "Completed Bachelor of Computer Applications with a strong foundation in programming, databases, and software development.",
  },

   {
    icon: <FaBriefcase />,
    title: "AI & ML Internship",
    subtitle: "Cranes Varsity, Bangalore",
    period: "2024 • 1 Month",
    description:
      "Completed a one-month internship in Artificial Intelligence and Machine Learning, gaining practical exposure to Python, data analysis, and machine learning fundamentals.",
  },

  {
    icon: <FaLaptopCode />,
    title: "MERN Stack Internship Training",
    subtitle: "Upcode Software Labs",
    period: "2025 – Present",
    description:
      "Currently undergoing internship training in the MERN stack, building real-world full-stack applications using React, Next.js, Node.js, Express.js, MongoDB, TypeScript, Tailwind CSS, and REST APIs.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold">
          Experience & Education
        </h2>

        <p className="mt-4 text-gray-400">
          My journey towards becoming a Full Stack MERN Developer.
        </p>
      </motion.div>

      <div className="mt-16 space-y-8">
        {timeline.map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border border-gray-800 bg-gray-900/60 p-8 transition hover:border-blue-500"
          >
            <div className="flex items-start gap-5">
              <div className="rounded-full bg-blue-500/10 p-4 text-2xl text-blue-500">
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-blue-500">
                  {item.period}
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-400">
                  {item.subtitle}
                </p>

                <p className="mt-4 leading-7 text-gray-300">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}