"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const TiltCard: ITiltCardComponent<ITiltCardProps> = (props) => {
  const { children, className, onClick, accentColor = "#00F0FF" } = props;
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const hoverStateRef = useRef<ITiltCardState>({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  const [state, setState] = useState<ITiltCardState>({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  const { rotateX, rotateY, isHovered } = state;

  const flushHoverState = () => {
    frameRef.current = null;

    if (!glareRef.current) return;

    const { glareX, glareY } = hoverStateRef.current;
    glareRef.current.style.background = `radial-gradient(320px circle at ${glareX}% ${glareY}%, ${accentColor}26, transparent 78%)`;

    setState((prev) => ({
      ...prev,
      rotateX: hoverStateRef.current.rotateX,
      rotateY: hoverStateRef.current.rotateY,
      isHovered: hoverStateRef.current.isHovered,
    }));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    hoverStateRef.current = {
      rotateX: ((mouseY - height / 2) / (height / 2)) * -7,
      rotateY: ((mouseX - width / 2) / (width / 2)) * 7,
      glareX: (mouseX / width) * 100,
      glareY: (mouseY / height) * 100,
      isHovered: true,
    };

    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(flushHoverState);
    }
  };

  const handleMouseLeave = () => {
    hoverStateRef.current = {
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      isHovered: false,
    };

    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(flushHoverState);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX,
        rotateY,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative overflow-hidden transition-shadow duration-300 ${
        isHovered ? "shadow-[0_18px_60px_-36px_rgba(0,0,0,0.55)]" : ""
      } ${className ?? ""}`}
    >
      {children}

      <div
        ref={glareRef}
        className={`pointer-events-none absolute inset-0 rounded-inherit transition-opacity duration-300 ${
          isHovered ? "opacity-35" : "opacity-0"
        }`}
      />
    </motion.div>
  );
};

export { TiltCard };
