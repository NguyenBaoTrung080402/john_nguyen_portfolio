"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Copy, Check } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/utils/constants/portfolio";
import { ThreeCanvas } from "@/components/portfolio/ThreeCanvas";

const HeroSection: IHeroSectionComponent<IHeroSectionProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<IHeroSectionState>({
    isLoaded: true,
    copiedEmail: false,
  });

  const { copiedEmail } = state;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
    setState((prev) => ({ ...prev, copiedEmail: true }));
    setTimeout(() => {
      setState((prev) => ({ ...prev, copiedEmail: false }));
    }, 2500);
  };

  return (
    <section
      id="hero"
      className={`relative min-h-screen w-full pt-28 pb-16 px-6 lg:px-12 flex items-center justify-center overflow-hidden bg-transparent ${className ?? ""}`}
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-white/5 blur-[140px]" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Column: Hero Copy & Actions */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start space-y-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A0A0A]/90 px-4 py-1.5 font-mono text-xs text-white backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <span>{DEVELOPER_PROFILE.status}</span>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <span className="font-mono text-xs sm:text-sm text-white/50 tracking-widest uppercase block">
              FULL-STACK ENGINEER & PRODUCT ARCHITECT
            </span>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-none">
              {DEVELOPER_PROFILE.name}
            </h1>
            <h2 className="text-xl sm:text-3xl font-semibold text-neutral-400">
              {DEVELOPER_PROFILE.title}
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl leading-relaxed font-sans">
            {DEVELOPER_PROFILE.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            <a
              href="#projects"
              className="flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 font-bold text-[#050505] transition-all hover:bg-neutral-200 active:scale-95 shadow-lg"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-white hover:border-white/30 hover:bg-white/10 transition-all active:scale-95 cursor-pointer backdrop-blur-md"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-white" />
                  <span className="text-white">EMAIL COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-white/60" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>
          </div>

          {/* Stats Ticker */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-8 border-t border-white/10 font-mono">
            {DEVELOPER_PROFILE.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  {stat.value}
                </span>
                <span className="text-[11px] text-neutral-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: 3D Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <ThreeCanvas className="w-full h-full" />
        </motion.div>
      </div>
    </section>
  );
};

export { HeroSection };
