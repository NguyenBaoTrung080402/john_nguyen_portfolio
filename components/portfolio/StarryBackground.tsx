"use client";

import { useEffect, useRef, useState } from "react";

const StarryBackground: IStarryBackgroundComponent<IStarryBackgroundProps> = (props) => {
  const { className, starCount = 160 } = props;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [, setState] = useState<IStarryBackgroundState>({
    isInitialized: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Mouse position for constellation interactions
    const mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Create Star instances
    interface IStar {
      x: number;
      y: number;
      size: number;
      alpha: number;
      baseAlpha: number;
      twinkleSpeed: number;
      vx: number;
      vy: number;
    }

    const stars: IStar[] = [];
    for (let i = 0; i < starCount; i++) {
      const baseAlpha = Math.random() * 0.7 + 0.2;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.6,
        alpha: baseAlpha,
        baseAlpha,
        twinkleSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
      });
    }

    // Shooting Stars (Meteors)
    interface IShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      alpha: number;
      angle: number;
      active: boolean;
    }

    let shootingStar: IShootingStar | null = null;

    const resetShootingStar = () => {
      shootingStar = {
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.4,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 6 + 4,
        alpha: 1,
        angle: Math.PI / 4,
        active: true,
      };
    };

    // Trigger shooting star every 4-7 seconds
    const meteorInterval = setInterval(() => {
      if (!shootingStar || !shootingStar.active) {
        resetShootingStar();
      }
    }, 5000);

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw & Update Stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Position update
        star.x += star.vx;
        star.y += star.vy;

        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // Twinkle update
        star.alpha += star.twinkleSpeed;
        if (star.alpha > 0.95 || star.alpha < 0.15) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Draw Star Body
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.shadowBlur = star.size > 1.2 ? 6 : 0;
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
        ctx.fill();
        ctx.shadowBlur = 0;

        // Constellation Lines near mouse
        const dx = mouse.x - star.x;
        const dy = mouse.y - star.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(star.x, star.y);
          ctx.lineTo(mouse.x, mouse.y);
          const lineAlpha = (1 - dist / 120) * 0.25;
          ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }

        // Connect nearby stars with delicate constellation lines
        for (let j = i + 1; j < stars.length; j++) {
          const star2 = stars[j];
          const sdx = star.x - star2.x;
          const sdy = star.y - star2.y;
          const sdist = Math.sqrt(sdx * sdx + sdy * sdy);

          if (sdist < 75) {
            ctx.beginPath();
            ctx.moveTo(star.x, star.y);
            ctx.lineTo(star2.x, star2.y);
            const lineAlpha = (1 - sdist / 75) * 0.08;
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw & Update Shooting Star
      if (shootingStar && shootingStar.active) {
        const ms = shootingStar;
        const endX = ms.x + Math.cos(ms.angle) * ms.length;
        const endY = ms.y + Math.sin(ms.angle) * ms.length;

        const gradient = ctx.createLinearGradient(ms.x, ms.y, endX, endY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${ms.alpha})`);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.moveTo(ms.x, ms.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ms.x += Math.cos(ms.angle) * ms.speed;
        ms.y += Math.sin(ms.angle) * ms.speed;
        ms.alpha -= 0.015;

        if (ms.alpha <= 0 || ms.x > width || ms.y > height) {
          ms.active = false;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    setState({ isInitialized: true });
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(meteorInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, [starCount]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full opacity-60 ${className ?? ""}`}
    />
  );
};

export { StarryBackground };
