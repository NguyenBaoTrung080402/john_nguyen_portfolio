"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Search } from "lucide-react";
import { SKILL_CATEGORIES, SKILLS_DATA } from "@/utils/constants/portfolio";
import { TiltCard } from "@/components/portfolio/TiltCard";

const SkillsSection: ISkillsSectionComponent<ISkillsSectionProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<ISkillsSectionState>({
    selectedCategory: "All",
    searchQuery: "",
    hoveredSkill: null,
  });

  const { selectedCategory, searchQuery } = state;

  const handleCategorySelect = (category: string) => {
    setState((prev) => ({ ...prev, selectedCategory: category }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setState((prev) => ({ ...prev, searchQuery: query }));
  };

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory =
      selectedCategory === "All" || skill.category === selectedCategory;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="skills"
      className={`relative py-24 px-6 lg:px-12 bg-[#030712] border-t border-white/5 ${className ?? ""}`}
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 font-mono">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#00F0FF] uppercase tracking-widest">
              <Cpu className="h-4 w-4" />
              <span>02 // TECH MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              SKILLS & ARCHITECTURE.
            </h2>
            <p className="text-sm text-white/60 max-w-xl font-sans">
              Comprehensive technical stack spanning modern frontend frameworks, scalable backends, vector databases, and AI workflows.
            </p>
          </div>

          {/* Interactive Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search tech stack..."
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-xs font-mono text-white placeholder-white/40 outline-none focus:border-[#00F0FF] transition-all"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 font-mono text-xs border-b border-white/10 pb-4">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategorySelect(category)}
                className={`rounded-lg px-4 py-2 transition-all font-semibold ${
                  isActive
                    ? "bg-[#00F0FF] text-[#030712] shadow-[0_0_15px_rgba(0,240,255,0.3)] font-bold"
                    : "border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Glowing Tech Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <TiltCard
                  accentColor={skill.accent}
                  className="rounded-xl glass-panel-interactive p-5 flex flex-col justify-between space-y-4 relative group h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                      {skill.category}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: skill.accent }}
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Level Meter Bar */}
                  <div className="space-y-1 font-mono">
                    <div className="flex justify-between text-[10px] text-white/50">
                      <span>PROFICIENCY</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.accent }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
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

export { SkillsSection };
