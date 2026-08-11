"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2, ArrowUpRight, Users } from "lucide-react";
import { PROJECTS_DATA } from "@/utils/constants/portfolio";
import { TiltCard } from "@/components/portfolio/TiltCard";
import { ThreeCanvas } from "@/components/portfolio/ThreeCanvas";

const PROJECT_CATEGORIES = [
  "All",
  "Full-Stack System",
  "Japanese Enterprise",
  "Education Tech",
  "Communication & SaaS",
] as const;

const ProjectsSection: IProjectsSectionComponent<IProjectsSectionProps> = (props) => {
  const { className, onSelectProject } = props;

  const [state, setState] = useState<IProjectsSectionState>({
    filterCategory: "All",
    hoveredProjectId: null,
  });

  const { filterCategory } = state;

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    return filterCategory === "All" || p.category === filterCategory;
  });

  return (
    <section
      id="projects"
      className={`relative py-24 px-6 lg:px-12 bg-transparent border-t border-white/10 ${className ?? ""}`}
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header with 3D HyperCube Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center font-mono">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-xs text-neutral-400 uppercase tracking-widest">
              <FolderGit2 className="h-4 w-4" />
              <span>04 // FEATURED PRODUCTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              PROJECT SHOWCASE.
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl font-sans">
              Production-ready web applications built for Japanese enterprise clients, workflow automation, and scalable platforms.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <ThreeCanvas mode="hypercube" />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 text-xs font-mono border-b border-white/10 pb-4">
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = filterCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, filterCategory: cat }))
                }
                className={`rounded-lg px-4 py-2 transition-all font-semibold cursor-pointer ${
                  isActive
                    ? "bg-white text-[#050505] font-bold shadow-md"
                    : "border border-white/10 bg-[#0A0A0A] text-neutral-400 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard
                  accentColor="#FFFFFF"
                  onClick={() => onSelectProject?.(project)}
                  className="group cursor-pointer rounded-2xl glass-panel-interactive p-6 flex flex-col justify-between space-y-6 relative overflow-hidden h-full border border-white/10 hover:border-white/30"
                >
                  {/* Card Top Meta */}
                  <div className="space-y-3 font-mono">
                    <div className="flex items-center justify-between text-[10px] text-neutral-500">
                      <span className="rounded bg-white/5 px-2.5 py-1 border border-white/10 text-white">
                        {project.category}
                      </span>
                      <span>{project.period}</span>
                    </div>

                    <h3 className="text-xl font-extrabold text-white transition-colors leading-snug">
                      {project.name}
                    </h3>
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-300 font-sans leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Meta details */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 pt-3 border-t border-white/10">
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-white" />
                      <span>{project.teamSize}</span>
                    </div>

                    <div className="flex items-center gap-1 text-white font-bold group-hover:underline">
                      <span>CASE STUDY</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-white">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export { ProjectsSection };
