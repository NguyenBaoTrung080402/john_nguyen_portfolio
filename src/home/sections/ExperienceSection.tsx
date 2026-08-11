"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_DATA } from "@/utils/constants/portfolio";
import { ThreeCanvas } from "@/components/portfolio/ThreeCanvas";

const ExperienceSection: IExperienceSectionComponent<IExperienceSectionProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<IExperienceSectionState>({
    activeExpId: EXPERIENCE_DATA[0].id,
  });

  const { activeExpId } = state;

  const handleSelectExp = (id: string) => {
    setState({ activeExpId: id });
  };

  return (
    <section
      id="experience"
      className={`relative py-24 px-6 lg:px-12 bg-transparent border-t border-white/10 ${className ?? ""}`}
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header with 3D Gravity Orbit Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3 font-mono">
            <div className="flex items-center gap-2 text-xs text-neutral-400 uppercase tracking-widest">
              <Briefcase className="h-4 w-4" />
              <span>03 // CAREER ORBIT</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              WORK EXPERIENCE.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl font-sans">
              A breakdown of my professional full-stack developer roles, enterprise projects, and technical impact.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <ThreeCanvas mode="orbit" />
          </div>
        </div>

        {/* Orbit Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Timeline Company Selectors */}
          <div className="lg:col-span-4 flex flex-col gap-3 font-mono">
            {EXPERIENCE_DATA.map((exp) => {
              const isActive = activeExpId === exp.id;

              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelectExp(exp.id)}
                  className={`rounded-xl p-5 text-left transition-all border flex flex-col gap-1 relative overflow-hidden group cursor-pointer ${
                    isActive
                      ? "bg-[#0A0A0A] border-white shadow-lg"
                      : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  {/* Left accent indicator strip */}
                  <div
                    className={`absolute top-0 left-0 bottom-0 w-1 transition-all ${
                      isActive ? "bg-white" : "bg-transparent group-hover:bg-white/20"
                    }`}
                  />

                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest">
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-white transition-colors">
                    {exp.company}
                  </h3>
                  <span className="text-xs text-neutral-400 font-semibold">{exp.role}</span>
                </button>
              );
            })}
          </div>

          {/* Active Experience Detailed Card */}
          <div className="lg:col-span-8">
            {EXPERIENCE_DATA.filter((exp) => exp.id === activeExpId).map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl glass-panel p-8 sm:p-10 space-y-6 relative border border-white/20"
              >
                {/* Header Meta */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-6 gap-4 font-mono">
                  <div className="space-y-1">
                    <span className="text-xs text-neutral-400 uppercase tracking-widest font-bold">
                      {exp.type}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white">{exp.company}</h3>
                    <span className="text-sm font-semibold text-neutral-300 block">{exp.role}</span>
                  </div>

                  <div className="flex flex-col gap-1 text-xs text-neutral-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-white" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
                  {exp.summary}
                </p>

                {/* Key Responsibilities Highlights */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                    KEY RESPONSIBILITIES & ACCOMPLISHMENTS
                  </h4>
                  <div className="space-y-2.5">
                    {exp.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-neutral-200">
                        <CheckCircle2 className="h-4 w-4 text-white shrink-0 mt-1" />
                        <span className="font-sans leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div className="pt-4 border-t border-white/10 space-y-2 font-mono">
                  <h4 className="text-[10px] text-neutral-400 uppercase tracking-widest">
                    TECHNOLOGY STACK USED
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { ExperienceSection };
