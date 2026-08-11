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
import { CosmicSpaceScene } from "@/components/portfolio/CosmicSpaceScene";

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
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#050505] text-white">
      {/* 3D Deep Space Cosmos & Galaxy Scene */}
      <CosmicSpaceScene />

      {/* Cyber Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-15" />

      {/* Global Mouse Spotlight Beam */}
      <CursorSpotlight />

      {/* Main Sections */}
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
