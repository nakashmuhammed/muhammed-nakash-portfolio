"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
} from "react-icons/fi";
import { experience, education, certifications } from "@/data/portfolio";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");

  return (
    <section id="experience" className="relative py-20 lg:py-28 overflow-hidden bg-slate-950/40">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            badge="Trajectory"
            title="Professional experience &"
            highlight="academic foundation."
            description="Proven track record in production client delivery, enterprise CRM engineering, and formal computer applications training."
          />

          {/* Toggle between Experience and Education */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1.5 self-start md:self-auto backdrop-blur-md">
            <button
              type="button"
              onClick={() => setActiveTab("experience")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === "experience"
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <FiBriefcase /> Work Experience
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("education")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === "education"
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <FiBookOpen /> Education &amp; Certs
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "experience" ? (
            <motion.div
              key="exp-list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              {experience.map((exp) => (
                <div
                  key={exp.role + exp.company}
                  className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800/90 hover:border-slate-700/80 transition"
                >
                  <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left details */}
                    <div className="lg:col-span-4 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          {exp.type}
                        </div>
                        <h3 className="text-xl font-bold text-white mt-3">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-emerald-400 mt-1">
                          {exp.company}
                        </p>
                        <div className="mt-3 space-y-1 text-xs text-slate-400">
                          <p className="flex items-center gap-1.5">
                            <FiCalendar className="text-slate-500" /> {exp.period}
                          </p>
                          <p className="flex items-center gap-1.5">
                            <FiMapPin className="text-slate-500" /> {exp.location}
                          </p>
                        </div>
                      </div>

                      {/* Tech badges */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {exp.badges.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 text-[11px] font-mono text-slate-300"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right highlights */}
                    <div className="lg:col-span-8 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-6 lg:pt-0 lg:pl-8">
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                        {exp.summary}
                      </p>
                      <div className="mt-4 space-y-2.5">
                        {exp.achievements.map((ach, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed"
                          >
                            <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-400 text-sm" />
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="edu-list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {/* Degree Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xl mb-5">
                    <FiBookOpen />
                  </div>
                  <span className="text-xs font-mono uppercase text-emerald-400 tracking-wider font-semibold">
                    Higher Education
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    {education.degree}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1 font-medium">
                    {education.institution}
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-2">
                    <FiMapPin className="text-emerald-400" /> {education.location} · {education.period}
                  </p>
                  <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-4">
                    {education.highlights}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                  <span>Major:</span>
                  <span className="font-mono text-emerald-400">Computer Applications</span>
                </div>
              </div>

              {/* Certifications Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-400 text-xl mb-5">
                    <FiAward />
                  </div>
                  <span className="text-xs font-mono uppercase text-indigo-400 tracking-wider font-semibold">
                    Professional Accreditations
                  </span>

                  <div className="mt-4 space-y-4">
                    {certifications.map((cert) => (
                      <div
                        key={cert.title}
                        className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-white">
                            {cert.title}
                          </h4>
                          <span className="font-mono text-[10px] text-indigo-300 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-500/30 shrink-0">
                            {cert.period}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-400 font-medium mt-1">
                          {cert.issuer}
                        </p>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                  <span>Verified Credentials:</span>
                  <span className="font-mono text-indigo-400">Authentic &amp; On File</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
