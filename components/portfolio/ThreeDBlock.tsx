"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const ThreeDBlock: IThreeDBlockComponent<IThreeDBlockProps> = (props) => {
  const { name, category, level, accentColor = "#00F0FF", className, delay = 0 } = props;
  const blockRef = useRef<HTMLDivElement>(null);

  const [state, setState] = useState<IThreeDBlockState>({
    rotateX: 20,
    rotateY: -22,
    isHovered: false,
  });

  const { rotateX, rotateY, isHovered } = state;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!blockRef.current) return;
    const rect = blockRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rX = 20 + ((mouseY - height / 2) / (height / 2)) * -18;
    const rY = -22 + ((mouseX - width / 2) / (width / 2)) * 18;

    setState({
      rotateX: rX,
      rotateY: rY,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setState({
      rotateX: 20,
      rotateY: -22,
      isHovered: false,
    });
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -220,
        rotateX: -50,
        rotateY: 40,
        scale: 0.6,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotateX: rotateX,
        rotateY: rotateY,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: 150,
        scale: 0.6,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
        bounce: 0.5,
        delay,
      }}
      className={`relative cursor-pointer perspective-1200 py-6 px-3 ${className ?? ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Volumetric Isometric Block Container */}
      <motion.div
        ref={blockRef}
        animate={{
          y: isHovered ? -24 : 0,
          translateZ: isHovered ? 40 : 0,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(3deg)`,
        }}
        className="relative w-full h-44 transition-all duration-200 preserve-3d"
      >
        {/* 1. FRONT FACE */}
        <div
          className="absolute inset-0 rounded-2xl bg-[#0F172A] border-2 border-white/20 p-5 flex flex-col justify-between shadow-2xl backdrop-blur-2xl group preserve-3d"
          style={{
            transform: "translateZ(16px)",
            borderColor: isHovered ? accentColor : "rgba(255,255,255,0.2)",
            boxShadow: isHovered
              ? `0 25px 50px -10px ${accentColor}55, inset 0 2px 0 rgba(255,255,255,0.3)`
              : "0 15px 35px -10px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          {/* Top Meta Header */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
              {category}
            </span>
            <span
              className="h-3 w-3 rounded-full shadow-[0_0_12px_currentColor]"
              style={{ backgroundColor: accentColor, color: accentColor }}
            />
          </div>

          {/* Block Skill Title */}
          <div>
            <h3 className="text-xl font-extrabold text-white group-hover:text-[#00F0FF] transition-colors tracking-tight">
              {name}
            </h3>
          </div>

          {/* Level Progress Meter */}
          <div className="space-y-1.5 font-mono pt-2 border-t border-white/10">
            <div className="flex justify-between text-[10px] text-white/60 font-semibold">
              <span>PROFICIENCY</span>
              <span className="font-extrabold text-white">{level}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden border border-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: accentColor }}
                initial={{ width: 0 }}
                animate={{ width: `${level}%` }}
                transition={{ duration: 0.8, delay: delay + 0.2 }}
              />
            </div>
          </div>
        </div>

        {/* 2. TOP EXTRUDED ROOF FACE (Visible 3D Thickness) */}
        <div
          className="absolute top-0 left-0 right-0 h-8 rounded-t-2xl border-t-2 border-x-2 border-white/30 origin-top preserve-3d"
          style={{
            transform: "rotateX(-90deg) translateZ(0px)",
            background: `linear-gradient(180deg, ${accentColor}66 0%, #1E293B 100%)`,
          }}
        >
          {/* LED Glowing Edge Strip */}
          <div
            className="h-1.5 w-full rounded-full animate-pulse shadow-[0_0_10px_currentColor]"
            style={{ backgroundColor: accentColor, color: accentColor }}
          />
        </div>

        {/* 3. RIGHT EXTRUDED SIDE WALL (Visible 3D Thickness) */}
        <div
          className="absolute top-0 right-0 bottom-0 w-8 rounded-r-2xl border-r-2 border-y-2 border-white/20 origin-right preserve-3d"
          style={{
            transform: "rotateY(90deg) translateZ(0px)",
            background: "linear-gradient(90deg, #0F172A 0%, #020617 100%)",
          }}
        >
          <div className="h-full w-full bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100%_8px]" />
        </div>

        {/* 4. LEFT EXTRUDED SIDE WALL */}
        <div
          className="absolute top-0 left-0 bottom-0 w-8 rounded-l-2xl border-l-2 border-y-2 border-white/20 origin-left preserve-3d"
          style={{
            transform: "rotateY(-90deg) translateZ(0px)",
            background: "linear-gradient(-90deg, #0F172A 0%, #020617 100%)",
          }}
        />

        {/* 5. 3D FLOOR CAST SHADOW */}
        <div
          className="absolute -bottom-10 left-3 right-3 h-8 rounded-full bg-black/80 blur-lg pointer-events-none transition-all duration-300"
          style={{
            transform: "rotateX(90deg) translateZ(-60px)",
            opacity: isHovered ? 0.9 : 0.45,
            scale: isHovered ? 1.15 : 1,
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export { ThreeDBlock };
