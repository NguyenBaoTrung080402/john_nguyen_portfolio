"use client";

import { useEffect, useRef, useState } from "react";

const CursorSpotlight: ICursorSpotlightComponent<ICursorSpotlightProps> = (props) => {
  const { className } = props;

  const spotlightRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const positionRef = useRef({ x: -200, y: -200 });

  const [state, setState] = useState<ICursorSpotlightState>({
    x: -200,
    y: -200,
    isVisible: false,
  });

  const { isVisible } = state;

  useEffect(() => {
    const updateSpotlight = () => {
      frameRef.current = null;

      if (!spotlightRef.current) return;

      spotlightRef.current.style.background = `radial-gradient(520px circle at ${positionRef.current.x}px ${positionRef.current.y}px, rgba(0, 240, 255, 0.06), rgba(139, 92, 246, 0.025) 42%, transparent 78%)`;
    };

    const handlePointerMove = (e: PointerEvent) => {
      positionRef.current = {
        x: e.clientX,
        y: e.clientY,
      };

      setState((prev) => (prev.isVisible ? prev : { ...prev, isVisible: true }));

      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(updateSpotlight);
      }
    };

    const handleMouseLeave = () => {
      setState((prev) => ({ ...prev, isVisible: false }));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={spotlightRef}
      className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 ${className ?? ""}`}
    />
  );
};

export { CursorSpotlight };
