"use client";

import { motion } from "framer-motion";
import { Cpu, Code2, Brain, ShieldCheck, Sparkles } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/utils/constants/portfolio";

const AboutSection: IAboutSectionComponent<IAboutSectionProps> = (props) => {
  const { className } = props;

  return (
    <section
      id="about"
      className={`section-divider relative overflow-hidden border-t border-white/5 px-6 py-24 lg:px-12 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(0,240,255,0.08),transparent_22%),radial-gradient(circle_at_82%_28%,rgba(139,92,246,0.14),transparent_24%),linear-gradient(180deg,rgba(8,12,20,0.96)_0%,rgba(3,7,18,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-30" />

      <div className="relative mx-auto max-w-7xl space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 font-mono">
          <div className="flex items-center gap-2 text-xs text-[#00F0FF] uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            <span>01 // PROFILE & PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            ENGINEERING BEYOND CODE.
          </h2>
          <p className="text-sm sm:text-base text-white/60 max-w-2xl font-sans">
            A concise overview of my professional background, engineering capabilities, and product-focused delivery mindset.
          </p>
        </div>

        {/* Profile Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl glass-panel p-8 sm:p-10 flex flex-col justify-between space-y-8 relative overflow-hidden"
          >
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#00F0FF] uppercase tracking-wider block">
                FULL-STACK & AI SPECIALIST
              </span>
              <h3 className="text-2xl font-bold text-white leading-snug">
                Building scalable web systems with precision, speed, and modern intelligence.
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed font-sans">
                {DEVELOPER_PROFILE.bio}
              </p>
            </div>

            {/* Core Capability Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 font-mono text-xs">
              <div className="flex items-center gap-2 text-white/80">
                <Code2 className="h-4 w-4 text-[#00F0FF]" />
                <span>Frontend UI</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Cpu className="h-4 w-4 text-[#8B5CF6]" />
                <span>Backend API</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Brain className="h-4 w-4 text-[#10B981]" />
                <span>AI / LLM RAG</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
                <span>QA & Testing</span>
              </div>
            </div>
          </motion.div>

          {/* Core Strengths Breakdown */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {DEVELOPER_PROFILE.strengths.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="rounded-xl glass-panel-interactive p-6 flex flex-col gap-2"
              >
                <span className="text-xs font-mono text-[#00F0FF] font-bold">
                  [0{idx + 1}]
                </span>
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs text-white/60 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { AboutSection };
