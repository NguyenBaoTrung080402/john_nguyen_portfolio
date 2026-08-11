"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_DATA } from "@/utils/constants/portfolio";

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
      className={`section-divider relative overflow-hidden border-t border-white/5 px-6 py-24 lg:px-12 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_22%,rgba(0,240,255,0.07),transparent_20%),radial-gradient(circle_at_84%_18%,rgba(139,92,246,0.12),transparent_22%),linear-gradient(180deg,rgba(5,9,20,0.94)_0%,rgba(3,7,18,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-25" />

      <div className="relative mx-auto max-w-7xl space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 font-mono">
          <div className="flex items-center gap-2 text-xs text-[#00F0FF] uppercase tracking-widest">
            <Briefcase className="h-4 w-4" />
            <span>03 // CAREER ORBIT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            WORK EXPERIENCE.
          </h2>
          <p className="text-sm sm:text-base text-white/60 max-w-xl font-sans">
            A breakdown of my professional full-stack developer roles, enterprise projects, and technical impact.
          </p>
        </div>

        {/* Orbit Timeline Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <div className="relative space-y-3 font-mono before:absolute before:bottom-3 before:left-5 before:top-3 before:w-px before:bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(0,240,255,0.3),rgba(255,255,255,0.04))]">
              {EXPERIENCE_DATA.map((exp, index) => {
                const isActive = activeExpId === exp.id;

                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => handleSelectExp(exp.id)}
                    className={`group relative w-full overflow-hidden rounded-2xl border p-5 pl-11 text-left transition-all ${
                      isActive
                        ? "border-[#00F0FF]/45 bg-[rgba(10,16,28,0.88)] shadow-[0_22px_60px_-36px_rgba(0,240,255,0.55)]"
                        : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8"
                    }`}
                  >
                    <span
                      className={`absolute left-4.5 top-6 z-10 h-3 w-3 rounded-full border transition-all ${
                        isActive
                          ? "border-[#00F0FF] bg-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.65)]"
                          : "border-white/25 bg-[#030712] group-hover:border-white/40"
                      }`}
                    />
                    <span className="absolute left-0 top-0 h-full w-1 bg-transparent transition-all group-hover:bg-white/10" />

                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.24em] text-white/35">
                          Step 0{EXPERIENCE_DATA.length - index}
                        </span>
                        <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#00F0FF]">
                          {exp.company}
                        </h3>
                        <span className="text-xs font-semibold text-[#00F0FF]">{exp.role}</span>
                      </div>
                      <span className="text-[10px] text-white/35">{exp.period}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            {EXPERIENCE_DATA.filter((exp) => exp.id === activeExpId).map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="relative space-y-6 overflow-hidden rounded-4xl border border-[#00F0FF]/20 glass-panel p-8 sm:p-10"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,240,255,0.08),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.08),transparent_24%)]" />

                <div className="relative flex flex-col gap-6 border-b border-white/10 pb-6 font-mono sm:flex-row sm:items-end sm:justify-between">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-white/35">
                      <span className="rounded-full border border-[#00F0FF]/20 bg-[#00F0FF]/10 px-3 py-1 text-[#00F0FF]">
                        {exp.type}
                      </span>
                      <span>{exp.period}</span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-3xl font-extrabold text-white">{exp.company}</h3>
                      <p className="text-sm font-semibold text-white/78">{exp.role}</p>
                    </div>
                  </div>

                  <div className="grid gap-2 text-xs text-white/60 sm:text-right">
                    <div className="flex items-center gap-1.5 sm:justify-end">
                      <Calendar className="h-3.5 w-3.5 text-[#00F0FF]" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="relative grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
                  <div className="space-y-6">
                    <p className="text-sm leading-relaxed text-white/80 sm:text-base font-sans">
                      {exp.summary}
                    </p>

                    <div className="space-y-3">
                      <h4 className="text-xs uppercase tracking-[0.22em] text-white/35 font-mono">
                        Key responsibilities & accomplishments
                      </h4>
                      <div className="space-y-2.5">
                        {exp.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-3 text-sm text-white/90">
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#10B981]" />
                            <span className="font-sans leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <h4 className="text-[10px] uppercase tracking-[0.24em] text-white/35 font-mono">
                        Journey signal
                      </h4>
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between text-xs text-white/55">
                          <span>Product maturity</span>
                          <span className="text-[#00F0FF]">High</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/8">
                          <div className="h-2 w-[84%] rounded-full bg-[linear-gradient(90deg,#00F0FF,#8B5CF6)]" />
                        </div>
                        <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                          <div className="rounded-2xl border border-white/10 bg-[#030712]/60 p-3 text-white/65">
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-white/30">Focus</span>
                            <span className="mt-1 block text-sm text-white/88">Delivery</span>
                          </div>
                          <div className="rounded-2xl border border-white/10 bg-[#030712]/60 p-3 text-white/65">
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-white/30">Mode</span>
                            <span className="mt-1 block text-sm text-white/88">Full-Stack</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 font-mono">
                      <h4 className="text-[10px] uppercase tracking-[0.24em] text-white/35">
                        Technology stack used
                      </h4>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#00F0FF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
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
