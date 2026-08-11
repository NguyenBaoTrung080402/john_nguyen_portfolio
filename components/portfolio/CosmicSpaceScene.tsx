"use client";

import { useEffect, useRef, useState } from "react";

const CosmicSpaceScene: ICosmicSpaceSceneComponent<ICosmicSpaceSceneProps> = (props) => {
  const { className } = props;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [, setState] = useState<ICosmicSpaceSceneState>({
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

    let scrollProgress = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Minimalist Luxury Monochrome Starlight Palette
    const starColors = [
      "255, 255, 255", // Starlight Pure White
      "255, 255, 255",
      "241, 245, 249", // Slate Diamond White
      "226, 232, 240", // Platinum Silver
      "203, 213, 225", // Soft Silver
      "191, 219, 254", // Faint Ice Blue Accent
    ];

    // 1. Subtle Volumetric Nebula Clouds
    interface INebulaCloud {
      x: number;
      y: number;
      radius: number;
      color: string;
      vx: number;
      vy: number;
    }

    const nebulae: INebulaCloud[] = [
      { x: width * 0.25, y: height * 0.25, radius: 450, color: "rgba(255, 255, 255,", vx: 0.08, vy: 0.04 },
      { x: width * 0.75, y: height * 0.5, radius: 500, color: "rgba(226, 232, 240,", vx: -0.06, vy: -0.05 },
      { x: width * 0.45, y: height * 0.75, radius: 420, color: "rgba(203, 213, 225,", vx: 0.05, vy: -0.04 },
    ];

    // 2. Twinkling Deep Field Stars Interface
    interface ITwinklingStar {
      x: number;
      y: number;
      size: number;
      color: string;
      baseAlpha: number;
      alpha: number;
      twinkleSpeed: number;
      hasFlare: boolean;
    }

    const starCount = 850;
    const starfield: ITwinklingStar[] = [];

    for (let i = 0; i < starCount; i++) {
      const baseAlpha = Math.random() * 0.65 + 0.15;
      const color = starColors[Math.floor(Math.random() * starColors.length)];
      starfield.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.4 + 0.35,
        color,
        baseAlpha,
        alpha: baseAlpha,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        hasFlare: Math.random() < 0.06,
      });
    }

    // 3. Subtle 4-Arm Spiral Galaxy & Multiverse Stream Particles
    interface ICosmicParticle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      baseAlpha: number;
      sector: number;
      angleOffset: number;
      distFromCenter: number;
    }

    const particleCount = 5000;
    const particles: ICosmicParticle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const sector = i % 6;
      const z = Math.random() * 800 + 1;
      let x = 0;
      let y = 0;
      let angleOffset = 0;
      let distFromCenter = 0;

      if (i < 3000) {
        // Subtle 4-Arm Spiral Galaxy Stream
        const armCount = 4;
        const armIndex = i % armCount;
        distFromCenter = Math.random() * (Math.max(width, height) * 0.65);
        angleOffset = (distFromCenter * 0.0025) + (armIndex * (Math.PI * 2 / armCount)) + (Math.random() - 0.5) * 0.45;
        
        x = width / 2 + Math.cos(angleOffset) * distFromCenter;
        y = height / 2 + Math.sin(angleOffset) * (distFromCenter * 0.55);
      } else {
        // Soft space dust ocean
        x = Math.random() * (width + 400) - 200;
        y = Math.random() * (height + 400) - 200;
      }

      const color = starColors[Math.floor(Math.random() * starColors.length)];
      const baseAlpha = Math.random() * 0.6 + 0.1;

      particles.push({
        x,
        y,
        z,
        vx: Math.random() * 0.15 + 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        size: Math.random() * 1.3 + 0.3,
        color,
        alpha: baseAlpha,
        baseAlpha,
        sector,
        angleOffset,
        distFromCenter,
      });
    }

    // 4. Shooting Star Meteors
    interface IMeteor {
      x: number;
      y: number;
      length: number;
      speed: number;
      alpha: number;
      angle: number;
      thickness: number;
    }

    const meteors: IMeteor[] = [];

    const spawnMeteor = () => {
      meteors.push({
        x: Math.random() * width * 0.9,
        y: Math.random() * height * 0.35,
        length: Math.random() * 100 + 50,
        speed: Math.random() * 5 + 4,
        alpha: 0.8,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.15,
        thickness: Math.random() * 1.0 + 0.6,
      });
    };

    const meteorInterval = setInterval(() => {
      if (meteors.length < 2) spawnMeteor();
    }, 3500);

    let time = 0;

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Easing mouse
      mouse.x += (mouse.targetX - mouse.x) * 0.03;
      mouse.y += (mouse.targetY - mouse.y) * 0.03;

      const offsetX = (mouse.x - width / 2) * 0.015;
      const offsetY = (mouse.y - height / 2) * 0.015;

      time += 0.004;

      // 1. Draw Ultra-Subtle Volumetric Stardust Clouds
      for (const neb of nebulae) {
        neb.x += neb.vx;
        neb.y += neb.vy;

        if (neb.x < -200 || neb.x > width + 200) neb.vx = -neb.vx;
        if (neb.y < -200 || neb.y > height + 200) neb.vy = -neb.vy;

        const dynamicRadius = neb.radius * (1 + Math.sin(time + scrollProgress * Math.PI) * 0.08);
        const drawX = neb.x + offsetX * 1.2;
        const drawY = neb.y + offsetY * 1.2;

        const nebGrad = ctx.createRadialGradient(
          drawX,
          drawY,
          0,
          drawX,
          drawY,
          dynamicRadius
        );

        const scrollAlpha = 0.035 + Math.sin(scrollProgress * Math.PI) * 0.015;
        nebGrad.addColorStop(0, `${neb.color} ${scrollAlpha})`);
        nebGrad.addColorStop(0.5, `${neb.color} ${scrollAlpha * 0.4})`);
        nebGrad.addColorStop(1, "rgba(5, 5, 5, 0)");

        ctx.fillStyle = nebGrad;
        ctx.beginPath();
        ctx.arc(drawX, drawY, dynamicRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Render Twinkling Deep Field Stars & Subtle Constellation Mesh Lines
      for (let i = 0; i < starfield.length; i++) {
        const star = starfield[i];
        star.alpha = star.baseAlpha + Math.sin(time * 2 + i) * 0.2;
        star.alpha = Math.max(0.08, Math.min(0.8, star.alpha));

        const drawX = star.x + offsetX * 0.3;
        const drawY = star.y + offsetY * 0.3;

        ctx.beginPath();
        ctx.arc(drawX, drawY, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${star.alpha})`;
        ctx.fill();

        // Subtle flare cross
        if (star.hasFlare && star.size > 1.2) {
          ctx.strokeStyle = `rgba(${star.color}, ${star.alpha * 0.45})`;
          ctx.lineWidth = 0.5;

          ctx.beginPath();
          ctx.moveTo(drawX - star.size * 2.5, drawY);
          ctx.lineTo(drawX + star.size * 2.5, drawY);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(drawX, drawY - star.size * 2.5);
          ctx.lineTo(drawX, drawY + star.size * 2.5);
          ctx.stroke();
        }

        // Faint constellation lines between nearby stars
        if (i % 10 === 0) {
          for (let j = i + 1; j < Math.min(i + 4, starfield.length); j++) {
            const star2 = starfield[j];
            const dx = (star2.x + offsetX * 0.3) - drawX;
            const dy = (star2.y + offsetY * 0.3) - drawY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 85) {
              const lineAlpha = (1 - dist / 85) * 0.08;
              ctx.beginPath();
              ctx.moveTo(drawX, drawY);
              ctx.lineTo(star2.x + offsetX * 0.3, star2.y + offsetY * 0.3);
              ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      // 3. Additive Blending for Subtle Starlight Stream
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gently rotate spiral galaxy arms
        if (p.distFromCenter > 0) {
          p.angleOffset += 0.0001;
          p.x = width / 2 + Math.cos(p.angleOffset) * p.distFromCenter;
          p.y = height / 2 + Math.sin(p.angleOffset) * (p.distFromCenter * 0.55);
        } else {
          p.x += p.vx;
          if (p.x > width + 300) p.x = -300;
        }

        const waveY = Math.sin(time + p.x * 0.001) * 2.5;
        const depthScale = 0.5 + (800 - p.z) / 800 * 0.7;
        const drawX = p.x + offsetX * depthScale;
        const drawY = p.y + waveY + offsetY * depthScale;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size * depthScale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha * depthScale * 0.8})`;
        ctx.fill();
      }

      // 4. Draw Shooting Star Meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const endX = m.x + Math.cos(m.angle) * m.length;
        const endY = m.y + Math.sin(m.angle) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, endX, endY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha * 0.7})`);
        grad.addColorStop(0.3, `rgba(255, 255, 255, ${m.alpha * 0.3})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = m.thickness;
        ctx.stroke();

        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.alpha -= 0.015;

        if (m.alpha <= 0 || m.x > width || m.y > height) {
          meteors.splice(i, 1);
        }
      }

      ctx.globalCompositeOperation = "source-over";

      animationFrameId = requestAnimationFrame(render);
    };

    setState({ isInitialized: true });
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(meteorInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90 ${className ?? ""}`}
    />
  );
};

export { CosmicSpaceScene };
