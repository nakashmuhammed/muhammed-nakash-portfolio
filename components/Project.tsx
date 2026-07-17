import ProjectCard from "./ProjectCard";
import { projects } from "@/data/project";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <h2 className="text-4xl font-bold">
        Featured Projects
      </h2>

      <p className="mt-4 text-gray-400">
        Projects that demonstrate my frontend and full-stack development skills.
      </p>

      <div className="mt-16 space-y-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}