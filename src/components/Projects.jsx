import { ExternalLink } from "lucide-react";
import { projects } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { Github } from "./SocialIcons";

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-[#0c1120]">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          label="My recent work"
          title="Featured Projects"
          subtitle="A selection of my academic, personal and research projects."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Reveal key={project.title}>
              <article className="glass group h-full overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-2 hover:border-indigo-400/40">
                <div className="h-52 overflow-hidden bg-slate-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 min-h-24 leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-5 border-t border-white/10 pt-5 text-sm">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-slate-300 hover:text-indigo-400"
                      >
                        <Github size={17} /> GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-slate-300 hover:text-indigo-400"
                      >
                        <ExternalLink size={17} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
