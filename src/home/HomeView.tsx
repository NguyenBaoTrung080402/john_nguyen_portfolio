"use client";

import { useState } from "react";
import { HeroSection } from "@/src/home/sections/HeroSection";
import { AboutSection } from "@/src/home/sections/AboutSection";
import { SkillsSection } from "@/src/home/sections/SkillsSection";
import { ExperienceSection } from "@/src/home/sections/ExperienceSection";
import { ProjectsSection } from "@/src/home/sections/ProjectsSection";
import { ContactSection } from "@/src/home/sections/ContactSection";
import { ProjectModal } from "@/components/portfolio/ProjectModal";
import { CockpitHud } from "@/components/portfolio/CockpitHud";
import { CursorSpotlight } from "@/components/portfolio/CursorSpotlight";

const HomeView: IHomeViewComponent<IHomeViewProps> = (props) => {
  void props;

  const [state, setState] = useState<IHomeViewState>({
    selectedProject: null,
    activeSection: "hero",
  });

  const { selectedProject } = state;

  const handleSelectProject = (project: IProjectItem) => {
    setState((prev) => ({ ...prev, selectedProject: project }));
  };

  const handleCloseModal = () => {
    setState((prev) => ({ ...prev, selectedProject: null }));
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[var(--color-obsidian)] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(139,92,246,0.14),transparent_24%),radial-gradient(circle_at_50%_75%,rgba(0,240,255,0.1),transparent_34%)]" />
        <div className="absolute inset-0 cyber-grid-bg opacity-70" />
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(3,7,18,0)_0%,rgba(3,7,18,0.72)_100%)]" />
      </div>
      <CursorSpotlight />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection onSelectProject={handleSelectProject} />
      <ContactSection />
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      <CockpitHud />
    </div>
  );
};

export { HomeView };
