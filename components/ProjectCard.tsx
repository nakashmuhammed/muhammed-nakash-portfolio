"use client";

import Image from "next/image";
import { FiArrowUpRight, FiGithub, FiCheckCircle, FiActivity } from "react-icons/fi";
import { type Project } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  const isFeatured = project.featured;

  const accentStyles: Record<string, { badge: string; pill: string; glow: string; highlight: string }> = {
    emerald: {
      badge: "bg-emerald-950/80 border-emerald-500/30 text-emerald-300",
      pill: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      glow: "from-emerald-500/10 to-transparent",
      highlight: "text-emerald-400",
    },
    indigo: {
      badge: "bg-indigo-950/80 border-indigo-500/30 text-indigo-300",
      pill: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      glow: "from-indigo-500/10 to-transparent",
      highlight: "text-indigo-400",
    },
    blue: {
      badge: "bg-blue-950/80 border-blue-500/30 text-blue-300",
      pill: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      glow: "from-blue-500/10 to-transparent",
      highlight: "text-blue-400",
    },
    amber: {
      badge: "bg-amber-950/80 border-amber-500/30 text-amber-300",
      pill: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      glow: "from-amber-500/10 to-transparent",
      highlight: "text-amber-400",
    },
    cyan: {
      badge: "bg-cyan-950/80 border-cyan-500/30 text-cyan-300",
      pill: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      glow: "from-cyan-500/10 to-transparent",
      highlight: "text-cyan-400",
    },
    purple: {
      badge: "bg-purple-950/80 border-purple-500/30 text-purple-300",
      pill: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      glow: "from-purple-500/10 to-transparent",
      highlight: "text-purple-400",
    },
  };

  const style = accentStyles[project.accent] || accentStyles.emerald;

  return (
    <article
      className={`glass-card glass-card-hover relative overflow-hidden rounded-2xl border border-slate-800 p-6 sm:p-8 flex flex-col justify-between ${
        isFeatured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Top ambient radial glow */}
      <div
        className={`pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-gradient-to-b ${style.glow} blur-3xl opacity-60`}
      />

      <div className="relative">
        {/* Header row: Category & Number */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${style.badge}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {project.category}
            </span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              {project.role}
            </span>
          </div>
          <span className="font-mono text-sm font-semibold text-slate-500">
            {project.number} / 05
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="mt-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-mono uppercase tracking-widest text-slate-400">
            {project.subtitle}
          </p>
        </div>

        {/* Project Image Preview (if available) */}
        {project.image && !isFeatured && (
          <div className="mt-5 relative w-full h-48 sm:h-56 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80 group">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Main description */}
        <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
          {project.description}
        </p>

        {/* Key Business / Project Impact Badge */}
        <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 flex items-start gap-3">
          <FiActivity className={`mt-0.5 shrink-0 text-base ${style.highlight}`} />
          <p className="text-xs sm:text-sm text-slate-300 leading-snug">
            <strong className="text-white">Impact / Result: </strong>
            {project.impact}
          </p>
        </div>

        {/* Featured Visual preview for FINORA & CRM */}
        {isFeatured && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Highlights bullets */}
            <div className="md:col-span-7 space-y-2">
              <span className="text-xs font-mono uppercase text-slate-400 tracking-wider block mb-2">
                Technical Highlights
              </span>
              {project.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <FiCheckCircle className={`mt-0.5 shrink-0 text-sm ${style.highlight}`} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Interactive Simulated UI Card */}
            <div className="md:col-span-5 rounded-xl border border-slate-800 bg-slate-950/80 p-4 shadow-xl">
              {project.id === "finora" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-[10px] font-mono text-emerald-400">
                      FINORA LEDGER · LIVE
                    </span>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-slate-900/80 p-2.5">
                      <p className="text-[10px] text-slate-400">Collections</p>
                      <p className="text-sm font-bold font-mono text-emerald-400">AED 42,500</p>
                    </div>
                    <div className="rounded-lg bg-slate-900/80 p-2.5">
                      <p className="text-[10px] text-slate-400">Dues Cleared</p>
                      <p className="text-sm font-bold font-mono text-cyan-400">94.2%</p>
                    </div>
                  </div>
                  <div className="h-16 flex items-end gap-1.5 pt-2">
                    {[38, 62, 45, 80, 65, 95, 70, 88, 100, 78].map((val, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-sm transition-all ${
                          i === 8 ? "bg-emerald-400" : "bg-slate-700/60"
                        }`}
                        style={{ height: `${val}%` }}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 text-center font-mono">
                    Supabase PostgreSQL Cloud Storage
                  </p>
                </div>
              ) : project.image ? (
                <div className="relative w-full h-44 overflow-hidden rounded-lg border border-slate-800">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-[10px] font-mono text-indigo-400">
                      CRM PIPELINE + AI BOT
                    </span>
                    <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30">
                      Live
                    </span>
                  </div>
                  <div className="space-y-1.5 text-[11px]">
                    <div className="rounded bg-slate-900 p-2 border border-slate-800">
                      <p className="text-slate-300 font-medium">Deals Management</p>
                      <p className="text-[10px] text-slate-400">Drag &amp; drop stage pipeline</p>
                    </div>
                    <div className="rounded bg-indigo-950/40 p-2 border border-indigo-500/30 text-indigo-200">
                      <span className="font-semibold text-indigo-400">🤖 AI Bot:</span> &quot;3 Deals scheduled for closing this week.&quot;
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Highlights for non-featured projects */}
        {!isFeatured && (
          <div className="mt-4 space-y-2">
            {project.highlights.slice(0, 3).map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                <FiCheckCircle className={`mt-0.5 shrink-0 text-sm ${style.highlight}`} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}

        {/* Metrics Grid */}
        {project.metrics && (
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-4">
            {project.metrics.map((metric, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-white">
                  {metric.value}
                </span>
                <span className="text-[11px] text-slate-400">{metric.label}</span>
                {i < project.metrics!.length - 1 && (
                  <span className="text-slate-700">|</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer row: Tech chips & Action Links */}
      <div className="relative mt-8 pt-6 border-t border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-[11px] font-mono text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2.5">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition shadow-md shadow-emerald-500/20"
              >
                Live Demo <FiArrowUpRight className="text-sm" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white hover:border-slate-600 transition"
              >
                <FiGithub className="text-xs" /> Code Repository
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
