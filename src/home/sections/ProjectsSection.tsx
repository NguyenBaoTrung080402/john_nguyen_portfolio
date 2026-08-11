"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2, ArrowUpRight, Users } from "lucide-react";
import { PROJECTS_DATA } from "@/utils/constants/portfolio";
import { TiltCard } from "@/components/portfolio/TiltCard";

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
      className={`section-divider relative overflow-hidden border-t border-white/5 px-6 py-24 lg:px-12 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_24%,rgba(0,240,255,0.07),transparent_22%),radial-gradient(circle_at_78%_18%,rgba(59,130,246,0.12),transparent_24%),linear-gradient(180deg,rgba(5,9,20,0.94)_0%,rgba(3,7,18,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-25" />

      <div className="relative mx-auto max-w-7xl space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 font-mono">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#00F0FF] uppercase tracking-widest">
              <FolderGit2 className="h-4 w-4" />
              <span>04 // FEATURED PRODUCTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              PROJECT SHOWCASE.
            </h2>
            <p className="text-sm text-white/60 max-w-xl font-sans">
              Production-ready web applications built for Japanese enterprise clients, workflow automation, and scalable platforms.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 text-xs">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = filterCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setState((prev) => ({ ...prev, filterCategory: cat }))
                  }
                  className={`rounded-lg px-4 py-2 transition-all font-semibold ${
                    isActive
                      ? "bg-[#00F0FF] text-[#030712] font-bold shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                      : "border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard
                  accentColor={project.accent}
                  onClick={() => onSelectProject?.(project)}
                  className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl glass-panel-interactive p-6"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_42%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-15 transition-opacity duration-300 group-hover:opacity-45 blur-2xl"
                    style={{ backgroundColor: project.accent }}
                  />

                  <div className="space-y-5 font-mono">
                    <div className="flex items-center justify-between gap-3 text-[10px] text-white/40">
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-white/70">
                        {project.category}
                      </span>
                      <span>{project.period}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-extrabold text-white transition-colors group-hover:text-[#00F0FF]">
                        {project.name}
                      </h3>
                      <p className="text-xs text-white/60 font-sans leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="space-y-3 rounded-2xl border border-white/10 bg-white/3 p-4">
                      <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-white/35">
                        <span>Role</span>
                        <span>Team</span>
                      </div>
                      <div className="flex items-center justify-between gap-3 text-sm text-white/85">
                        <span className="font-semibold">{project.role}</span>
                        <span className="flex items-center gap-1.5 text-white/65">
                          <Users className="h-3.5 w-3.5 text-[#00F0FF]" />
                          {project.teamSize}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-white/80 font-sans leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-5">
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.02)_46%,rgba(0,240,255,0.06)_100%)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_34%)]" />
                      <div className="relative flex items-end justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="h-24 rounded-xl border border-white/10 bg-[linear-gradient(180deg,rgba(3,7,18,0.2)_0%,rgba(3,7,18,0.72)_100%)] p-3">
                            <div className="flex h-full items-end gap-2">
                              <div className="h-5 w-1/4 rounded-full bg-white/15" />
                              <div className="h-12 w-1/5 rounded-full bg-[#00F0FF]/30" />
                              <div className="h-8 w-1/4 rounded-full bg-[#8B5CF6]/35" />
                              <div className="h-16 w-1/6 rounded-full bg-white/10" />
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/35">
                            <span>Preview</span>
                            <span>Case Study</span>
                          </div>
                        </div>
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/4 text-[10px] text-white/55">
                          3D
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-mono text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 5 && (
                        <span className="rounded-full border border-[#00F0FF]/20 bg-[#00F0FF]/10 px-2.5 py-1 text-[10px] font-mono text-[#00F0FF]">
                          +{project.techStack.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-mono text-white/50">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#00F0FF] font-bold">OUTCOME</span>
                        <span>{project.metrics}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#00F0FF] font-bold">
                        <span>OPEN</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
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
