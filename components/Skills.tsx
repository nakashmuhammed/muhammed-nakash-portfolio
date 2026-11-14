"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiSupabase,
  SiGit,
  SiGithub,
  SiVercel,
  SiPostman,
  SiVite,
} from "react-icons/si";
import { FiDatabase, FiServer, FiTerminal } from "react-icons/fi";
import { skillsByCategory } from "@/data/portfolio";
import SectionTitle from "./SectionTitle";

// Icon mapping helper
const iconMap: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
  react: { icon: SiReact, color: "text-[#61dafb]" },
  nextjs: { icon: SiNextdotjs, color: "text-white" },
  typescript: { icon: SiTypescript, color: "text-[#3178c6]" },
  javascript: { icon: SiJavascript, color: "text-[#f7df1e]" },
  tailwind: { icon: SiTailwindcss, color: "text-[#38bdf8]" },
  redux: { icon: SiRedux, color: "text-[#764abc]" },
  html: { icon: SiHtml5, color: "text-[#e34f26]" },
  css: { icon: SiTailwindcss, color: "text-[#1572b6]" },
  nodejs: { icon: SiNodedotjs, color: "text-[#68a063]" },
  express: { icon: SiExpress, color: "text-slate-200" },
  postgresql: { icon: SiPostgresql, color: "text-[#336791]" },
  mongodb: { icon: SiMongodb, color: "text-[#47a248]" },
  api: { icon: FiServer, color: "text-emerald-400" },
  supabase: { icon: SiSupabase, color: "text-[#3ecf8e]" },
  jwt: { icon: FiDatabase, color: "text-indigo-400" },
  database: { icon: FiDatabase, color: "text-cyan-400" },
  git: { icon: SiGit, color: "text-[#f05032]" },
  github: { icon: SiGithub, color: "text-white" },
  vercel: { icon: SiVercel, color: "text-white" },
  postman: { icon: SiPostman, color: "text-[#ff6c37]" },
  vite: { icon: SiVite, color: "text-[#646cff]" },
  vscode: { icon: FiTerminal, color: "text-[#007acc]" },
  axios: { icon: FiServer, color: "text-[#5a29e4]" },
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend & Data" },
    { id: "tools", label: "DevOps & Tools" },
  ];

  const filteredCategories =
    activeTab === "all"
      ? skillsByCategory
      : activeTab === "frontend"
      ? [skillsByCategory[0]]
      : activeTab === "backend"
      ? [skillsByCategory[1]]
      : [skillsByCategory[2]];

  return (
    <section id="skills" className="relative py-20 lg:py-28 overflow-hidden bg-slate-950/40">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            badge="Technical Toolkit"
            title="Engineered with modern,"
            highlight="battle-tested technologies."
            description="The libraries, frameworks, and database architectures I leverage across full-stack projects."
          />

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-900/80 p-1.5 self-start md:self-auto backdrop-blur-md">
            {categories.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Category Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCategories.map((group, groupIdx) => (
              <div
                key={group.category}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {group.category}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {group.description}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded">
                      0{groupIdx + 1}
                    </span>
                  </div>

                  {/* Skills Grid inside Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {group.skills.map((skill) => {
                      const iconConfig = iconMap[skill.icon] || {
                        icon: FiServer,
                        color: "text-emerald-400",
                      };
                      const Icon = iconConfig.icon;
                      return (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5 hover:border-slate-700 hover:bg-slate-850 transition group"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/80 border border-slate-700/50 group-hover:scale-110 transition-transform">
                            <Icon className={`text-base ${iconConfig.color}`} />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs font-medium text-slate-200 truncate group-hover:text-emerald-300 transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {skill.level}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Proficiency:</span>
                  <span className="font-mono text-emerald-400">
                    Industry Standard
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
