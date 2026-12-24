import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import type { Project } from "../../types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-white border border-zinc-200/90 hover:border-zinc-400 rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between hover:shadow-md"
    >
      <div>
        {/* macOS Window Top Bar */}
        <div className="px-4 py-2.5 bg-zinc-100/70 border-b border-zinc-200/80 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full bg-zinc-300 transition-colors duration-200 group-hover:bg-[#ff5f56] border border-black/5"
              title="Close"
            />
            <span
              className="w-3 h-3 rounded-full bg-zinc-300 transition-colors duration-200 group-hover:bg-[#ffbd2e] border border-black/5"
              title="Minimize"
            />
            <span
              className="w-3 h-3 rounded-full bg-zinc-300 transition-colors duration-200 group-hover:bg-[#27c93f] border border-black/5"
              title="Maximize"
            />
          </div>
        </div>

        {/* Project Screenshot */}
        <div className="aspect-video w-full bg-zinc-100 border-b border-zinc-200/80">
          <img
            src={project.image}
            alt={project.title}
            className="block h-full w-full object-contain"
          />
        </div>

        {/* Project Details */}
        <div className="p-6">
          <div className="flex items-center justify-between gap-4 mb-2.5">
            <h3 className="text-xl font-bold tracking-tight text-zinc-900 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-x-1">
              {project.title}
            </h3>

            {/* Links */}
            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded-md transition-all duration-200"
                  title="Source code"
                  aria-label={`${project.title} source code`}
                >
                  <GithubIcon size={18} />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded-md transition-all duration-200"
                  title="Live preview"
                  aria-label={`${project.title} live preview`}
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>

          <p className="text-zinc-600 text-sm leading-relaxed mb-5 font-normal motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-x-1">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 bg-zinc-100 text-zinc-700 text-xs font-medium rounded border border-zinc-200/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
