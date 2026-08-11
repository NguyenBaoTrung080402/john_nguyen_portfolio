"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Layers, Users, Calendar, Award, CheckCircle2, Cpu, Box } from "lucide-react";

const ProjectModal: IProjectModalComponent<IProjectModalProps> = (props) => {
  const { project, onClose } = props;

  const [state, setState] = useState<IProjectModalState>({
    activeTab: "overview",
    rotateX: 0,
    rotateY: 0,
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
    setState((prev) => ({ ...prev, activeTab: tab }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/90 backdrop-blur-xl overflow-hidden">
        {/* Ambient Grid */}
        <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-15" />

        {/* Clean Monochrome Glass Modal Viewport */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#0A0A0A] text-white shadow-2xl backdrop-blur-2xl my-auto"
        >
          {/* Top Edge Highlight */}
          <div className="h-1 w-full bg-white" />

          {/* Modal Header */}
          <div className="relative p-6 sm:p-8 pt-8 border-b border-white/10 bg-[#050505]">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Case Study"
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white hover:text-[#050505] transition-all cursor-pointer z-30"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 text-xs font-mono text-neutral-400 mb-2 uppercase tracking-widest">
              <span className="rounded-lg bg-white/10 px-3 py-1 border border-white/20 font-bold text-white">
                {project.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-neutral-400">
                <Calendar className="h-3.5 w-3.5 text-white" /> {project.period}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-2 leading-tight">
              {project.name}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl font-sans">{project.subtitle}</p>

            {/* Quick Meta Info */}
            <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-mono text-neutral-400">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-white" />
                <span>TEAM: <strong className="text-white">{project.teamSize}</strong></span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-white" />
                <span>ROLE: <strong className="text-white">{project.role}</strong></span>
              </div>
            </div>
          </div>

          {/* Modal Navigation Tabs */}
          <div className="flex border-b border-white/10 bg-[#0A0A0A] px-6 sm:px-8 text-xs font-mono">
            <button
              type="button"
              onClick={() => handleTabChange("overview")}
              className={`py-3.5 px-5 font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === "overview"
                  ? "border-white text-white bg-white/5"
                  : "border-transparent text-neutral-500 hover:text-white"
              }`}
            >
              OVERVIEW
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("architecture")}
              className={`py-3.5 px-5 font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === "architecture"
                  ? "border-white text-white bg-white/5"
                  : "border-transparent text-neutral-500 hover:text-white"
              }`}
            >
              ARCHITECTURE & STACK
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("highlights")}
              className={`py-3.5 px-5 font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === "highlights"
                  ? "border-white text-white bg-white/5"
                  : "border-transparent text-neutral-500 hover:text-white"
              }`}
            >
              HIGHLIGHTS & METRICS
            </button>
          </div>

          {/* Modal Scrollable Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 bg-[#0A0A0A]">
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 font-bold">
                    EXECUTIVE PRODUCT SUMMARY
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>

                {project.metrics && (
                  <div className="rounded-2xl border border-white/20 bg-white/5 p-5 flex items-center gap-4">
                    <Award className="h-7 w-7 text-white shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block font-bold">
                        KEY IMPACT & PERFORMANCE METRIC
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-white">{project.metrics}</span>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "architecture" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 font-bold flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-white" /> SYSTEM ARCHITECTURE & DATA FLOW
                  </h3>
                  <div className="rounded-2xl border border-white/10 bg-[#050505] p-5 font-mono text-xs text-neutral-200 leading-relaxed">
                    {project.architecture}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-3">
                    TECHNOLOGY STACK INTEGRATION
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-white font-semibold"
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-3 font-bold">
                  ENGINEERING HIGHLIGHTS & DELIVERABLES
                </h3>
                <div className="space-y-3">
                  {project.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-neutral-200"
                    >
                      <CheckCircle2 className="h-5 w-5 text-white shrink-0 mt-0.5" />
                      <span className="font-sans leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-6 border-t border-white/10 bg-[#050505] flex items-center justify-between font-mono">
            <span className="text-xs text-neutral-400 hidden sm:flex items-center gap-2">
              <Box className="h-4 w-4 text-white" /> CASE STUDY VIEWPORT // NGUYỄN BẢO TRUNG
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 px-5 py-2.5 text-xs font-mono font-semibold text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                CLOSE
              </button>
              
              <a
                href="#contact"
                onClick={onClose}
                className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-mono font-bold text-[#050505] hover:bg-neutral-200 transition-all shadow-lg active:scale-95"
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
