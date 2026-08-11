"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Layers, Users, Calendar, Award, CheckCircle2, Cpu } from "lucide-react";

const ProjectModal: IProjectModalComponent<IProjectModalProps> = (props) => {
  const { project, onClose } = props;

  const [state, setState] = useState<IProjectModalState>({
    activeTab: "overview",
  });

  const { activeTab } = state;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const handleTabChange = (tab: "overview" | "architecture" | "highlights") => {
    setState({ activeTab: tab });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-[#00F0FF]/30 bg-[#0D121F] text-white shadow-2xl flex flex-col"
        >
          {/* Modal Header */}
          <div className="relative p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-[#0D121F] via-[#131B2E] to-[#0D121F]">
            <button
              type="button"
              onClick={onClose}
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 text-xs font-mono text-[#00F0FF] mb-2 uppercase tracking-widest">
              <span className="rounded bg-[#00F0FF]/10 px-2.5 py-1 border border-[#00F0FF]/30">
                {project.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-white/40" /> {project.period}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
              {project.name}
            </h2>
            <p className="text-sm text-white/70 max-w-2xl">{project.subtitle}</p>

            {/* Quick Meta Info */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-white/60">
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#00F0FF]" />
                <span>TEAM: <strong className="text-white">{project.teamSize}</strong></span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-[#8B5CF6]" />
                <span>ROLE: <strong className="text-white">{project.role}</strong></span>
              </div>
            </div>
          </div>

          {/* Modal Navigation Tabs */}
          <div className="flex border-b border-white/10 bg-white/5 px-6 sm:px-8 text-xs font-mono">
            <button
              type="button"
              onClick={() => handleTabChange("overview")}
              className={`py-3 px-4 font-bold border-b-2 transition-all ${
                activeTab === "overview"
                  ? "border-[#00F0FF] text-[#00F0FF] bg-[#00F0FF]/5"
                  : "border-transparent text-white/60 hover:text-white"
              }`}
            >
              PROJECT OVERVIEW
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("architecture")}
              className={`py-3 px-4 font-bold border-b-2 transition-all ${
                activeTab === "architecture"
                  ? "border-[#8B5CF6] text-[#8B5CF6] bg-[#8B5CF6]/5"
                  : "border-transparent text-white/60 hover:text-white"
              }`}
            >
              ARCHITECTURE & STACK
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("highlights")}
              className={`py-3 px-4 font-bold border-b-2 transition-all ${
                activeTab === "highlights"
                  ? "border-[#10B981] text-[#10B981] bg-[#10B981]/5"
                  : "border-transparent text-white/60 hover:text-white"
              }`}
            >
              HIGHLIGHTS & METRICS
            </button>
          </div>

          {/* Modal Scrollable Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                    EXECUTIVE SUMMARY
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>

                {project.metrics && (
                  <div className="rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/5 p-4 flex items-center gap-3">
                    <Award className="h-6 w-6 text-[#00F0FF] shrink-0" />
                    <div>
                      <span className="text-[11px] font-mono text-[#00F0FF] uppercase tracking-wider block">
                        KEY IMPACT & PERFORMANCE METRIC
                      </span>
                      <span className="text-sm font-bold text-white">{project.metrics}</span>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "architecture" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <Cpu className="h-4 w-4 text-[#8B5CF6]" /> SYSTEM ARCHITECTURE
                  </h3>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-xs text-white/90 leading-relaxed">
                    {project.architecture}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">
                    TECHNOLOGY STACK USED
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "highlights" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">
                  CORE TECHNICAL HIGHLIGHTS
                </h3>
                <div className="space-y-3">
                  {project.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-3.5 text-sm text-white/90"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-6 border-t border-white/10 bg-white/5 flex items-center justify-between">
            <span className="text-xs font-mono text-white/40 hidden sm:inline">
              PROJECT CASE STUDY // NGUYỄN BẢO TRUNG
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/10 px-5 py-2.5 text-xs font-mono text-white hover:bg-white/10 transition-all"
              >
                CLOSE
              </button>
              
              <a
                href="#contact"
                onClick={onClose}
                className="flex items-center gap-2 rounded-lg bg-[#00F0FF] px-5 py-2.5 text-xs font-mono font-bold text-[#030712] hover:bg-[#5CE1E6] transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)]"
              >
                <span>DISCUSS SIMILAR PROJECT</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export { ProjectModal };
