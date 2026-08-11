"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, X, Flame, Mountain, Wind, Droplets, Compass, Sparkles, CheckCircle2 } from "lucide-react";
import { ThreeCanvas } from "@/components/portfolio/ThreeCanvas";

const ZODIAC_HOUSES: IZodiacHouseData[] = [
  {
    id: "aries",
    zodiacName: "Aries",
    vietnameseName: "Bạch Dương",
    symbol: "♈",
    mascot: "Golden Ram (Bạch Dương - Cừu Vàng)",
    element: "Fire",
    skills: [
      { name: "React.js", level: 95, desc: "Modern Virtual DOM, custom hooks & SSR rendering" },
      { name: "Next.js", level: 92, desc: "App Router, Server Actions, Edge Middleware" },
      { name: "TypeScript", level: 94, desc: "Strict type safety, generics & design patterns" },
    ],
    description: "Pioneer of Core Frontend Architecture & High-Performance Web Applications.",
  },
  {
    id: "taurus",
    zodiacName: "Taurus",
    vietnameseName: "Kim Ngưu",
    symbol: "♉",
    mascot: "Celestial Bull (Kim Ngưu - Trâu Vàng)",
    element: "Earth",
    skills: [
      { name: "Node.js", level: 92, desc: "Event-driven asynchronous I/O & microservices" },
      { name: "Express.js", level: 90, desc: "RESTful endpoints & custom middleware" },
      { name: "NestJS", level: 90, desc: "Enterprise modular MVC & dependency injection" },
    ],
    description: "Rock-solid Backend Core Engine & Scalable Server Services.",
  },
  {
    id: "gemini",
    zodiacName: "Gemini",
    vietnameseName: "Song Tử",
    symbol: "♊",
    mascot: "Starlight Twins (Song Tử - Song Sinh)",
    element: "Air",
    skills: [
      { name: "Tailwind CSS", level: 96, desc: "Utility-first design tokens & responsive UI" },
      { name: "Vue.js", level: 85, desc: "Options/Composition API & Vuex reactive state" },
      { name: "Design Systems", level: 90, desc: "Glassmorphism, animations & dark modes" },
    ],
    description: "Flexible Front-End Styling, Motion Design & UI System Componentry.",
  },
  {
    id: "cancer",
    zodiacName: "Cancer",
    vietnameseName: "Cự Giải",
    symbol: "♋",
    mascot: "Cosmic Crab (Cự Giải - Con Cua)",
    element: "Water",
    skills: [
      { name: "PostgreSQL", level: 90, desc: "Complex joins, CTEs, indexing & JSONB query" },
      { name: "MySQL", level: 88, desc: "Relational schemas, transactions & replication" },
    ],
    description: "Relational Database Storage, ACID Transactions & Data Integrity.",
  },
  {
    id: "leo",
    zodiacName: "Leo",
    vietnameseName: "Sư Tử",
    symbol: "♌",
    mascot: "Solar Lion (Sư Tử - Vua Sư Tử)",
    element: "Fire",
    skills: [
      { name: "Java Spring Boot", level: 85, desc: "Spring Security, JPA/Hibernate & Maven" },
      { name: "Microservices", level: 86, desc: "Distributed gRPC, Kafka & API Gateways" },
    ],
    description: "Enterprise Heavy-Duty Backends & Concurrency Microservice Architecture.",
  },
  {
    id: "virgo",
    zodiacName: "Virgo",
    vietnameseName: "Xử Nữ",
    symbol: "♍",
    mascot: "Astral Virgin (Xử Nữ - Trinh Nữ)",
    element: "Earth",
    skills: [
      { name: "Jest & Cypress", level: 88, desc: "Unit testing, integration & E2E browser flows" },
      { name: "Docker & CI/CD", level: 85, desc: "Containerization, GitHub Actions & pipelines" },
    ],
    description: "Meticulous Quality Assurance, Automated Testing & DevOps Pipelines.",
  },
  {
    id: "libra",
    zodiacName: "Libra",
    vietnameseName: "Thiên Bình",
    symbol: "♎",
    mascot: "Harmonic Scales (Thiên Bình - Cán Cân)",
    element: "Air",
    skills: [
      { name: "React Native", level: 82, desc: "Cross-platform mobile apps for iOS & Android" },
      { name: "Kotlin", level: 78, desc: "Native Android development & Gradle builds" },
    ],
    description: "Balanced Cross-Platform Mobile Applications & Native Bridges.",
  },
  {
    id: "scorpio",
    zodiacName: "Scorpio",
    vietnameseName: "Bọ Cạp",
    symbol: "♏",
    mascot: "Styx Scorpion (Bọ Cạp - Hổ Cáp)",
    element: "Water",
    skills: [
      { name: "MongoDB", level: 86, desc: "NoSQL document collections & aggregation" },
      { name: "Redis", level: 85, desc: "In-memory caching, pub/sub & rate limiting" },
      { name: "Neo4j", level: 80, desc: "Cypher graph queries & entity relations" },
    ],
    description: "High-Speed NoSQL Document Stores, Graph Databases & Caching.",
  },
  {
    id: "sagittarius",
    zodiacName: "Sagittarius",
    vietnameseName: "Nhân Mã",
    symbol: "♐",
    mascot: "Stellar Archer (Nhân Mã - Xạ Thủ)",
    element: "Fire",
    skills: [
      { name: "LangChain & RAG", level: 88, desc: "Contextual retrieval augmentation pipelines" },
      { name: "Vector DB (Qdrant)", level: 86, desc: "Similarity search & dense vector embeddings" },
    ],
    description: "Intelligent AI Search, Vector Embeddings & LangChain Workflows.",
  },
  {
    id: "capricorn",
    zodiacName: "Capricorn",
    vietnameseName: "Ma Kết",
    symbol: "♑",
    mascot: "Sea Goat (Ma Kết - Nam Dương)",
    element: "Earth",
    skills: [
      { name: "LLM Fine-Tuning", level: 85, desc: "Open-source LLM customization & LoRA" },
      { name: "Prompt Engineering", level: 90, desc: "System prompts, structured JSON & guardrails" },
    ],
    description: "Strategic LLM Fine-Tuning, System Prompts & Enterprise AI Architecture.",
  },
  {
    id: "aquarius",
    zodiacName: "Aquarius",
    vietnameseName: "Bảo Bình",
    symbol: "♒",
    mascot: "Water Bearer (Bảo Bình - Bình Nước)",
    element: "Air",
    skills: [
      { name: "AWS & GCP Cloud", level: 84, desc: "S3, EC2, Cloud Run & IAM permissions" },
      { name: "Serverless Edge", level: 88, desc: "Vercel, Cloudflare Workers & Lambda" },
    ],
    description: "Forward-Thinking Cloud Deployment, Edge Computing & Infrastructure.",
  },
  {
    id: "pisces",
    zodiacName: "Pisces",
    vietnameseName: "Song Ngư",
    symbol: "♓",
    mascot: "Nebula Fish (Song Ngư - Đôi Cá)",
    element: "Water",
    skills: [
      { name: "System Design", level: 90, desc: "Clean architecture, patterns & domain modeling" },
      { name: "Full-Stack Vision", level: 94, desc: "Product architecture & end-to-end delivery" },
    ],
    description: "Harmonious Product Architecture, Software Engineering & System Vision.",
  },
];

const elementIcons: Record<string, React.ReactNode> = {
  Fire: <Flame className="h-3.5 w-3.5 text-red-400" />,
  Earth: <Mountain className="h-3.5 w-3.5 text-emerald-400" />,
  Air: <Wind className="h-3.5 w-3.5 text-sky-400" />,
  Water: <Droplets className="h-3.5 w-3.5 text-indigo-400" />,
};

const SkillsSection: ISkillsSectionComponent<ISkillsSectionProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<ISkillsSectionState>({
    selectedCategory: "all",
    searchQuery: "",
    hoveredSkill: null,
    activeZodiacId: "aries",
    selectedZodiacModal: null,
  });

  const { activeZodiacId, selectedZodiacModal } = state;

  const activeZodiacObj =
    ZODIAC_HOUSES.find((h) => h.id === activeZodiacId) || ZODIAC_HOUSES[0];

  const handleSelectZodiacRibbon = (house: IZodiacHouseData) => {
    setState((prev) => ({
      ...prev,
      activeZodiacId: house.id,
      selectedZodiacModal: house,
    }));
  };

  return (
    <section
      id="skills"
      className={`relative py-24 px-6 lg:px-12 bg-transparent border-t border-white/10 overflow-hidden ${className ?? ""}`}
    >
      {/* Ambient Cyber Grid */}
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-15" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-4 font-mono">
          <div className="flex items-center gap-2 text-xs text-neutral-400 uppercase tracking-widest">
            <Compass className="h-4 w-4 text-white animate-spin-slow" />
            <span>02 // ZODIAC ASTEROID PLANET FIELD & CONSTELLATION MODAL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            ZODIAC ASTEROID FIELD.
          </h2>
          <p className="text-sm text-neutral-400 max-w-2xl font-sans leading-relaxed">
            Select any Zodiac House below to directly open the Starlight Mascot Drawing &amp; Full-Stack Skill Spec Modal overlay.
          </p>
        </div>

        {/* 12 Zodiac Houses Quick Selector Ribbon */}
        <div className="flex flex-wrap gap-2.5 font-mono text-xs border-b border-white/10 pb-4">
          {ZODIAC_HOUSES.map((house) => {
            const isActive = activeZodiacId === house.id;

            return (
              <button
                key={house.id}
                type="button"
                onClick={() => handleSelectZodiacRibbon(house)}
                className={`flex items-center gap-2.5 rounded-xl px-4 py-3 transition-all font-extrabold cursor-pointer ${
                  isActive
                    ? "bg-white text-[#050505] shadow-xl scale-105 border border-white"
                    : "border border-white/20 bg-white/5 text-neutral-300 hover:text-white hover:border-white/50 hover:bg-white/10 hover:scale-102"
                }`}
              >
                <span className="text-lg">{house.symbol}</span>
                <span className="uppercase text-xs">{house.vietnameseName}</span>
              </button>
            );
          })}
        </div>

        {/* Full-Width Interactive Asteroid Planets Orbit Canvas Main Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#09090B]/80 border border-white/20 p-6 sm:p-10 backdrop-blur-2xl relative overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.9)]">
          {/* Canvas Top Specular Beam */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent animate-pulse" />

          {/* Left 7 Columns: Direct WebGL Orbiting Asteroid Planets Canvas Stage */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <ThreeCanvas mode="zodiac" activeZodiac={activeZodiacId} />

            {/* Floating Camera Target Badge */}
            <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/30 bg-[#0A0A0A]/90 px-4 py-1.5 text-xs font-mono text-white backdrop-blur-md z-10 shadow-lg">
              <Target className="h-4 w-4 animate-spin text-white" />
              <span>ASTEROID FIELD // LOCKED: {activeZodiacObj.vietnameseName.toUpperCase()}</span>
            </div>
          </div>

          {/* Right 5 Columns: 100% Sharp Holographic Zodiac Skill Specs Panel */}
          <div className="lg:col-span-5 space-y-6 font-mono">
            {/* Zodiac Header & Symbol */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#050505] shadow-xl text-3xl font-extrabold">
                  {activeZodiacObj.symbol}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-400 uppercase font-bold tracking-wider">
                      CUNG {activeZodiacObj.vietnameseName.toUpperCase()}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-white bg-white/10 px-2 py-0.5 rounded-full border border-white/20">
                      {elementIcons[activeZodiacObj.element]}
                      <span>{activeZodiacObj.element}</span>
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight pt-0.5">
                    {activeZodiacObj.zodiacName} ({activeZodiacObj.vietnameseName})
                  </h3>
                </div>
              </div>
            </div>

            {/* Mascot Starlight Drawing Name */}
            <div className="rounded-2xl border border-white/20 bg-[#121215] p-4 space-y-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">
                CONSTELLATION MASCOT (LINH VẬT)
              </span>
              <span className="text-sm font-extrabold text-white block">
                ✨ {activeZodiacObj.mascot}
              </span>
            </div>

            {/* Skills Breakdown List */}
            <div className="space-y-3">
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-bold block">
                FULL-STACK SKILL MATRIX
              </span>

              <div className="space-y-2.5">
                {activeZodiacObj.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-white/15 bg-[#121215] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sm font-extrabold text-white">
                        {skill.name}
                      </span>
                      <span className="font-bold text-white bg-white/10 px-2 py-0.5 rounded-full border border-white/20 text-[11px]">
                        {skill.level}%
                      </span>
                    </div>

                    <p className="text-[11px] font-sans text-neutral-300">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1 flex items-center gap-2 text-xs text-neutral-300">
              <CheckCircle2 className="h-4 w-4 text-white shrink-0" />
              <span className="font-sans">Production-ready enterprise system architecture.</span>
            </div>
          </div>
        </div>

        {/* Zodiac Holographic Popup Overlay Modal */}
        <AnimatePresence>
          {selectedZodiacModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setState((prev) => ({ ...prev, selectedZodiacModal: null }))}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 sm:p-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl w-full rounded-3xl bg-[#09090B] border-2 border-white p-6 sm:p-10 shadow-[0_0_80px_rgba(255,255,255,0.3)] font-mono overflow-hidden"
              >
                {/* Modal Top Specular Laser Line */}
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent animate-pulse" />

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, selectedZodiacModal: null }))}
                  className="absolute top-6 right-6 z-20 p-2.5 rounded-full border border-white/30 bg-white/10 text-white hover:bg-white hover:text-[#050505] transition-all cursor-pointer shadow-lg"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Header Title */}
                <div className="flex items-center gap-2 text-xs text-white pb-4 border-b border-white/15">
                  <Target className="h-4 w-4 animate-spin text-white" />
                  <span className="font-extrabold tracking-widest uppercase">
                    ZODIAC CONSTELLATION BLUEPRINT MODAL // [{selectedZodiacModal.vietnameseName.toUpperCase()}]
                  </span>
                </div>

                {/* Split Screen Grid Layout Inside Popup Modal */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
                  {/* LEFT SIDE (1 BÊN LÀ BẢN VẼ LINH VẬT ÁNH SAO) */}
                  <div className="lg:col-span-6 relative flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-[#050505] p-4 min-h-[380px] overflow-hidden">
                    <div className="pointer-events-none absolute top-3 left-3 text-[10px] text-white font-bold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/20 z-10 backdrop-blur-md flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-white" />
                      <span>STARLIGHT MASCOT BLUEPRINT</span>
                    </div>

                    <ThreeCanvas mode="zodiac_drawing" activeZodiac={selectedZodiacModal.id} />
                  </div>

                  {/* RIGHT SIDE (1 BÊN LÀ THÔNG TIN SKILL TRONG CUNG) */}
                  <div className="lg:col-span-6 space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#050505] shadow-xl text-3xl font-extrabold shrink-0">
                        {selectedZodiacModal.symbol}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-neutral-400 uppercase font-bold tracking-wider">
                            CUNG {selectedZodiacModal.vietnameseName.toUpperCase()}
                          </span>
                          <span className="flex items-center gap-1 text-[10px] text-white bg-white/10 px-2 py-0.5 rounded-full border border-white/20">
                            {elementIcons[selectedZodiacModal.element]}
                            <span>{selectedZodiacModal.element}</span>
                          </span>
                        </div>
                        <h3 className="text-2xl font-extrabold text-white tracking-tight pt-0.5">
                          {selectedZodiacModal.zodiacName} ({selectedZodiacModal.vietnameseName})
                        </h3>
                      </div>
                    </div>

                    {/* Mascot Name */}
                    <div className="rounded-2xl border border-white/20 bg-white/5 p-4 space-y-1">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">
                        CONSTELLATION MASCOT (LINH VẬT)
                      </span>
                      <span className="text-sm font-extrabold text-white block">
                        ✨ {selectedZodiacModal.mascot}
                      </span>
                    </div>

                    {/* Skills Matrix */}
                    <div className="space-y-3">
                      <span className="text-xs text-neutral-400 uppercase tracking-widest font-bold block">
                        FULL-STACK SKILL MATRIX
                      </span>

                      <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
                        {selectedZodiacModal.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="rounded-2xl border border-white/15 bg-[#121215] p-4 space-y-2 hover:border-white/40 transition-all"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-sm font-extrabold text-white">
                                {skill.name}
                              </span>
                              <span className="font-bold text-white bg-white/10 px-2.5 py-0.5 rounded-full border border-white/20">
                                {skill.level}% MASTERY
                              </span>
                            </div>

                            <p className="text-[11px] font-sans text-neutral-300">
                              {skill.desc}
                            </p>

                            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Close Action */}
                    <button
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, selectedZodiacModal: null }))}
                      className="w-full rounded-2xl bg-white p-4 font-bold text-[#050505] uppercase tracking-wider hover:bg-neutral-200 transition-all cursor-pointer shadow-xl"
                    >
                      DISMISS POPUP MODAL
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export { SkillsSection };
