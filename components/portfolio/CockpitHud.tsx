"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Terminal, Activity, Wifi, ChevronUp, ChevronDown } from "lucide-react";

const CockpitHud: ICockpitHudComponent<ICockpitHudProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<ICockpitHudState>({
    isExpanded: false,
    ping: 24,
    systemLoad: 18,
    activeSection: "HERO",
    isSoundEnabled: false,
  });

  const { isExpanded, ping, systemLoad } = state;

  const toggleExpanded = () => {
    setState((prev) => ({ ...prev, isExpanded: !prev.isExpanded }));
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 font-mono text-xs ${className ?? ""}`}>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-80 rounded-xl border border-[#00F0FF]/30 bg-[#0D121F]/90 p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-[#00F0FF]">
                <Cpu className="h-4 w-4" />
                <span>DEV COCKPIT V3.6</span>
              </div>
              <span className="rounded bg-[#10B981]/20 px-2 py-0.5 text-[9px] font-semibold text-[#10B981]">
                ONLINE
              </span>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2 text-[10px]">
              <div className="flex flex-col gap-1 rounded-lg border border-white/5 bg-white/5 p-2">
                <span className="flex items-center gap-1 text-white/40">
                  <Wifi className="h-3 w-3 text-[#00F0FF]" /> LATENCY
                </span>
                <span className="text-xs font-bold text-white">{ping} ms</span>
              </div>

              <div className="flex flex-col gap-1 rounded-lg border border-white/5 bg-white/5 p-2">
                <span className="flex items-center gap-1 text-white/40">
                  <Activity className="h-3 w-3 text-[#8B5CF6]" /> SYS LOAD
                </span>
                <span className="text-xs font-bold text-white">{systemLoad}%</span>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-white/10 pt-3 text-[10px] text-white/70">
              <div className="flex justify-between">
                <span className="text-white/40">ARCHITECT:</span>
                <span className="font-semibold text-[#00F0FF]">NGUYỄN BẢO TRUNG</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">STACK:</span>
                <span className="text-white">FULL-STACK & AI</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">LOCATION:</span>
                <span className="text-white">HANOI (UTC+7)</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[10px]">
              <a
                href="#contact"
                className="flex items-center gap-1 text-[#00F0FF] hover:underline"
              >
                <Terminal className="h-3 w-3" /> LAUNCH CLI TERMINAL
              </a>
              <span className="text-white/30">v1.0.0</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggleExpanded}
        className="group flex items-center gap-3 rounded-full border border-[#00F0FF]/40 bg-[#0D121F]/90 px-4 py-2.5 text-white shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-[#00F0FF] hover:bg-[#121A2D] hover:shadow-[0_0_20px_rgba(0,240,255,0.25)]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00F0FF]" />
        </span>

        <span className="hidden text-xs font-semibold tracking-wider text-white/90 group-hover:text-[#00F0FF] sm:inline">
          SYS: ONLINE
        </span>

        <span className="text-[10px] text-white/40">[{ping}ms]</span>

        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-[#00F0FF]" />
        ) : (
          <ChevronUp className="h-4 w-4 text-white/60 group-hover:text-[#00F0FF]" />
        )}
      </button>
    </div>
  );
};

export { CockpitHud };
