"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiDownload,
  FiCheck,
  FiCopy,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiTerminal,
} from "react-icons/fi";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiTailwindcss,
} from "react-icons/si";
import { profile } from "@/data/portfolio";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyCode = () => {
    const codeSnippet = `const developer = {
  name: "${profile.name}",
  role: "Software Developer",
  location: "${profile.location}",
  status: "Open to full-time opportunities",
  stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
  recentDeliveries: ["FINORA (UAE Client)", "CRM Deals Module (Upcode)", "E-Commerce App", "Solar Storm Prediction"]
};`;
    navigator.clipboard.writeText(codeSnippet);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex items-center"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 tech-grid-bg opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-emerald-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/3 -right-20 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Hero Intro */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-medium text-emerald-300 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Dubai, UAE · Open to opportunities</span>
            </div>

            {/* Role Eyebrow */}
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-emerald-400 font-semibold mb-3">
              Software Developer
            </p>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.9rem] font-bold tracking-tight text-white leading-[1.12]">
              Building practical, dependable{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                web applications.
              </span>
            </h1>

            {/* Bio summary */}
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              I’m <span className="text-white font-semibold">{profile.shortName}</span>, a BCA graduate based in Dubai. I develop web applications using React, Next.js, Node.js, and PostgreSQL. Recently shipped <span className="text-emerald-400 font-medium">FINORA</span> for a UAE typing center and contributed to a live CRM product at <span className="text-emerald-400 font-medium">Upcode Software Labs</span>.
            </p>

            {/* Key Tech Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-mono mr-1">Primary Tools:</span>
              {[
                { name: "React", icon: SiReact, color: "text-[#61dafb]" },
                { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
                { name: "Node.js", icon: SiNodedotjs, color: "text-[#68a063]" },
                { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#336791]" },
                { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#38bdf8]" },
              ].map((tech) => {
                const Icon = tech.icon;
                return (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300 font-medium"
                  >
                    <Icon className={`text-xs ${tech.color}`} />
                    {tech.name}
                  </span>
                );
              })}
            </div>

            {/* CTA Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/25 group"
              >
                View Projects
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-5 py-3.5 text-sm font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition"
              >
                <FiDownload className="text-emerald-400" /> Download CV
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3.5 text-xs sm:text-sm font-mono text-slate-300 hover:text-white hover:border-slate-700 transition"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <FiCheck className="text-emerald-400 text-base" /> Copied!
                  </>
                ) : (
                  <>
                    <FiCopy className="text-slate-400" />
                    <span className="hidden sm:inline">{profile.email}</span>
                    <span className="sm:hidden">Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="mt-12 w-full grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 pt-6">
              {profile.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-bold font-mono text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-400 mt-1 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Clean Interactive Code / Terminal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg">
              {/* Subtle ambient blur behind terminal */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-cyan-500/10 to-indigo-500/20 blur-xl opacity-75" />

              {/* Terminal Card Window */}
              <div className="relative rounded-2xl border border-slate-800 bg-[#0a0f1d]/95 shadow-2xl backdrop-blur-xl overflow-hidden">
                {/* Terminal Titlebar */}
                <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/90 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                    <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                    <span className="ml-2 flex items-center gap-1.5 text-xs font-mono text-slate-400">
                      <FiTerminal className="text-slate-500" />
                      developer.config.ts
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-1 text-[11px] font-mono text-slate-300 hover:text-white hover:border-slate-600 transition"
                    title="Copy code snippet"
                  >
                    {codeCopied ? (
                      <>
                        <FiCheck className="text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <FiCopy className="text-slate-400" /> Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Code Editor Body */}
                <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto text-slate-300">
                  <div className="text-slate-500">{"// Muhammed Nakash Latheef"}</div>
                  <div className="mt-1">
                    <span className="text-pink-400">const</span>{" "}
                    <span className="text-emerald-400">developer</span>{" "}
                    <span className="text-pink-400">=</span> &#123;
                  </div>

                  <div className="pl-4">
                    <span className="text-cyan-300">name</span>:{" "}
                    <span className="text-amber-300">&quot;{profile.name}&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-cyan-300">role</span>:{" "}
                    <span className="text-amber-300">&quot;Software Developer&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-cyan-300">location</span>:{" "}
                    <span className="text-amber-300">&quot;Dubai, UAE&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-cyan-300">availability</span>:{" "}
                    <span className="text-amber-300">&quot;Open to full-time roles&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-cyan-300">coreStack</span>: [
                    <span className="text-amber-300">&quot;React&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;Node.js&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;PostgreSQL&quot;</span>],
                  </div>

                  <div className="pl-4">
                    <span className="text-cyan-300">recentWork</span>: [
                    <div className="pl-4 text-emerald-400">
                      &quot;FINORA · UAE Typing Center financial app&quot;,
                    </div>
                    <div className="pl-4 text-emerald-400">
                      &quot;CRM Deals Module · Upcode Software Labs&quot;,
                    </div>
                    <div className="pl-4 text-emerald-400">
                      &quot;E-Commerce Platform · Next.js &amp; Redux&quot;,
                    </div>
                    <div className="pl-4 text-emerald-400">
                      &quot;Solar Storm Prediction · BCA ML Project&quot;,
                    </div>
                    ],
                  </div>

                  <div>&#125;;</div>
                </div>

                {/* Terminal Bottom Status Bar */}
                <div className="border-t border-slate-800/90 bg-slate-950/80 px-4 py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-[11px] text-emerald-300">
                      Dubai · In-person / Onsite ready
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="text-slate-400 hover:text-white transition"
                    >
                      <FiGithub className="text-xs" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="text-slate-400 hover:text-white transition"
                    >
                      <FiLinkedin className="text-xs" />
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label="Send Email"
                      className="text-slate-400 hover:text-white transition"
                    >
                      <FiMail className="text-xs" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
