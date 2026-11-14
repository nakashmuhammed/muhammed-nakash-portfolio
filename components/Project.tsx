"use client";

import { useState } from "react";
import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import SectionTitle from "./SectionTitle";

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const categories = [
    "All",
    "Client Work",
    "Web Development",
    "Academic",
    "Enterprise",
    "Healthcare",
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 lg:py-28 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            badge="Selected Work"
            title="Featured applications &"
            highlight="production systems."
            description="Production deliverables, full-stack web applications, CRM modules, and academic machine learning research."
          />

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-900/80 p-1.5 self-start md:self-auto backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                  filter === cat
                    ? "bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
