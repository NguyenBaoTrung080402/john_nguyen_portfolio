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
      className={`relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pt-28 pb-16 lg:px-12 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_30%,rgba(0,240,255,0.12),transparent_24%),radial-gradient(circle_at_82%_24%,rgba(139,92,246,0.16),transparent_26%),linear-gradient(180deg,rgba(3,7,18,0.22)_0%,rgba(3,7,18,0.74)_100%)]" />
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-60" />
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[#00F0FF]/10 blur-[120px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#8B5CF6]/10 blur-[120px] animate-pulse-glow" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Hero Copy & Actions */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start space-y-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/30 bg-[#0D121F]/80 px-4 py-1.5 font-mono text-xs text-[#00F0FF] backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
            </span>
            <span>{DEVELOPER_PROFILE.status}</span>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <span className="font-mono text-xs sm:text-sm text-[#00F0FF] tracking-widest uppercase block">
              HELLO, WORLD // I AM
            </span>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-tight">
              {DEVELOPER_PROFILE.name}
            </h1>
            <h2 className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-[#00F0FF] via-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
              {DEVELOPER_PROFILE.title}
            </h2>
          </div>

          {/* Professional Subtitle */}
          <p className="text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed font-sans">
            {DEVELOPER_PROFILE.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            <a
              href="#projects"
              className="flex items-center gap-2.5 rounded-xl bg-[#00F0FF] px-6 py-3.5 font-bold text-[#030712] transition-all hover:bg-[#5CE1E6] hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] active:scale-95"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-white hover:border-[#00F0FF]/40 hover:bg-white/10 transition-all active:scale-95"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#10B981]" />
                  <span className="text-[#10B981]">EMAIL COPIED</span>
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
                <span className="text-[11px] text-white/50 uppercase tracking-wider">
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
