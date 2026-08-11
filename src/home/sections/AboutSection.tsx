"use client";

import { motion } from "framer-motion";
import { Cpu, Code2, Brain, ShieldCheck, Sparkles } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/utils/constants/portfolio";
import { ThreeCanvas } from "@/components/portfolio/ThreeCanvas";

const AboutSection: IAboutSectionComponent<IAboutSectionProps> = (props) => {
  const { className } = props;

  return (
    <section
      id="about"
      className={`relative py-24 px-6 lg:px-12 bg-transparent border-t border-white/10 ${className ?? ""}`}
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 font-mono">
          <div className="flex items-center gap-2 text-xs text-neutral-400 uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            <span>01 // PROFILE & PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            ENGINEERING BEYOND CODE.
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl font-sans">
            A concise overview of my professional background, engineering capabilities, and product-focused delivery mindset.
          </p>
        </div>

        {/* Profile Content Grid with 3D Holographic Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl glass-panel p-8 sm:p-10 flex flex-col justify-between space-y-8 relative overflow-hidden"
          >
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                FULL-STACK & AI SPECIALIST
              </span>
              <h3 className="text-2xl font-bold text-white leading-snug">
                Building scalable web systems with precision, speed, and modern intelligence.
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
                {DEVELOPER_PROFILE.bio}
              </p>
            </div>

            {/* Core Capability Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 font-mono text-xs">
              <div className="flex items-center gap-2 text-white">
                <Code2 className="h-4 w-4 text-white" />
                <span>Frontend UI</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Cpu className="h-4 w-4 text-white" />
                <span>Backend API</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Brain className="h-4 w-4 text-white" />
                <span>AI / LLM RAG</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <ShieldCheck className="h-4 w-4 text-white" />
                <span>QA & Testing</span>
              </div>
            </div>
          </motion.div>

          {/* 3D Holographic Developer Geo-Sphere Canvas */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <ThreeCanvas mode="globe" />
          </div>
        </div>

        {/* Core Strengths Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEVELOPER_PROFILE.strengths.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-xl glass-panel-interactive p-6 flex flex-col gap-2"
            >
              <span className="text-xs font-mono text-neutral-400 font-bold">
                [0{idx + 1}]
              </span>
              <h4 className="text-base font-bold text-white">{item.title}</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { AboutSection };
