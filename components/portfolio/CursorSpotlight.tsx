"use client";

import { useEffect, useState } from "react";

const CursorSpotlight: ICursorSpotlightComponent<ICursorSpotlightProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<ICursorSpotlightState>({
    x: -200,
    y: -200,
    isVisible: false,
  });

  const { x, y, isVisible } = state;

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      setState({
        x: e.clientX,
        y: e.clientY,
        isVisible: true,
      });
    };

    const handleMouseLeave = () => {
      setState((prev) => ({ ...prev, isVisible: false }));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-500 ${className ?? ""}`}
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(255, 255, 255, 0.05), transparent 80%)`,
      }}
    />
  );
};

export { CursorSpotlight };
